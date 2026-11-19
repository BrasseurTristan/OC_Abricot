import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/constants";

const PROTECTED_ROUTES = ["/dashboard", "/projects", "/account"];
const AUTH_ROUTES = ["/login", "/register"];

function matches(pathname: string, routes: string[]) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoggedIn = request.cookies.has(SESSION_COOKIE);

  // if (!isLoggedIn && matches(pathname, PROTECTED_ROUTES)) {
  //   return NextResponse.redirect(new URL("/login", request.url));
  // }

  // if (isLoggedIn && (pathname === "/" || matches(pathname, AUTH_ROUTES))) {
  //   return NextResponse.redirect(new URL("/dashboard", request.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images|icons).*)"],
};
