"use client";

import { useState } from "react";
import { Layout } from "antd";
import { Sidebar } from "@/components/app/Sidebar";
import { Topbar } from "@/components/app/Topbar";
import { colors, space } from "@/lib/theme/tokens";

const { Content } = Layout;

type WeddingShellProps = {
  slug: string;
  weddingName: string;
  userName?: string;
  children: React.ReactNode;
};

export function WeddingShell({ slug, weddingName, userName, children }: WeddingShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ minHeight: "100vh", background: colors.cream }}>
      <Sidebar slug={slug} collapsed={collapsed} onCollapse={setCollapsed} />
      <Layout>
        <Topbar weddingName={weddingName} slug={slug} userName={userName} />
        <Content style={{ padding: space.lg, background: colors.cream }}>{children}</Content>
      </Layout>
    </Layout>
  );
}
