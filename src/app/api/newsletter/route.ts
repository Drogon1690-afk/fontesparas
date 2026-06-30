export const runtime = 'edge';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email } = await request.json();

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }

  // Stub: integrate with Resend, ConvertKit, Buttondown, etc.
  // const apiKey = process.env.NEWSLETTER_API_KEY;
  if (process.env.NODE_ENV === 'development') {
    console.info('[newsletter] subscription request:', email);
  }

  return NextResponse.json({ success: true });
}
