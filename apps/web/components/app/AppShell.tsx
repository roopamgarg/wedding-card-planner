"use client";

import { Layout } from "antd";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell({
  slug,
  children,
}: Readonly<{ slug: string; children: React.ReactNode }>) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sidebar slug={slug} />
      <Layout>
        <Topbar slug={slug} />
        <Layout.Content style={{ padding: 24 }}>{children}</Layout.Content>
      </Layout>
    </Layout>
  );
}
