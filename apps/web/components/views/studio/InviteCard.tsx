type InviteCardProps = {
  title: string;
  body: string;
  accentColor?: string;
  couple?: string;
  eventName?: string;
  eventDate?: string | null;
  venue?: string | null;
  compact?: boolean;
};

export function InviteCard({
  title,
  body,
  accentColor = "#800020",
  couple,
  eventName,
  eventDate,
  venue,
  compact,
}: InviteCardProps) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: compact ? 12 : 24,
        border: `1px solid ${accentColor}22`,
        boxShadow: "0 12px 40px rgba(128, 0, 32, 0.06)",
        padding: compact ? 20 : 40,
        maxWidth: compact ? 320 : 480,
        margin: "0 auto",
        textAlign: "center",
        fontFamily: '"Playfair Display", Georgia, serif',
      }}
    >
      {couple && (
        <p style={{ color: accentColor, fontSize: compact ? 14 : 18, marginBottom: 8, letterSpacing: "0.05em" }}>
          {couple}
        </p>
      )}
      <h2 style={{ fontSize: compact ? 22 : 32, margin: "0 0 16px", color: "#1b1c1a" }}>{title}</h2>
      <p style={{ fontFamily: '"Inter", sans-serif', fontSize: compact ? 14 : 16, color: "#584141", lineHeight: 1.6 }}>
        {body}
      </p>
      {eventName && (
        <div style={{ marginTop: 24, paddingTop: 16, borderTop: `1px solid ${accentColor}33` }}>
          <div style={{ fontWeight: 600 }}>{eventName}</div>
          {eventDate && <div style={{ fontSize: 14, color: "#584141" }}>{eventDate}</div>}
          {venue && <div style={{ fontSize: 14, color: "#584141" }}>{venue}</div>}
        </div>
      )}
    </div>
  );
}
