import { NextRequest, NextResponse } from 'next/server';

const ADMIN_PREFIX = '/admin';
const LOGIN_PATH = '/admin/login';

function isValidAdminSession(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token));
    if (!payload.username || !payload.exp) return false;
    return Date.now() < payload.exp;
  } catch {
    return false;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith(ADMIN_PREFIX) &&
    pathname !== LOGIN_PATH &&
    !pathname.startsWith('/api/admin/auth') &&
    !pathname.startsWith('/api/admin/logout')
  ) {
    const sessionToken = request.cookies.get('admin_session')?.value;
    if (!isValidAdminSession(sessionToken)) {
      const loginUrl = new URL(LOGIN_PATH, request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
