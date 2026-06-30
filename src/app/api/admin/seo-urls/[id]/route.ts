import { NextResponse } from 'next/server';
import { getRequestContext } from '@cloudflare/next-on-pages';
import { makeSeoUrlStore } from '@/lib/admin-store';

export const runtime = 'edge';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { env } = getRequestContext();
  const store = makeSeoUrlStore(env.ARTICLES_KV);
  const data = await req.json();
  const url = await store.update(id, data);
  if (!url) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(url);
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { env } = getRequestContext();
  const store = makeSeoUrlStore(env.ARTICLES_KV);
  const ok = await store.delete(id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
