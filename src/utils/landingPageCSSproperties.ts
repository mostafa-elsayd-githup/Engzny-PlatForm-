import type { CSSProperties } from "react";

export interface AuthLoadingScreenProps {
  label?: string;
  logoAlt?: string;
}

export const containerStyle: CSSProperties = {
  backgroundColor: "var(--bg-canvas, #0e1218)",
  color: "var(--text-primary, #f3f4f6)",
};

export const spinnerRingStyle: CSSProperties = {
  borderColor: "var(--border-color, #1e293b)",
  borderTopColor: "var(--BrandEmerald-Color, #10b981)",
  borderRightColor: "var(--Brand-Emerald-Dark, #047857)",
};

export const logoFrameStyle: CSSProperties = {
  backgroundColor: "var(--Primary-color, #0f172a)",
  borderColor: "var(--BrandEmerald-Color, #10b981)",
};
