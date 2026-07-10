import { AntdProvider } from "@/components/providers/AntdProvider";

export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return <AntdProvider>{children}</AntdProvider>;
}
