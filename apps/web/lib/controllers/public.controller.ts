import { DomainError } from "@/lib/errors/domain-error";
import { DeliveryRepository } from "@/lib/models/repositories/delivery.repository";
import { RsvpRepository } from "@/lib/models/repositories/rsvp.repository";
import { ActivityRepository } from "@/lib/models/repositories/activity.repository";
import { rsvpSubmissionSchema } from "@/lib/validators/rsvp.schema";
import type { InvitationContent } from "@/lib/validators/invitation.schema";
import type { TemplateConfig } from "@/lib/models/repositories/invitation-template.repository";
import { canTransition } from "./delivery.controller";

// ponytail: in-memory per-token throttle — enough to blunt abuse for MVP;
// a shared store (e.g. Upstash) is the upgrade path for multi-instance.
const lastSubmit = new Map<string, number>();
const SUBMIT_THROTTLE_MS = 2000;

export type PublicInviteContext = {
  guestName: string;
  content: InvitationContent;
  config: TemplateConfig;
  events: { id: string; name: string; date: Date | null }[];
  existing: {
    responses: { eventId: string; status: "ACCEPTED" | "DECLINED" }[];
    headcount: number;
    dietary: string | null;
  } | null;
};

async function loadContext(token: string) {
  const delivery = await DeliveryRepository.findByTokenWithContext(token);
  if (!delivery) throw new DomainError("NOT_FOUND", "Invitation not found.");
  return delivery;
}

function toContext(
  delivery: Awaited<ReturnType<typeof DeliveryRepository.findByTokenWithContext>>
): PublicInviteContext {
  const d = delivery!;
  const rsvps = d.guest.rsvps;
  return {
    guestName: d.guest.name,
    content: d.invitation.contentJson as InvitationContent,
    config: d.invitation.template.configJson as TemplateConfig,
    events: d.guest.eventAccess
      .filter((a) => a.event.active)
      .map((a) => ({ id: a.event.id, name: a.event.name, date: a.event.date })),
    existing:
      rsvps.length > 0
        ? {
            responses: rsvps.map((r) => ({ eventId: r.eventId, status: r.status })),
            headcount: rsvps[0].headcount,
            dietary: rsvps[0].dietary,
          }
        : null,
  };
}

export const PublicController = {
  /** Public invite view — logs the first open (idempotent). */
  async getInvite(token: string): Promise<PublicInviteContext> {
    const delivery = await loadContext(token);

    if (canTransition(delivery.status, "opened")) {
      await DeliveryRepository.setStatus(delivery.id, "opened", {
        openedAt: new Date(),
      });
      await ActivityRepository.create({
        weddingId: delivery.weddingId,
        type: "invite.opened",
        message: `${delivery.guest.name} opened their invitation`,
      });
    }
    return toContext(delivery);
  },

  async getRsvpContext(token: string): Promise<PublicInviteContext> {
    const delivery = await loadContext(token);
    return toContext(delivery);
  },

  async submitRsvp(token: string, rawInput: unknown): Promise<void> {
    const last = lastSubmit.get(token);
    if (last && Date.now() - last < SUBMIT_THROTTLE_MS) {
      throw new DomainError("CONFLICT", "Please wait a moment before resubmitting.");
    }
    lastSubmit.set(token, Date.now());

    const parsed = rsvpSubmissionSchema.safeParse(rawInput);
    if (!parsed.success) {
      throw new DomainError("VALIDATION", parsed.error.issues[0].message);
    }

    const delivery = await loadContext(token);
    const accessibleIds = new Set(delivery.guest.eventAccess.map((a) => a.event.id));
    for (const response of parsed.data.responses) {
      if (!accessibleIds.has(response.eventId)) {
        throw new DomainError("VALIDATION", "You can only respond to your own events.");
      }
    }

    await RsvpRepository.upsertResponses({
      weddingId: delivery.weddingId,
      guestId: delivery.guest.id,
      responses: parsed.data.responses,
      headcount: parsed.data.headcount,
      dietary: parsed.data.dietary,
    });

    const accepted = parsed.data.responses.filter((r) => r.status === "ACCEPTED").length;
    await ActivityRepository.create({
      weddingId: delivery.weddingId,
      type: "rsvp.received",
      message: `${delivery.guest.name} RSVP'd — ${accepted} accepted of ${parsed.data.responses.length}`,
    });
  },
};
