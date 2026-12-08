import { ArrowLeft, Users } from "lucide-react";
import { Link } from "react-router";

function WorkerBanner() {
  return (
    <section className="px-5 pb-24">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-4xl bg-[radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.2),transparent_40%),linear-gradient(135deg,#0e1218,#0f172a_60%,#064e3b)] px-7 py-16 text-center sm:px-12 lg:py-20">
        <div className="hero-glow hero-glow-one" />
        <div className="relative z-10 mx-auto max-w-2xl">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--BrandEmerald-Color)/15 text-(--BrandEmerald-Color)">
            <Users size={28} />
          </div>
          <h2 className="mb-5 text-3xl font-black leading-relaxed text-white sm:text-4xl">
            عندك مهارة أو بتقدم خدمة؟
            <br />
            <span className="text-(--BrandEmerald-Color)">خلي الناس تعرفك!</span>
          </h2>
          <p className="mb-8 text-sm leading-8 text-(--text-muted)">
            انضم لمجتمع مقدمي الخدمات على انجزني، واعرض خدماتك وخلي العملاء
            يوصلولك بسهولة.
          </p>
          <Link
            to="/ContactUsWithWhatsApp"
            className="inline-flex items-center gap-3 rounded-xl bg-(--BrandEmerald-Color) px-8 py-4 text-sm font-bold text-black shadow-xl shadow-emerald-500/20 transition hover:-translate-y-1 hover:bg-(--Brand-Emerald-Dark)"
          >
            ابدأ كمقدم خدمة <ArrowLeft size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WorkerBanner;
