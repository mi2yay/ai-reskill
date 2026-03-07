import createMiddleware from 'next-intl/middleware';
import { getToken } from 'next-auth/jwt';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

// Routes that require authentication (after locale prefix)
const PROTECTED_PATHS = ['/dashboard', '/curriculum', '/admin'];
// Routes only accessible by admins
const ADMIN_PATHS = ['/admin'];

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Skip next-intl for API and Next.js internals
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/_vercel/') ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next();
  }

  // Strip locale prefix to get the "clean" path for auth checks
  // e.g. /en/dashboard -> /dashboard,  /dashboard -> /dashboard
  const localePattern = /^\/(ja|en)(\/|$)/;
  const cleanPath = pathname.replace(localePattern, '/').replace(/\/$/, '') || '/';

  const isProtected = PROTECTED_PATHS.some((p) => cleanPath.startsWith(p));
  const isAdmin = ADMIN_PATHS.some((p) => cleanPath.startsWith(p));

  if (isProtected) {
    const token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token) {
      // Preserve locale in login redirect
      const locale = localePattern.exec(pathname)?.[1] ?? routing.defaultLocale;
      const loginPath = locale === routing.defaultLocale ? '/login' : `/${locale}/login`;
      return NextResponse.redirect(new URL(loginPath, req.url));
    }

    // Admin gate
    if (isAdmin) {
      const adminEmails = (process.env.ADMIN_EMAILS ?? '').split(',').map((e) => e.trim());
      if (!token.email || !adminEmails.includes(token.email as string)) {
        const locale = localePattern.exec(pathname)?.[1] ?? routing.defaultLocale;
        const dashPath = locale === routing.defaultLocale ? '/dashboard' : `/${locale}/dashboard`;
        return NextResponse.redirect(new URL(dashPath, req.url));
      }
    }
  }

  // Let next-intl handle locale routing
  return intlMiddleware(req);
}

export const config = {
  // Match all paths except static files and Next.js internals
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
