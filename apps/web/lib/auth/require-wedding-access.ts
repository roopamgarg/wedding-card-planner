import { DomainError } from "@/lib/errors/domain-error";
import { weddingRepository } from "@/lib/models/repositories/wedding.repository";
import { requireSession } from "./require-session";

export async function requireWeddingAccess(weddingId: string) {
  const auth = await requireSession();
  const member = await weddingRepository.findMember(weddingId, auth.user.id);
  if (!member) {
    throw new DomainError("FORBIDDEN", "No access to this wedding");
  }
  return { auth, member };
}
