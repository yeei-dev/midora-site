import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";
import { NextResponse } from "next/server";

const PROTECTED = ["/dashboard", "/onboarding", "/admin"];

export default NextAuth(authConfig).auth((req) => {
  const { nextUrl } = req;
  const loggedIn = !!req.auth;
  const path = nextUrl.pathname;

  if (!loggedIn && PROTECTED.some((p) => path.startsWith(p))) {
    const url = new URL("/login", nextUrl.origin);
    url.searchParams.set("callbackUrl", path);
    return NextResponse.redirect(url);
  }
  if (loggedIn && path === "/login") {
    return NextResponse.redirect(new URL("/dashboard", nextUrl.origin));
  }
  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*", "/onboarding/:path*", "/admin/:path*", "/login"],
};
