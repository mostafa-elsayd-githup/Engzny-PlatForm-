import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "react-router";
function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-170 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_20%,rgba(16,185,129,0.11),transparent_48%),linear-gradient(180deg,#0e1218_0%,#0f172a_65%,#17212c_100%)] px-5 pb-20 pt-32 text-center lg:min-h-190"
    >
      <div className="pointer-events-none absolute -right-25 top-[10%] h-75 w-75 rounded-full bg-(--BrandEmerald-Color) opacity-20 blur-[90px] max-sm:opacity-10 max-sm:blur-[65px]" />
      <div className="pointer-events-none absolute -left-25 bottom-[10%] h-62.5 w-62.5 rounded-full bg-(--BrandEmerald-Color) opacity-20 blur-[90px] max-sm:opacity-10 max-sm:blur-[65px]" />
      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-(--border-color)/20 bg-(--BrandEmerald-Color)/10 px-4 py-2 text-xs font-semibold text-(--BrandEmerald-Color)">
          <Sparkles size={14} />
          <span>منصة واحدة لكل الخدمات اللي تحتاجها</span>
        </div>
        <h1 className="mb-6 text-4xl font-black leading-normal tracking-tight text-white sm:text-5xl lg:text-[65px]">
          كل خدماتك في مكان واحد
          <br />
          <span className="bg-linear-to-l from-(--Brand-Emerald-Dark) via-(--BrandEmerald-Color) to-[#38bdf8] bg-clip-text text-transparent">
            ووقتك أغلى من إنك تضيّعه!
          </span>
        </h1>
        <p className="mx-auto mb-9 max-w-2xl text-sm leading-8 text-(--text-muted) sm:text-sm">
          مع انجزني، وصل لأفضل مقدمي الخدمات بسهولة. استكشف الخدمات، قارن
          اختياراتك، وتواصل مع الشخص المناسب لإنجاز شغلك بأقل مجهود.
        </p>
        <div className="mb-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#services"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-(--BrandEmerald-Color) px-7 py-4 text-sm font-bold text-black shadow-xl shadow-emerald-500/20 transition hover:-translate-y-1 hover:bg-(--Brand-Emerald-Dark) sm:w-auto"
          >
            اكتشف الخدمات <ArrowLeft size={17} />
          </a>
          <Link
            to="/ContactUsWithWhatsApp"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-(--border-color) px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
          >
            انضم كمقدم خدمة <Users size={17} />
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs text-(--text-muted)">
          <span className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-(--BrandEmerald-Color)" />{" "}
            خدمات متنوعة
          </span>
          <span className="flex items-center gap-2">
            <Clock3 size={16} className="text-(--BrandEmerald-Color)" /> توفير
            الوقت والمجهود
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-(--BrandEmerald-Color)" />{" "}
            سهولة الوصول للخدمات
          </span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-32 w-full bg-linear-to-b from-transparent to-(--text-primary)" />
    </section>
  );
}

export default Hero;
