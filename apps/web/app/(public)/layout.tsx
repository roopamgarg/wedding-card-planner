import AntdProvider from "@/components/providers/AntdProvider";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AntdProvider>{children}</AntdProvider>;
}
