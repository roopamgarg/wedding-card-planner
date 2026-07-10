export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <div style={{ minHeight: "100vh", background: "#fbf9f5" }}>{children}</div>;
}
