import {
  UserRound,
  ArrowLeft,
  ShieldCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import WorkerForm from "../../components/Forms/Worker/WorkerForm";
import { Link } from "react-router";
function JoinAsWorker() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-(--bg-canvas) px-4 py-12 text-(--text-primary) sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -right-40 top-0 h-112.5 w-112.5 rounded-full bg-(--BrandEmerald-Color)/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-112.5 w-112.5 rounded-full bg-(--Brand-Emerald-Dark)/10 blur-[130px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 flex items-center gap-2 text-sm text-(--text-muted)">
          <Link to="/" className="hover:text-(--BrandEmerald-Color)">
            الرئيسية
          </Link>
          <ArrowLeft size={15} />
          <span className="font-semibold text-(--BrandEmerald-Color)">
            انضم كمقدم خدمة
          </span>
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <section className="order-2 space-y-8 lg:order-1">
            <div className="flex w-fit items-center gap-2 rounded-full border border-(--BrandEmerald-Color)/20 bg-(--BrandEmerald-Color)/10 px-4 py-2 text-xs font-bold text-(--BrandEmerald-Color)">
              <Sparkles size={15} />
              انضم إلى مجتمع انجزني
            </div>
            <div className="space-y-5 text-start">
              <h1 className="text-3xl font-black leading-[1.6] sm:text-4xl lg:text-5xl">
                حوّل مهاراتك إلى
                <span className="block bg-linear-to-l from-(--BrandEmerald-Color) to-(--Brand-Emerald-Dark) bg-clip-text text-transparent">
                  فرص عمل حقيقية!
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-8 text-(--text-muted) sm:text-base">
                انضم إلى منصة انجزني وابدأ في عرض خدماتك والوصول إلى عملاء جدد
                يبحثون عن مهاراتك وخبراتك. سجل بياناتك وابدأ رحلتك معنا.
              </p>
            </div>
            <div className="space-y-5 text-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-(--BrandEmerald-Color)/20 bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color)">
                  <BriefcaseBusiness size={23} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold">اعرض خدماتك بسهولة</h3>
                  <p className="text-sm leading-7 text-(--text-muted)">
                    أضف خدماتك وتخصصاتك واجعل العملاء يتعرفون على مهاراتك.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-(--BrandEmerald-Color)/20 bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color)">
                  <UserRound size={23} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold">وصل لعملاء جدد</h3>
                  <p className="text-sm leading-7 text-(--text-muted)">
                    وسّع دائرة عملائك واعرض خبراتك للأشخاص المهتمين بخدماتك.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-(--BrandEmerald-Color)/20 bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color)">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold">ملف شخصي خاص بك</h3>
                  <p className="text-sm leading-7 text-(--text-muted)">
                    أنشئ ملفك الشخصي واعرض معلوماتك وتخصصك للعملاء.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-(--border-color) bg-(--card-surface) p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color)">
                <CheckCircle2 size={22} />
              </div>
              <p className="text-sm leading-7 text-(--text-muted)">
                خطوتك الأولى نحو فرص جديدة تبدأ من هنا. انضم إلينا وابدأ في بناء
                حضورك المهني.
              </p>
            </div>
          </section>
          <WorkerForm />
        </div>
      </div>
    </div>
  );
}

export default JoinAsWorker;
