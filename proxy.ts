import { NextRequest, NextResponse } from 'next/server';
import { parseSetCookie } from 'cookie';
import { checkSession } from './lib/api/serverApi';

const privateRoutes = ['/profile', '/notes'];
const publicRoutes = ['/sign-in', '/sign-up'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPrivate = privateRoutes.some((r) => pathname.startsWith(r));
  const isPublic = publicRoutes.some((r) => pathname.startsWith(r));

  let isAuth = Boolean(request.cookies.get('accessToken'));
  let newCookies: string[] = [];

  if (!isAuth && request.cookies.get('refreshToken')) {
    try {
      const res = await checkSession();
      isAuth = res.data.success;
      newCookies = res.headers['set-cookie'] ?? [];
    } catch {
      isAuth = false;
    }
  }

  for (const str of newCookies) {
    const { name, value } = parseSetCookie(str);
    if (value) request.cookies.set(name, value);
  }

  let response = NextResponse.next({ request: { headers: request.headers } });
  if (isPrivate && !isAuth) {
    response = NextResponse.redirect(new URL('/sign-in', request.url));
  } else if (isPublic && isAuth) {
    response = NextResponse.redirect(new URL('/profile', request.url));
  }

  newCookies.forEach((c) => response.headers.append('set-cookie', c));
  return response;
}

export const config = {
  matcher: ['/profile/:path*', '/notes/:path*', '/sign-in', '/sign-up'],
};
