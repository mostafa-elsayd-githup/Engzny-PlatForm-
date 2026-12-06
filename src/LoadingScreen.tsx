import {
  containerStyle,
  logoFrameStyle,
  spinnerRingStyle,
  type AuthLoadingScreenProps,
} from "./utils/loadingScreenCSSproperties";

export default function AuthLoadingScreen({
  label = "جاري التحقق من الصلاحيات...",
  logoAlt = "شعار المنصة",
}: AuthLoadingScreenProps) {
  return (
    <div
      style={containerStyle}
      className="min-h-screen w-full px-4 py-8 flex items-center justify-center transition-colors duration-300"
      role="status"
      aria-live="polite"
    >
      <div className="w-full max-w-xs sm:max-w-sm rounded-2xl px-6 py-8 sm:px-8 sm:py-10 flex flex-col items-center justify-center gap-5 text-center transition-colors duration-300">
        <div className="relative flex items-center justify-center w-40 h-40 sm:w-50 sm:h-50 md:w-60 md:h-60">
          <span
            style={spinnerRingStyle}
            className="absolute inset-0 rounded-full border-4 animate-spin"
            aria-hidden="true"
          />
          <div
            style={logoFrameStyle}
            className="relative z-10 w-35 h-35 sm:w-45 sm:h-45 md:w-50 md:h-50 rounded-full border-2 overflow-hidden flex items-center justify-center"
          >
            <img
              src="/platformLogo.png"
              alt={logoAlt}
              className="h-25 sm:h-32 object-cover object-center animate-pulse"
            />
          </div>
        </div>
        <p
          style={{ color: "var(--text-primary, #f3f4f6)" }}
          className="text-sm sm:text-base font-medium tracking-wide"
        >
          {label}
        </p>

        <span
          style={{ color: "var(--text-muted, #94a3b8)" }}
          className="text-xs animate-pulse"
        >
          يرجى الانتظار لحظات...
        </span>
      </div>
    </div>
  );
}
