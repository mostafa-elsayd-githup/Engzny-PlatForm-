import { CheckCircle2, MessageCircle, Search } from "lucide-react";

function HowWorksBanner() {
  const steps = [
    {
      number: "01",
      title: "اختار الخدمة",
      description: "تصفح الخدمات المتاحة واختار الخدمة المناسبة لاحتياجاتك.",
      icon: Search,
    },
    {
      number: "02",
      title: "تواصل مع مقدم الخدمة",
      description: "شوف تفاصيل الخدمة وتواصل مع مقدمها بسهولة.",
      icon: MessageCircle,
    },
    {
      number: "03",
      title: "اطلب خدمتك",
      description: "حدد احتياجاتك واتفق على التفاصيل وابدأ طلبك.",
      icon: CheckCircle2,
    },
  ];
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <div className="mx-auto mb-14 max-w-xl text-center">
        <span className="mb-3 inline-block text-xs font-bold text-(--BrandEmerald-Color)">
          بكل سهولة
        </span>
        <h2 className="text-3xl font-black text-black sm:text-4xl">
          إزاي <span className="text-(--BrandEmerald-Color)">انجزني</span>{" "}
          بتشتغل؟
        </h2>
        <p className="mt-4 text-sm leading-7 text-(--text-muted)">
          خطوات بسيطة توصلك للخدمة اللي محتاجها من غير تعقيد.
        </p>
      </div>
      <div className="relative grid gap-8 md:grid-cols-3">
        <div className="absolute right-[17%] top-12 hidden h-px w-[66%] border-t-2 border-dashed border-(--border-color)/50 md:block" />
        {steps.map((step) => (
          <div
            key={step.number}
            className="relative z-10 rounded-3xl border border-(--border-color)/10 bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-[30px] bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color)">
              <step.icon size={35} strokeWidth={1.6} />
            </div>
            <span className="mb-3 inline-block rounded-full bg-[#10b981]/10 px-4 py-1.5 text-xs font-black text-(--BrandEmerald-Color)">
              الخطوة {step.number}
            </span>
            <h3 className="mb-3 text-xl text-black font-black text-balck">{step.title}</h3>
            <p className="text-sm leading-7 text-(--text-muted)">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowWorksBanner;
