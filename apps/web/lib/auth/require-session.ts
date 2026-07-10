import { DomainError } from "@/lib/errors/domain-error";
import { authService } from "@/lib/services";

export async function requireSession() {
  const session = await authService.getSession();
  if (!session) {
    throw new DomainError("UNAUTHORIZED", "Authentication required");
  }
  return session;
}
