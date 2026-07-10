"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DashboardOutlined,
  CalendarOutlined,
  TeamOutlined,
  FormatPainterOutlined,
  ShareAltOutlined,
  CheckSquareOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { Layout, Menu } from "antd";

const { Sider } = Layout;

type SidebarProps = {
  slug: string;
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
};

const navItems = [
  { key: "dashboard", label: "Dashboard", icon: DashboardOutlined, segment: "dashboard" },
  { key: "events", label: "Events", icon: CalendarOutlined, segment: "events" },
  { key: "guests", label: "Guests", icon: TeamOutlined, segment: "guests" },
  { key: "studio", label: "Studio", icon: FormatPainterOutlined, segment: "studio" },
  { key: "share", label: "Share", icon: ShareAltOutlined, segment: "share" },
  { key: "rsvp", label: "RSVP", icon: CheckSquareOutlined, segment: "rsvp" },
  { key: "settings", label: "Settings", icon: SettingOutlined, segment: "settings" },
] as const;

export function Sidebar({ slug, collapsed, onCollapse }: SidebarProps) {
  const pathname = usePathname();
  const base = `/w/${slug}`;

  const selected = navItems.find((item) => pathname.startsWith(`${base}/${item.segment}`))?.key ?? "dashboard";

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      width={240}
      theme="light"
      style={{ borderRight: "1px solid #e0bfbf" }}
    >
      <div style={{ padding: "20px 16px", borderBottom: "1px solid #efeeea" }}>
        <Link href={base} style={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: 20, color: "#800020" }}>
          Invitee
        </Link>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[selected]}
        items={navItems.map((item) => ({
          key: item.key,
          icon: <item.icon />,
          label: <Link href={`${base}/${item.segment}`}>{item.label}</Link>,
        }))}
        style={{ border: "none", padding: "8px 0" }}
      />
    </Sider>
  );
}
