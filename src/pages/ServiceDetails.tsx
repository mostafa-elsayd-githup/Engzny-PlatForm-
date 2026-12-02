import {
  ArrowRight,
  ArrowLeft,
  Star,
  MapPin,
  Clock3,
  ShieldCheck,
  CheckCircle2,
  CalendarDays,
  Wrench,
} from "lucide-react";
import { Link } from "react-router";

export default function ServiceDetails() {
  const service = {
    title: "صيانة الأجهزة المنزلية",
    category: "الصيانة",
    description:
      "صيانة وإصلاح جميع الأجهزة المنزلية بأفضل جودة وسرعة في التنفيذ.",
    longDescription:
      "نقدم خدمات صيانة متكاملة للأجهزة المنزلية، بداية من تشخيص الأعطال وحتى الإصلاح النهائي. نحرص على تقديم خدمة احترافية باستخدام الأدوات المناسبة، مع الاهتمام بجودة العمل ورضا العملاء. سواء كنت تواجه مشكلة في الغسالة أو الثلاجة أو أي جهاز منزلي آخر، يمكنك الاعتماد علينا للحصول على خدمة مناسبة لاحتياجاتك.",
    price: 150,
    rating: 4.9,
    reviews: 28,
    location: "القاهرة، مصر",
    responseTime: "خلال ساعة",
    duration: "من ساعة إلى ساعتين",
    createdAt: "15 نوفمبر 2026",

    features: [
      "صيانة جميع الأجهزة المنزلية",
      "تشخيص الأعطال بدقة",
      "سرعة الاستجابة للطلبات",
      "استخدام أدوات صيانة احترافية",
      "الاهتمام بجودة الخدمة",
      "تقديم حلول مناسبة للمشكلة",
    ],

    provider: {
      name: "أحمد محمد",
      username: "@ahmed_maintenance",
      rating: 4.9,
      reviews: 28,
      completedServices: 45,
      experience: "5 سنوات خبرة",
      location: "القاهرة، مصر",
      description:
        "متخصص في صيانة الأجهزة المنزلية، وأسعى دائمًا لتقديم خدمة مميزة بجودة عالية واهتمام بأدق التفاصيل.",
      verified: true,
    },
  };

  return (
    <div className="min-h-screen bg-(--bg-canvas) px-4 py-8 text-(--text-primary) sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-(--text-muted)">
          <Link
            to="/"
            className="cursor-pointer transition hover:text-(--BrandEmerald-Color)"
          >
            الرئيسية
          </Link>
          <ArrowLeft size={15} />
          <span
            id="services"
            className="cursor-pointer transition hover:text-(--BrandEmerald-Color)"
          >
            الخدمات
          </span>
          <ArrowLeft size={15} />
          <span className="font-semibold text-(--text-primary)">
            تفاصيل الخدمة
          </span>
        </div>
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-(--BrandEmerald-Color)/10 px-3 py-1.5 text-xs font-bold text-(--BrandEmerald-Color)">
                {service.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-(--BrandEmerald-Color)">
                <CheckCircle2 size={14} />
                خدمة متاحة
              </span>
            </div>
            <h1 className="text-2xl font-black sm:text-3xl lg:text-4xl">
              {service.title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-(--text-muted)">
              {service.description}
            </p>
          </div>
          <Link
            to="/"
            className="flex w-fit items-center gap-2 rounded-xl border border-(--border-color) bg-(--card-surface) px-4 py-3 text-sm font-semibold transition hover:border-(--BrandEmerald-Color) hover:text-(--BrandEmerald-Color)"
          >
            <ArrowRight size={17} />
            رجوع للخدمات
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          <div className="space-y-7 lg:col-span-2">
            <section className="relative flex min-h-70 items-center justify-center overflow-hidden rounded-3xl border border-(--border-color) bg-(--card-surface) sm:min-h-[380px]">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-(--BrandEmerald-Color)/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-(--Brand-Emerald-Dark)/10 blur-3xl" />
              <div className="relative flex w-20 h-20 md:h-36 md:w-36 items-center justify-center rounded-3xl border border-(--BrandEmerald-Color)/20 bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color) shadow-xl shadow-emerald-500/10 sm:h-44 sm:w-44">
                <Wrench size={50} strokeWidth={1.4} className="md:hidden" />
                <Wrench
                  size={75}
                  strokeWidth={1.4}
                  className="hidden md:block"
                />
              </div>
              <span className="absolute right-5 top-5 rounded-full border border-(--border-color) bg-(--card-surface) px-4 py-2 text-xs font-bold shadow-sm">
                {service.category}
              </span>
            </section>
            <section className="rounded-3xl border border-(--border-color) bg-(--card-surface) p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color)">
                  <Wrench size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-black">عن الخدمة</h2>
                  <p className="text-xs text-(--text-muted)">
                    تفاصيل ومعلومات الخدمة
                  </p>
                </div>
              </div>
              <p className="text-sm leading-8 text-(--text-muted)">
                {service.longDescription}
              </p>
              <div className="mt-8">
                <h3 className="mb-5 font-bold">مميزات الخدمة</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {service.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-canvas) p-4"
                    >
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-(--BrandEmerald-Color)"
                      />
                      <span className="text-sm text-(--text-muted)">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            <section className="rounded-3xl border border-(--border-color) bg-(--card-surface) p-6 sm:p-8">
              <h2 className="mb-6 text-lg font-black">معلومات الخدمة</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-4 rounded-2xl bg-(--bg-canvas) p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--iconList-color)/10 text-(--iconList-color)">
                    <MapPin size={21} />
                  </div>
                  <div>
                    <p className="mb-1 text-xs text-(--text-muted)">الموقع</p>
                    <p className="text-sm font-bold">{service.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl bg-(--bg-canvas) p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--iconRate-color)/10 text-(--iconRate-color)">
                    <Clock3 size={21} />
                  </div>
                  <div>
                    <p className="mb-1 text-xs text-(--text-muted)">
                      وقت الاستجابة
                    </p>
                    <p className="text-sm font-bold">{service.responseTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl bg-(--bg-canvas) p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                    <CalendarDays size={21} />
                  </div>
                  <div>
                    <p className="mb-1 text-xs text-(--text-muted)">
                      مدة التنفيذ
                    </p>
                    <p className="text-sm font-bold">{service.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl bg-(--bg-canvas) p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color)">
                    <ShieldCheck size={21} />
                  </div>
                  <div>
                    <p className="mb-1 text-xs text-(--text-muted)">
                      مقدم الخدمة
                    </p>
                    <p className="text-sm font-bold">
                      {service.provider.verified ? "حساب موثق" : "حساب عادي"}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
            <section className="rounded-3xl border border-(--border-color) bg-(--card-surface) p-6 shadow-sm">
              <p className="mb-2 text-sm text-(--text-muted)">سعر الخدمة</p>
              <div className="mb-5 flex items-baseline gap-2">
                <h2 className="text-3xl font-black text-(--BrandEmerald-Color)">
                  {service.price}
                </h2>
                <span className="text-sm text-(--text-muted)">جنيه مصري</span>
              </div>
              <div className="mb-6 flex items-center justify-between border-y border-(--border-color) py-4">
                <span className="text-sm text-(--text-muted)">التقييم</span>
                <span className="flex items-center gap-2 text-sm font-bold">
                  <Star
                    size={17}
                    fill="#f9be23"
                    className="text-(--iconRate-color)"
                  />
                  {service.rating}
                  <span className="text-xs font-normal text-(--text-muted)">
                    ({service.reviews} تقييم)
                  </span>
                </span>
              </div>
              <button className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-(--BrandEmerald-Color) px-5 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-500/15 transition hover:bg-(--Brand-Emerald-Dark) active:scale-[0.98]">
                اطلب الخدمة الآن
                <ArrowLeft size={17} />
              </button>
              <p className="mt-5 text-center text-xs leading-6 text-(--text-muted)">
                السعر النهائي وتفاصيل التنفيذ يتم الاتفاق عليها مع مقدم الخدمة.
              </p>
            </section>
            <div className="flex gap-3 rounded-2xl border border-(--BrandEmerald-Color)/20 bg-(--BrandEmerald-Color)/5 p-4">
              <ShieldCheck
                size={22}
                className="shrink-0 text-(--BrandEmerald-Color)"
              />
              <div>
                <h4 className="mb-1 text-sm font-bold">تعامل بأمان</h4>
                <p className="text-xs leading-6 text-(--text-muted)">
                  تأكد من الاتفاق على تفاصيل الخدمة والسعر مع مقدم الخدمة قبل
                  البدء.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
