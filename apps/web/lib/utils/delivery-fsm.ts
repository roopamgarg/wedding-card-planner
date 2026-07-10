import { DeliveryStatus } from "@wedding-card-planner/db";

// ponytail: linear scan per transition; upgrade to adjacency map if statuses grow
const TRANSITIONS: Record<DeliveryStatus, readonly DeliveryStatus[]> = {
  queued: ["sent", "link_ready", "failed"],
  link_ready: ["user_confirmed_sent", "failed"],
  sent: ["delivered", "opened", "failed"],
  delivered: ["opened"],
  opened: [],
  user_confirmed_sent: [],
  failed: ["queued"],
};

export function canTransition(from: DeliveryStatus, to: DeliveryStatus): boolean {
  return TRANSITIONS[from].includes(to);
}

export function assertTransition(from: DeliveryStatus, to: DeliveryStatus): void {
  if (!canTransition(from, to)) {
    throw new Error(`Invalid delivery transition: ${from} → ${to}`);
  }
}
