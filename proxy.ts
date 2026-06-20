import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "adepa_admin";
const COOKIE_VALUE = "authenticated";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect /admin but allow /admin/login
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const cookie = req.cookies.get(COOKIE_NAME);
    if (cookie?.value !== COOKIE_VALUE) {
      const loginUrl = req.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};

// Also export as middleware for backwards compat
export { proxy as middleware };
