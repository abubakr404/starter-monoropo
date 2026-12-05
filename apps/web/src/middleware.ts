import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE = "starter_session";
const DEMO_COOKIE = "starter_demo";

function hasAccess(request: NextRequest) {
  return (
    request.cookies.get(SESSION_COOKIE)?.value === "1" ||
    request.cookies.get(DEMO_COOKIE)?.value === "1"
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const allowed = hasAccess(request);

  if (
    (pathname.startsWith("/dashboard") || pathname.startsWith("/components")) &&
    !allowed
  ) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  if ((pathname === "/login" || pathname === "/register") && allowed) {
    const next = request.nextUrl.searchParams.get("next");
    const dest =
      next?.startsWith("/") && !next.startsWith("//")
        ? next
        : "/components";
    return NextResponse.redirect(new URL(dest, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/:path*",
    "/components",
    "/components/:path*",
    "/login",
    "/register",
  ],
};
