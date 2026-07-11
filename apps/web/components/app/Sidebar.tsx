"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layout, Menu } from "antd";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Palette,
  Send,
  MailCheck,
  Settings,
} from "lucide-react";

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "events", label: "Events", icon: CalendarDays },
  { key: "guests", label: "Guests", icon: Users },
  { key: "studio", label: "Studio", icon: Palette },
  { key: "share", label: "Share", icon: Send },
  { key: "rsvp", label: "RSVP", icon: MailCheck },
  { key: "settings/channels", label: "Settings", icon: Settings },
] as const;

export default function Sidebar({ slug }: { slug: string }) {
  const pathname = usePathname();
  const active =
    NAV.find(({ key }) => pathname.startsWith(`/w/${slug}/${key.split("/")[0]}`))
      ?.key ?? "dashboard";

  return (
    <Layout.Sider
      breakpoint="lg"
      collapsedWidth={64}
      width={220}
      style={{ background: "#fbf9f5", borderRight: "1px solid #efe3df" }}
    >
      <div className="px-5 py-5">
        <Link href="/weddings" className="font-serif text-2xl font-bold text-primary">
          Invitee
        </Link>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[active]}
        style={{ background: "transparent", borderInlineEnd: "none" }}
        items={NAV.map(({ key, label, icon: Icon }) => ({
          key,
          icon: <Icon size={16} aria-hidden />,
          label: <Link href={`/w/${slug}/${key}`}>{label}</Link>,
        }))}
      />
    </Layout.Sider>
  );
}
