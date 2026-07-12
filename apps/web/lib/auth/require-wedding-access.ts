import type { MemberRole } from "@wedding-card-planner/db";
import { DomainError } from "@/lib/errors/domain-error";
import {
  WeddingMemberRepository,
  type Membership,
} from "@/lib/models/repositories/wedding-member.repository";

// OWNER outranks CO_PLANNER.
const roleRank: Record<MemberRole, number> = {
  OWNER: 2,
  CO_PLANNER: 1,
};

export async function requireWeddingAccess(
  slug: string,
  userId: string,
  minRole: MemberRole = "CO_PLANNER"
): Promise<Membership> {
  const membership = await WeddingMemberRepository.findMembership(slug, userId);
  if (!membership) {
    throw new DomainError("FORBIDDEN", "You do not have access to this wedding.");
  }
  if (roleRank[membership.role] < roleRank[minRole]) {
    throw new DomainError(
      "FORBIDDEN",
      `This action requires the ${minRole} role.`
    );
  }
  return membership;
}
