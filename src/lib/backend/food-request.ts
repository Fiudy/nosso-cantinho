import { NextResponse } from 'next/server';
import { authorizeFirebaseFood } from './food-access';
import { createServerSupabaseClient } from '@/lib/supabase-server';

export async function foodAccessError(request: Request) {
  let status: 200 | 401 | 403 | 503;
  if (process.env.NEXT_PUBLIC_DATA_BACKEND === 'firebase') {
    status = await authorizeFirebaseFood(
      request.headers.get('authorization'),
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      process.env.NEXT_PUBLIC_FIREBASE_EMULATORS === 'true',
    );
  } else {
    try {
      const supabase = await createServerSupabaseClient();
      status = !supabase ? 503 : (await supabase.auth.getUser()).data.user ? 200 : 401;
    } catch { status = 503; }
  }
  if (status === 200) return null;
  return NextResponse.json({
    error: status === 503 ? 'Não foi possível verificar seu acesso agora.' : 'Entre com uma conta autorizada para consultar alimentos e receitas.',
  }, {status, headers:{'Cache-Control':'private, no-store'}});
}
