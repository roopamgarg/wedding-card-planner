import { headers } from "next/headers";
import { authService, type AuthSession } from "@/lib/services/auth.service";
import { DomainError } from "@/lib/errors/domain-error";

export async function requireSession(): Promise<AuthSession> {
  const session = await authService.getSession(await headers());
  if (!session) {
    throw new DomainError("UNAUTHORIZED", "You must be signed in.");
  }
  return session;
}
