"use client";

import { useState } from "react";
import { Layout } from "antd";
import { Sidebar } from "@/components/app/Sidebar";
import { Topbar } from "@/components/app/Topbar";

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
    <Layout style={{ minHeight: "100vh" }}>
      <Sidebar slug={slug} collapsed={collapsed} onCollapse={setCollapsed} />
      <Layout>
        <Topbar weddingName={weddingName} slug={slug} userName={userName} />
        <Content style={{ padding: 24, background: "#fbf9f5" }}>{children}</Content>
      </Layout>
    </Layout>
  );
}
