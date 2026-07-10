"use client";

import { LogoutOutlined, SettingOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Dropdown, Layout, Space, Typography } from "antd";
import type { MenuProps } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOutAction } from "@/lib/actions/auth";

const { Header } = Layout;

type TopbarProps = {
  weddingName: string;
  slug: string;
  userName?: string;
};

export function Topbar({ weddingName, slug, userName = "You" }: TopbarProps) {
  const router = useRouter();

  const menuItems: MenuProps["items"] = [
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: <Link href={`/w/${slug}/settings/channels`}>Settings</Link>,
    },
    { type: "divider" },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Log out",
      onClick: async () => {
        await signOutAction();
        router.push("/login");
      },
    },
  ];

  return (
    <Header
      style={{
        background: "#fff",
        borderBottom: "1px solid #e0bfbf",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
      }}
    >
      <Typography.Title level={4} style={{ margin: 0, fontFamily: '"Playfair Display", serif' }}>
        {weddingName}
      </Typography.Title>
      <Dropdown menu={{ items: menuItems }} placement="bottomRight">
        <Space style={{ cursor: "pointer" }}>
          <Avatar icon={<UserOutlined />} style={{ backgroundColor: "#800020" }} />
          <span>{userName}</span>
        </Space>
      </Dropdown>
    </Header>
  );
}
