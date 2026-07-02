import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Cette vérification est simplifiée pour le client-side.
  // Pour une vraie sécurité, il faudrait utiliser des Cookies HttpOnly
  // et vérifier le token côté serveur dans le middleware.
  const token = request.cookies.get('token'); 

  if (request.nextUrl.pathname.startsWith('/(dashboard)') && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
