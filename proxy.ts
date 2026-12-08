import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { parseSetCookie } from 'cookie';
import { checkSession } from './lib/api/serverApi';

const privateRoutes = ['/profile', '/notes'];
const publicRoutes = ['/sign-in', '/sign-up'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPrivate = privateRoutes.some((route) => pathname.startsWith(route));
  const isPublic = publicRoutes.some((route) => pathname.startsWith(route));

  const cookieStore = await cookies();
  let isAuth = Boolean(cookieStore.get('accessToken')?.value);
  let newCookies: string[] = [];

  if (!isAuth && cookieStore.get('refreshToken')?.value) {
    try {
      const res = await checkSession();
      isAuth = res.data.success;
      newCookies = res.headers['set-cookie'] ?? [];
    } catch {
      isAuth = false;
    }
  }

  let response = NextResponse.next();

  if (isPrivate && !isAuth) {
    response = NextResponse.redirect(new URL('/sign-in', request.url));
  } else if (isPublic && isAuth) {
    response = NextResponse.redirect(new URL('/', request.url));
  }

  // Зберігаємо нові кукі з усіма атрибутами (Path, HttpOnly, Max-Age тощо)
  for (const cookie of newCookies) {
    const parsed = parseSetCookie(cookie);
    if (parsed.value) {
      response.cookies.set(parsed.name, parsed.value, parsed);
    }
  }

  return response;
}

export const config = {
  matcher: ['/profile/:path*', '/notes/:path*', '/sign-in', '/sign-up'],
};