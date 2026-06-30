import { NextResponse } from 'next/server';
import { getRequestContext } from '@cloudflare/next-on-pages';
import { makeArticleStore } from '@/lib/admin-store';

export const runtime = 'edge';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { env } = getRequestContext();
  const store = makeArticleStore(env.ARTICLES_KV);
  const article = await store.get(id);
  if (!article) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(article);
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { env } = getRequestContext();
  const store = makeArticleStore(env.ARTICLES_KV);
  const data = await req.json();
  const article = await store.update(id, data);
  if (!article) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(article);
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { env } = getRequestContext();
  const store = makeArticleStore(env.ARTICLES_KV);
  const ok = await store.delete(id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
