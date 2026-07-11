import { NextRequest, NextResponse } from "next/server";
import { hasSessionCookie } from "@/lib/services/auth.cookies";

export function middleware(request: NextRequest) {
  if (!hasSessionCookie(request)) {
    const url = new URL("/login", request.url);
    url.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/w/:path*", "/onboarding", "/weddings"],
};
