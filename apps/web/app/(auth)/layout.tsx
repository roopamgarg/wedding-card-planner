import AntdProvider from "@/components/providers/AntdProvider";

// Brand continuity (INV-055): auth screens inherit Playfair/Inter and the
// cream surface from the root layout; antd theme applies the burgundy.
export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AntdProvider>
      <div className="min-h-screen bg-ivory text-charcoal">{children}</div>
    </AntdProvider>
  );
}
