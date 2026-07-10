"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { antdTheme } from "@/lib/theme/antd-theme";
import "@/app/app-theme.css";

export function AntdProvider({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={antdTheme}>
        <div className="invitee-app">{children}</div>
      </ConfigProvider>
    </AntdRegistry>
  );
}
