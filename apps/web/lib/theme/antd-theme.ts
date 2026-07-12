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
    // antd's default blue link fails WCAG AA contrast on the cream surface.
    colorLink: brand.primary,
    colorLinkHover: brand.primaryLight,
    // Default placeholder/description grays also miss AA (1.65–2.7:1).
    colorTextPlaceholder: "#595959",
    colorTextDescription: "#595959",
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
