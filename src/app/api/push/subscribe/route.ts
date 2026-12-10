import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase-server';

type SubscriptionPayload = {
  endpoint?: string;
  keys?: { p256dh?: string; auth?: string };
};

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ error: 'Supabase não configurado.' }, { status: 503 });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Faça login para ativar os lembretes.' }, { status: 401 });

  let payload: SubscriptionPayload;
  try {
    payload = await request.json() as SubscriptionPayload;
  } catch {
    return NextResponse.json({ error: 'Corpo da requisição inválido.' }, { status: 400 });
  }

  const endpoint = payload.endpoint?.trim() ?? '';
  const p256dh = payload.keys?.p256dh ?? '';
  const auth = payload.keys?.auth ?? '';
  if (!endpoint.startsWith('https://') || endpoint.length > 2048 || p256dh.length < 20 || auth.length < 10) {
    return NextResponse.json({ error: 'Assinatura de notificações inválida.' }, { status: 400 });
  }

  const { error } = await supabase.from('push_subscriptions').upsert({
    user_id: user.id,
    endpoint,
    p256dh,
    auth,
    last_seen_at: new Date().toISOString(),
  }, { onConflict: 'endpoint' });

  if (error) return NextResponse.json({ error: 'Não foi possível salvar este dispositivo.' }, { status: 400 });
  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ error: 'Supabase não configurado.' }, { status: 503 });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Faça login para gerenciar os lembretes.' }, { status: 401 });

  const { endpoint } = await request.json() as { endpoint?: string };
  if (!endpoint?.startsWith('https://')) return NextResponse.json({ error: 'Dispositivo inválido.' }, { status: 400 });

  const { error } = await supabase.from('push_subscriptions').delete().eq('user_id', user.id).eq('endpoint', endpoint);
  if (error) return NextResponse.json({ error: 'Não foi possível remover este dispositivo.' }, { status: 400 });
  return NextResponse.json({ success: true });
}
