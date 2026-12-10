import { NextRequest, NextResponse } from 'next/server';
import webpush from 'web-push';
import { createAdminSupabaseClient } from '@/lib/supabase-admin';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

type Preference = {
  user_id: string;
  hydration_enabled: boolean;
  quiet_start: string | null;
  quiet_end: string | null;
  timezone: string;
};
type Goal = { user_id: string; daily_goal_ml: number; reminder_enabled: boolean; quiet_start: string | null; quiet_end: string | null };
type Subscription = { user_id: string; endpoint: string; p256dh: string; auth: string };

function localParts(date: Date, timezone: string) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  return Object.fromEntries(parts.map((part) => [part.type, part.value])) as Record<string, string>;
}

function isQuiet(now: string, start: string | null, end: string | null) {
  if (!start || !end) return false;
  const toMinutes = (value: string) => {
    const [hours, minutes] = value.slice(0, 5).split(':').map(Number);
    return hours * 60 + minutes;
  };
  const current = toMinutes(now);
  const from = toMinutes(start);
  const until = toMinutes(end);
  return from <= until ? current >= from && current < until : current >= from || current < until;
}

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT;
  const supabase = createAdminSupabaseClient();
  if (!supabase || !publicKey || !privateKey || !subject) {
    return NextResponse.json({ error: 'Supabase ou VAPID ainda não configurados.' }, { status: 503 });
  }

  webpush.setVapidDetails(subject, publicKey, privateKey);

  const now = new Date();
  const recentStart = new Date(now.getTime() - 36 * 60 * 60 * 1000).toISOString();
  const [preferencesResult, goalsResult, subscriptionsResult, logsResult] = await Promise.all([
    supabase.from('notification_preferences').select('user_id, hydration_enabled, quiet_start, quiet_end, timezone').eq('hydration_enabled', true),
    supabase.from('hydration_goals').select('user_id, daily_goal_ml, reminder_enabled, quiet_start, quiet_end').eq('reminder_enabled', true),
    supabase.from('push_subscriptions').select('user_id, endpoint, p256dh, auth'),
    supabase.from('water_logs').select('user_id, amount_ml, consumed_at').gte('consumed_at', recentStart),
  ]);

  if (preferencesResult.error || goalsResult.error || subscriptionsResult.error || logsResult.error) {
    return NextResponse.json({ error: 'Não foi possível carregar os dados de lembrete.' }, { status: 500 });
  }

  const goals = new Map((goalsResult.data as Goal[]).map((goal) => [goal.user_id, goal]));
  const subscriptions = new Map<string, Subscription[]>();
  for (const subscription of subscriptionsResult.data as Subscription[]) {
    subscriptions.set(subscription.user_id, [...(subscriptions.get(subscription.user_id) ?? []), subscription]);
  }

  const sentTotals = new Map<string, number>();
  const preferences = preferencesResult.data as Preference[];
  let sent = 0;
  let skipped = 0;

  for (const preference of preferences) {
    const goal = goals.get(preference.user_id);
    const devices = subscriptions.get(preference.user_id) ?? [];
    if (!goal || devices.length === 0) { skipped++; continue; }

    let local: Record<string, string>;
    try { local = localParts(now, preference.timezone || 'America/Bahia'); }
    catch { skipped++; continue; }

    const hour = Number(local.hour);
    const minute = Number(local.minute);
    const allowedHours = [10, 13, 16, 19];
    if (!allowedHours.includes(hour) || minute >= 30) { skipped++; continue; }

    const localClock = `${local.hour}:${local.minute}`;
    if (isQuiet(localClock, preference.quiet_start ?? goal.quiet_start, preference.quiet_end ?? goal.quiet_end)) { skipped++; continue; }

    const deliveryKey = `${local.year}-${local.month}-${local.day}-${hour}`;
    const total = (logsResult.data ?? []).reduce((sum, log) => {
      if (log.user_id !== preference.user_id) return sum;
      const logDate = localParts(new Date(log.consumed_at), preference.timezone || 'America/Bahia');
      return `${logDate.year}-${logDate.month}-${logDate.day}` === `${local.year}-${local.month}-${local.day}` ? sum + log.amount_ml : sum;
    }, 0);
    sentTotals.set(preference.user_id, total);
    if (total >= goal.daily_goal_ml) { skipped++; continue; }

    const { data: delivery, error: claimError } = await supabase.from('push_delivery_log').insert({
      user_id: preference.user_id,
      kind: 'hydration',
      delivery_key: deliveryKey,
      status: 'pending',
    }).select('id').maybeSingle();

    if (claimError || !delivery) { skipped++; continue; }

    const progress = Math.round((total / goal.daily_goal_ml) * 100);
    const body = total === 0
      ? 'Que tal uma pausa para um copo de água? Seu cantinho está torcendo por você. ♡'
      : `Você já registrou ${(total / 1000).toFixed(1).replace('.', ',')} L hoje. Um golinho agora pode ajudar a chegar mais perto da sua meta.`;
    const payload = JSON.stringify({
      title: progress >= 75 ? 'Está quase lá! 💧' : 'Um lembrete carinhoso 💧',
      body,
      tag: `hydration-${deliveryKey}`,
      url: '/?section=hydration',
    });

    let delivered = 0;
    const errors: string[] = [];
    for (const device of devices) {
      try {
        await webpush.sendNotification({
          endpoint: device.endpoint,
          keys: { p256dh: device.p256dh, auth: device.auth },
        }, payload, { TTL: 60 * 60 });
        delivered++;
      } catch (error) {
        const statusCode = (error as { statusCode?: number }).statusCode;
        if (statusCode === 404 || statusCode === 410) {
          await supabase.from('push_subscriptions').delete().eq('endpoint', device.endpoint);
        }
        errors.push(statusCode ? `HTTP ${statusCode}` : 'Falha de entrega');
      }
    }

    await supabase.from('push_delivery_log').update({
      status: delivered > 0 ? 'sent' : 'failed',
      sent_at: delivered > 0 ? new Date().toISOString() : null,
      error_message: errors.length ? errors.join(', ').slice(0, 500) : null,
    }).eq('id', delivery.id);

    if (delivered > 0) sent++;
    else skipped++;
  }

  return NextResponse.json({ success: true, sent, skipped, usersChecked: preferences.length });
}
