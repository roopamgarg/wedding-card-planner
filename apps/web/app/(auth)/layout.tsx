import { AntdProvider } from "@/components/providers/AntdProvider";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AntdProvider>
      <div style={{ display: "grid", minHeight: "100vh", gridTemplateColumns: "1fr 1fr" }}>
        <div
          style={{
            background: "#800020",
            color: "#fff",
            padding: 48,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
          className="hidden md:flex"
        >
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 40, marginBottom: 16 }}>Invitee</h1>
          <p style={{ fontFamily: '"Inter", sans-serif', opacity: 0.9, maxWidth: 360, lineHeight: 1.6 }}>
            One place for guests, events, invitations, and RSVPs — without the spreadsheet chaos.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 32,
            background: "#fbf9f5",
          }}
        >
          {children}
        </div>
      </div>
    </AntdProvider>
  );
}
