"use client";

// Live invite preview per invitee_create_your_wedding design.
export default function InvitePreviewCard({
  partner1,
  partner2,
  date,
}: {
  partner1: string;
  partner2: string;
  date?: string;
}) {
  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date to be determined";

  return (
    <div
      className="rounded-3xl border border-gold/40 bg-white/70 shadow-warm-lg px-10 py-14 text-center max-w-sm mx-auto"
      data-testid="invite-preview"
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-charcoal-muted">
        You are invited to the wedding of
      </p>
      <p className="font-serif text-4xl font-bold text-primary mt-8">
        {partner1.trim() || "Partner 1"}
      </p>
      <p className="font-serif text-2xl text-gold my-2">&amp;</p>
      <p className="font-serif text-4xl font-bold text-primary">
        {partner2.trim() || "Partner 2"}
      </p>
      <p className="text-charcoal-muted mt-10">{formattedDate}</p>
    </div>
  );
}
