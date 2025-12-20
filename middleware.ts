// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 1. Get token from cookies
  const token = request.cookies.get("token")?.value;

  // 2. Get the path user is trying to access
  const { pathname } = request.nextUrl;

  // 3. Define public routes (no login needed)
  //   const publicRoutes = ['/login', '/register'];

  // 4. Define protected routes (need login)
  const protectedRoutes = ["/admin", "/super-admin", "/agent"];

  // 5. Check if current path is protected
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // 6. If protected route AND no token → redirect to login
  if (isProtectedRoute && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 7. Allow the request to continue
  return NextResponse.next();
}

// 8. Specify which paths this middleware runs on
export const config = {
  matcher: ["/admin/:path*", "/super-admin/:path*", "/agent/:path*"],
};
