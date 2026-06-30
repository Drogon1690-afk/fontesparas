export const runtime = 'edge';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  // Stub: integrate with Resend, SendGrid, or a serverless function
  if (process.env.NODE_ENV === 'development') {
    console.info('[contact] message from:', name, email);
  }

  return NextResponse.json({ success: true });
}
