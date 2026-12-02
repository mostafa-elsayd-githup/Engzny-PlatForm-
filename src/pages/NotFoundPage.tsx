import { useLocation, useNavigate } from "react-router";
import { ArrowRight, Home, SearchX, Compass, AlertCircle } from "lucide-react";

function NotFoundPage() {
  const navigate = useNavigate();
  const requestedPath = useLocation().pathname + useLocation().search;

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-(--bg-canvas) px-4 py-12 text-(--text-primary)">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-(--BrandEmerald-Color)/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-(--Brand-Emerald-Dark)/10 blur-[120px]" />
      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        <div className="relative mx-auto mb-8 flex h-25 w-25 md:h-28 md:w-28 items-center justify-center rounded-4xl border border-(--BrandEmerald-Color)/20 bg-(--BrandEmerald-Color)/10 shadow-[var(--shadow)] sm:h-32 sm:w-32">
          <SearchX
            size={55}
            strokeWidth={1.4}
            className="text-(--BrandEmerald-Color)"
          />
          <span className="absolute -left-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border border-(--border-color) bg-(--card-surface) text-(--error-color)">
            <AlertCircle size={19} />
          </span>
        </div>
        <h1 className="mb-3 text-7xl font-black tracking-tight text-(--BrandEmerald-Color) sm:text-8xl">
          404
        </h1>
        <h2 className="mb-4 text-2xl font-black sm:text-3xl">
          عذراً! الصفحة غير موجودة
        </h2>
        <p className="mx-auto mb-8 max-w-lg text-sm leading-8 text-(--text-muted) sm:text-base">
          يبدو أنك وصلت إلى مسار غير صحيح أو أن الصفحة التي تبحث عنها غير متاحة.
          تأكد من كتابة الرابط بشكل صحيح أو ارجع إلى الصفحة الرئيسية.
        </p>
        <div className="mb-8 rounded-2xl border border-(--border-color) bg-(--card-surface) p-5 text-right">
          <div className="flex  items-center gap-2 text-sm font-bold">
            <Compass size={18} className="text-(--BrandEmerald-Color) " />
            <span>
              {" "}
              المسار
              <code
                dir="ltr"
                className="break-all text-sm text-(--error-color) mx-2 un"
              >
                ( {requestedPath} )
              </code>
              غير موجود
            </span>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          {" "}
          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 rounded-xl bg-(--BrandEmerald-Color) px-7 py-3.5 text-sm font-bold text-white shadow-[var(--shadow)] transition-all duration-300 hover:bg-(--Brand-Emerald-Dark) hover:-translate-y-1 active:scale-95"
          >
            <Home size={18} />
            العودة للرئيسية
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 rounded-xl border border-(--border-color) bg-(--card-surface) px-7 py-3.5 text-sm font-bold transition-all duration-300 hover:border-(--BrandEmerald-Color) hover:text-(--BrandEmerald-Color) hover:-translate-y-1 active:scale-95"
          >
            <ArrowRight size={18} />
            الرجوع للخلف
          </button>
        </div>
        <div className="mt-12 flex items-center justify-center gap-2 text-xs text-(--text-muted)">
          <span className="h-2 w-2 rounded-full bg-(--BrandEmerald-Color)" />
          منصة انجزني - خدماتك في مكان واحد
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
