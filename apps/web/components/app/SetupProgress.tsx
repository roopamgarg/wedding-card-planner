"use client";

import { CheckCircleOutlined } from "@ant-design/icons";
import { Steps, Typography } from "antd";
import Link from "next/link";
import { colors } from "@/lib/theme/tokens";

type SetupProgressProps = {
  slug: string;
  steps: {
    couple: boolean;
    events: boolean;
    guests: boolean;
    invitation: boolean;
    sent: boolean;
  };
};

const STEP_DEFS = [
  { key: "couple" as const, title: "Couple details", href: (slug: string) => `/onboarding` },
  { key: "events" as const, title: "Add events", href: (slug: string) => `/w/${slug}/events` },
  { key: "guests" as const, title: "Import guests", href: (slug: string) => `/w/${slug}/guests` },
  { key: "invitation" as const, title: "Design invite", href: (slug: string) => `/w/${slug}/studio` },
  { key: "sent" as const, title: "Send first invite", href: (slug: string) => `/w/${slug}/share` },
];

export function SetupProgress({ slug, steps }: SetupProgressProps) {
  if (steps.sent) return null;

  const current = STEP_DEFS.findIndex((s) => !steps[s.key]);
  const items = STEP_DEFS.map((step, i) => ({
    title: (
      <Link href={step.href(slug)} style={{ color: steps[step.key] ? colors.primary : undefined, fontWeight: 500 }}>
        {step.title}
      </Link>
    ),
    status: steps[step.key] ? ("finish" as const) : i === current ? ("process" as const) : ("wait" as const),
    icon: steps[step.key] ? <CheckCircleOutlined /> : undefined,
  }));

  return (
    <div className="invitee-setup-strip">
      <Typography.Text type="secondary" style={{ display: "block", marginBottom: 12, fontWeight: 500 }}>
        Get ready to send — complete these steps
      </Typography.Text>
      <Steps size="small" current={current === -1 ? STEP_DEFS.length : current} items={items} />
    </div>
  );
}
