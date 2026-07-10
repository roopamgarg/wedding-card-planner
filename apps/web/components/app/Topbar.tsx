"use client";

import { Layout, Typography } from "antd";

export default function Topbar({ slug }: { slug: string }) {
  return (
    <Layout.Header
      style={{
        background: "#fbf9f5",
        borderBottom: "1px solid #efe3df",
        display: "flex",
        alignItems: "center",
        paddingInline: 24,
      }}
    >
      <Typography.Text
        strong
        className="font-serif"
        style={{ fontSize: 16 }}
        data-testid="topbar-slug"
      >
        {slug}
      </Typography.Text>
    </Layout.Header>
  );
}
