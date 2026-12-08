import { ArrowLeft, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router";
import {
  BENEFITS,
  REQUIREMENTS,
} from "../../utils/Arrays/Worker/JoinAsWorkerArrays";
import WhatsAppContactForm from "../../components/Forms/Worker/WhatsAppContactForm";

function ContactUsWithWhatsApp() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-(--bg-canvas) px-4 py-12 text-(--text-primary) sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -right-40 top-0 h-112.5 w-112.5 rounded-full bg-(--BrandEmerald-Color)/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-112.5 w-112.5 rounded-full bg-(--Brand-Emerald-Dark)/10 blur-[130px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 flex items-center gap-2 text-sm text-(--text-muted)">
          <Link to="/" className="transition hover:text-(--BrandEmerald-Color)">
            الرئيسية
          </Link>
          <ArrowLeft size={15} className="text-(--BrandEmerald-Color)" />
          <span className="font-semibold text-(--BrandEmerald-Color)">
            انضم كمقدم خدمة
          </span>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <section className="space-y-8 text-start">
            <div className="flex w-fit items-center gap-2 rounded-full border border-(--BrandEmerald-Color)/25 bg-(--BrandEmerald-Color)/10 px-4 py-2 text-xs font-bold text-(--BrandEmerald-Color)">
              <Sparkles size={15} className="text-(--BrandEmerald-Color)" />
              انضم إلى مجتمع انجزني
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl font-black leading-[1.55] sm:text-4xl lg:text-5xl">
                حوّل مهاراتك إلى
                <span className="block bg-linear-to-l from-(--BrandEmerald-Color) to-(--Brand-Emerald-Dark) bg-clip-text text-transparent">
                  فرص عمل حقيقية!
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-8 text-(--text-muted) sm:text-base">
                انضم إلى منصة انجزني وابدأ في عرض خدماتك والوصول إلى عملاء جدد
                يبحثون عن مهاراتك وخبراتك في مختلف التخصصات.
              </p>
            </div>
            <div className="space-y-4">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-(--border-color) bg-(--card-surface)/80 p-4 transition hover:border-(--BrandEmerald-Color)/40"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-(--border-color) bg-(--Primary-color)">
                      <Icon size={22} color={item.iconColor} />
                    </div>
                    <div>
                      <h3 className="mb-1 font-bold text-(--text-primary)">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-7 text-(--text-muted)">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="space-y-4 rounded-2xl border border-(--border-color) bg-(--card-surface) p-6">
              <div className="flex items-center justify-between border-b border-(--border-color) pb-3.5">
                <h2 className="text-base font-bold text-(--text-primary)">
                  شروط ومتطلبات الانضمام
                </h2>
                <span className="rounded-full bg-(--BrandEmerald-Color)/10 px-3 py-1 text-xs font-semibold text-(--BrandEmerald-Color)">
                  مراجعة وتأكيد
                </span>
              </div>

              <div className="space-y-4">
                {REQUIREMENTS.map((req) => {
                  const ReqIcon = req.icon;
                  return (
                    <div key={req.title} className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--border-color) bg-(--Primary-color)">
                        <ReqIcon size={18} color={req.iconColor} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-(--text-primary)">
                          {req.title}
                        </h3>
                        <p className="mt-1 text-xs leading-6 text-(--text-muted) sm:text-sm">
                          {req.details}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-(--border-color) bg-(--card-surface) p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--BrandEmerald-Color)/10">
                <CheckCircle2
                  size={22}
                  className="text-(--BrandEmerald-Color)"
                />
              </div>
              <p className="text-sm leading-7 text-(--text-muted)">
                نحرص على مراجعة الطلبات وتنسيق المقابلة وتجهيز الأوراق لضمان
                تجربة موثوقة ومثمرة للجميع داخل المنصة.
              </p>
            </div>
          </section>
          <section className="lg:sticky lg:top-8">
            <div className="overflow-hidden rounded-[28px] border border-(--border-color) bg-(--bg-canvas)/50 shadow-2xl shadow-black/30">
              <div className="flex flex-col items-center border-b border-(--border-color) bg-(--card-surface) px-6 py-8 text-center sm:px-9">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-(--BrandEmerald-Color)/30 bg-(--BrandEmerald-Color)/10">
                  <MessageCircle
                    size={32}
                    className="text-(--BrandEmerald-Color)"
                  />
                </div>
                <h2 className="text-2xl font-black text-(--text-primary)">
                  ابدأ التقديم عبر واتساب
                </h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-(--text-muted)">
                  اكتب بياناتك الأساسية لتجهيز رسالتك، ثم تواصل معنا مباشرة
                  لتحديد موعد المقابلة وتجهيز الأوراق المطلوبة وتفعيل حسابك بعد
                  إتمام الاتفاق.
                </p>
              </div>
              <WhatsAppContactForm />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default ContactUsWithWhatsApp;
