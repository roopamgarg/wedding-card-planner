import AntdProvider from "@/components/providers/AntdProvider";

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AntdProvider>
      <div className="min-h-screen bg-ivory text-charcoal">{children}</div>
    </AntdProvider>
  );
}
