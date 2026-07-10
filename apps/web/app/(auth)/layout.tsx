import { AntdProvider } from "@/components/providers/AntdProvider";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AntdProvider>
      <div style={{ display: "grid", minHeight: "100vh", gridTemplateColumns: "1fr 1fr" }}>
        <div className="invitee-auth-hero">
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: 40, marginBottom: 16, letterSpacing: "-0.02em" }}>
            Invitee
          </h1>
          <p style={{ opacity: 0.92, maxWidth: 360, lineHeight: 1.6, fontSize: 18 }}>
            One place for guests, events, invitations, and RSVPs — without the spreadsheet chaos.
          </p>
        </div>
        <div className="invitee-auth-panel">
          <div className="invitee-auth-card">{children}</div>
        </div>
      </div>
    </AntdProvider>
  );
}
