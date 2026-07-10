// Edge-safe Better Auth helper — cookie check only, no DB/prisma import.
// Middleware uses this; full session validation happens in requireSession().
import { getSessionCookie } from "better-auth/cookies";
import type { NextRequest } from "next/server";

export function hasSessionCookie(request: NextRequest): boolean {
  return getSessionCookie(request) !== null;
}
