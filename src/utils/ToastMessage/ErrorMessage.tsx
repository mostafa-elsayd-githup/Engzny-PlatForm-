import type React from "react";
import { AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function ErrorMessage(message: string, icon?: React.ReactNode) {
  const displayIcon = icon ?? <AlertCircle className="h-5 w-5" />;

  return toast.error(<h1 className="font-bold">{message}</h1>, {
    position: "bottom-right",
    duration: 3500,
    icon: (
      <span
        style={{
          backgroundColor: "var(--bg-canvas)",
          color: "var(--error-color)",
          border:
            "1px solid color-mix(in srgb, var(--error-color) 45%, var(--border-color))",
        }}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
      >
        {displayIcon}
      </span>
    ),
    style: {
      background:
        "color-mix(in srgb, var(--card-surface) 92%, var(--bg-canvas))",
      color: "var(--text-primary)",
      border:
        "1px solid color-mix(in srgb, var(--error-color) 40%, var(--border-color))",
      borderTop: "3px solid var(--error-color)",
      boxShadow:
        "0 10px 25px -5px color-mix(in srgb, var(--error-color) 28%, transparent)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      borderRadius: "16px",
      padding: "14px 16px",
      width: "21rem",
      fontWeight: "bold",
    },
  });
}
