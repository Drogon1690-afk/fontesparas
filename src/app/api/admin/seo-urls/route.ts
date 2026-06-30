import { NextResponse } from 'next/server';
import { getRequestContext } from '@cloudflare/next-on-pages';
import { makeSeoUrlStore } from '@/lib/admin-store';

export const runtime = 'edge';

export async function GET() {
  const { env } = getRequestContext();
  const store = makeSeoUrlStore(env.ARTICLES_KV);
  return NextResponse.json(await store.list());
}

export async function POST(req: Request) {
  const { env } = getRequestContext();
  const store = makeSeoUrlStore(env.ARTICLES_KV);
  const data = await req.json();
  const url = await store.create(data);
  return NextResponse.json(url, { status: 201 });
}
