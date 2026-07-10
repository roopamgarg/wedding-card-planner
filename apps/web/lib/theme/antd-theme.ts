import type { ThemeConfig } from "antd";
import { brand } from "./tokens";

// Heritage & Modernity → antd ConfigProvider mapping (DESIGN.md).
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: brand.primary,
    colorBgContainer: brand.surface,
    colorBgLayout: brand.surface,
    colorWarning: brand.gold,
    colorTextBase: brand.charcoal,
    fontFamily: brand.fontSans,
    borderRadius: brand.borderRadius,
    borderRadiusLG: brand.borderRadiusLG,
  },
  components: {
    Typography: {
      fontFamilyCode: brand.fontSans,
    },
    Button: {
      fontWeight: 500,
    },
  },
};
