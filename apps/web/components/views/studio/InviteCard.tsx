import type { InvitationContent } from "@/lib/validators/invitation.schema";
import type { TemplateConfig } from "@/lib/models/repositories/invitation-template.repository";

// INV-035: one generic renderer driven by contentJson + template configJson.
// ponytail: per-template overrides only when templates actually diverge.
export default function InviteCard({
  content,
  config,
}: {
  content: InvitationContent;
  config: TemplateConfig;
}) {
  const primary = content.primaryColor ?? config.colors.primary;

  return (
    <div
      data-testid="invite-card"
      className="rounded-3xl border shadow-warm-lg px-10 py-14 text-center max-w-sm mx-auto"
      style={{ background: config.colors.background, borderColor: `${primary}33` }}
    >
      <p
        className="text-[11px] uppercase tracking-[0.2em]"
        style={{ color: `${primary}99` }}
      >
        You are invited to the wedding of
      </p>
      <p className="font-serif text-4xl font-bold mt-8" style={{ color: primary }}>
        {content.partner1 || "Partner 1"}
      </p>
      <p
        className="font-serif text-2xl my-2"
        style={{ color: config.colors.accent }}
      >
        &amp;
      </p>
      <p className="font-serif text-4xl font-bold" style={{ color: primary }}>
        {content.partner2 || "Partner 2"}
      </p>

      <div className="mt-10 space-y-1" style={{ color: `${primary}cc` }}>
        <p>{content.date || "Date to be determined"}</p>
        {content.venue && <p>{content.venue}</p>}
      </div>

      {content.message && (
        <p className="mt-8 text-sm italic" style={{ color: `${primary}aa` }}>
          {content.message}
        </p>
      )}
    </div>
  );
}
