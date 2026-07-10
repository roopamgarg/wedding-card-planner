"use client";

import { LogoutOutlined, SettingOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Dropdown, Layout, Space } from "antd";
import type { MenuProps } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOutAction } from "@/lib/actions/auth";
import { colors } from "@/lib/theme/tokens";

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
    <Header className="invitee-topbar" style={{ lineHeight: "normal" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "100%" }}>
        <h1 className="invitee-page-title" style={{ fontSize: "1.125rem", margin: 0 }}>
          {weddingName}
        </h1>
        <Dropdown menu={{ items: menuItems }} placement="bottomRight" trigger={["click"]}>
          <Space style={{ cursor: "pointer", padding: "6px 8px", borderRadius: 8 }} className="invitee-card-interactive">
            <Avatar icon={<UserOutlined />} style={{ backgroundColor: colors.primary }} />
            <span style={{ fontWeight: 500 }}>{userName}</span>
          </Space>
        </Dropdown>
      </div>
    </Header>
  );
}
