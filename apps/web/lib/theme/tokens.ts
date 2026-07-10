/** Invitee palette + Airbnb DLS spacing/radius/shadow patterns */
export const colors = {
  primary: "#800020",
  primaryDark: "#570013",
  primaryLight: "#af2b3e",
  gold: "#cca730",
  cream: "#fbf9f5",
  surface: "#ffffff",
  surfaceMuted: "#f5f3ef",
  text: "#1b1c1a",
  textSecondary: "#584141",
  textMuted: "#8c7071",
  border: "#e0bfbf",
  borderLight: "#efeeea",
} as const;

/** 8px grid — Airbnb-style rhythm */
export const space = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 9999,
} as const;

/** Layered elevation — subtle lift on hover (Airbnb card pattern) */
export const shadow = {
  sm: "0 1px 2px rgba(27, 28, 26, 0.06), 0 1px 3px rgba(27, 28, 26, 0.04)",
  md: "0 2px 4px rgba(27, 28, 26, 0.06), 0 6px 16px rgba(128, 0, 32, 0.08)",
  lg: "0 4px 8px rgba(27, 28, 26, 0.08), 0 12px 28px rgba(128, 0, 32, 0.1)",
  header: "0 1px 0 rgba(224, 191, 191, 0.6)",
} as const;

export const layout = {
  pageMaxWidth: 1280,
  headerHeight: 72,
  siderWidth: 240,
} as const;
