import { prisma, type MemberRole } from "@wedding-card-planner/db";

export type Membership = {
  weddingId: string;
  role: MemberRole;
};

export const WeddingMemberRepository = {
  /** Owner counts as OWNER even without an explicit member row. */
  async findMembership(
    slug: string,
    userId: string
  ): Promise<Membership | null> {
    const wedding = await prisma.wedding.findUnique({
      where: { slug },
      select: {
        id: true,
        ownerId: true,
        members: { where: { userId }, select: { role: true } },
      },
    });
    if (!wedding) return null;
    if (wedding.ownerId === userId)
      return { weddingId: wedding.id, role: "OWNER" };
    const member = wedding.members[0];
    return member ? { weddingId: wedding.id, role: member.role } : null;
  },
};
