import { NextResponse } from 'next/server';

export const runtime = 'edge';

function parseAdminUsers(): Record<string, string> {
  const raw = process.env.ADMIN_USERS ?? 'admin:admin123';
  const map: Record<string, string> = {};
  for (const pair of raw.split(',')) {
    const [u, p] = pair.trim().split(':');
    if (u && p) map[u] = p;
  }
  return map;
}

export async function POST(req: Request) {
  const { username, password } = await req.json();
  const users = parseAdminUsers();

  if (!username || !password || users[username] !== password) {
    return NextResponse.json({ error: 'Credenciais inválidas' }, { status: 401 });
  }

  const exp = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days
  const payload = btoa(JSON.stringify({ username, exp }));

  const res = NextResponse.json({ ok: true });
  res.cookies.set('admin_session', payload, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
