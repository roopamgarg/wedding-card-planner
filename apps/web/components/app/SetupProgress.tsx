"use client";

import Link from "next/link";
import { Steps } from "antd";
import type { DashboardOverview } from "@/lib/controllers/dashboard.controller";

// INV-059: progressive wayfinding until the first invite is sent.
export default function SetupProgress({
  slug,
  setup,
}: {
  slug: string;
  setup: DashboardOverview["setup"];
}) {
  if (setup.hasSent) return null;

  const steps = [
    { key: "guests", title: "Add guests", href: `/w/${slug}/guests`, done: setup.hasGuests },
    { key: "studio", title: "Design invite", href: `/w/${slug}/studio`, done: setup.hasInvitation },
    { key: "channels", title: "Link a channel", href: `/w/${slug}/settings/channels`, done: setup.hasChannel },
    { key: "share", title: "Send invites", href: `/w/${slug}/share`, done: false },
  ];
  const current = steps.findIndex((s) => !s.done);

  return (
    <div
      className="rounded-2xl border border-border-warm bg-white p-5 mb-6"
      data-testid="setup-progress"
    >
      <p className="font-medium text-charcoal mb-3">
        Next step:{" "}
        <Link href={steps[current].href} className="text-primary">
          {steps[current].title} →
        </Link>
      </p>
      <Steps
        size="small"
        current={current}
        items={steps.map((s) => ({ title: <Link href={s.href}>{s.title}</Link> }))}
      />
    </div>
  );
}
