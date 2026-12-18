import type React from "react";
import { toast } from "sonner";

export default function successMessage(Message: string, icon: React.ReactNode) {
  return toast.success(<h1 className="font-bold">{Message}</h1>, {
    position: "bottom-right",
    duration: 4000,
    icon: (
      <span
        style={{
          backgroundColor: "var(--bg-canvas)",
          color: "var(--BrandEmerald-Color)",
          border:
            "1px solid color-mix(in srgb, var(--BrandEmerald-Color) 45%, var(--border-color))",
        }}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
      >
        {icon}
      </span>
    ),
    style: {
      background:
        "color-mix(in srgb, var(--card-surface) 92%, var(--bg-canvas))",
      color: "var(--text-primary)",
      border:
        "1px solid color-mix(in srgb, var(--BrandEmerald-Color) 35%, var(--border-color))",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      boxShadow: "var(--shadow)",
      borderRadius: "16px",
      padding: "14px 16px",
      width: "21rem",
      fontWeight: "bold",
    },
  });
}
