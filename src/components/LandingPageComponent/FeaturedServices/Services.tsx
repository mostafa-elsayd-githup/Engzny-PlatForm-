import {
  Droplets,
  Hammer,
  Monitor,
  Paintbrush,
  Search,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import React, { useState } from "react";

function Services() {
  type Category = {
    title: string;
    count: number;
    icon: LucideIcon;
    color: string;
    bg: string;
  };
  const categories: Category[] = [
    {
      title: "السباكة",
      count: 24,
      icon: Droplets,
      color: "#38bdf8",
      bg: "#38bdf81a",
    },
    {
      title: "الكهرباء",
      count: 18,
      icon: Zap,
      color: "#fbbf24",
      bg: "#fbbf241a",
    },
    {
      title: "الصيانة",
      count: 32,
      icon: Wrench,
      color: "#10b981",
      bg: "#10b9811a",
    },
    {
      title: "الدهانات",
      count: 15,
      icon: Paintbrush,
      color: "#a78bfa",
      bg: "#a78bfa1a",
    },
    {
      title: "التكنولوجيا",
      count: 21,
      icon: Monitor,
      color: "#60a5fa",
      bg: "#60a5fa1a",
    },
    {
      title: "النقل",
      count: 12,
      icon: Truck,
      color: "#fb923c",
      bg: "#fb923c1a",
    },
    {
      title: "النجارة",
      count: 16,
      icon: Hammer,
      color: "#f472b6",
      bg: "#f472b61a",
    },
  ];
  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesSearch =
        service.title.includes(search) ||
        service.description.includes(search) ||
        service.category.includes(search);

      const matchesCategory =
        selectedCategory === "الكل" || service.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const [selectedCategory, setSelectedCategory] = useState("الكل");

  return (
    <section id="services" className="bg-[#f1f5f9] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-3 inline-block text-xs font-bold text-[#059669]">
              اختيارات مميزة
            </span>
            <h2 className="text-3xl font-black text-slate-900 sm:text-4xl">
              خدمات <span className="text-[#10b981]">تستحق تجربتها</span>
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              اكتشف مجموعة من الخدمات المتاحة على منصتنا.
            </p>
          </div>
          <button
            onClick={() => setSelectedCategory("الكل")}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-[#10b981] hover:text-[#059669]"
          >
            عرض الكل
          </button>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {["الكل", ...categories.map((category) => category.title)].map(
            (category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                  selectedCategory === category
                    ? "bg-[#10b981] text-[#071b15] shadow-lg shadow-emerald-500/20"
                    : "border border-slate-200 bg-white text-slate-500 hover:border-[#10b981] hover:text-[#059669]"
                }`}
              >
                {category}
              </button>
            ),
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-300/40"
            >
              <div className="relative flex h-48 items-center justify-center overflow-hidden bg-slate-50">
                <div
                  className="absolute h-40 w-40 rounded-full blur-3xl opacity-30 transition group-hover:scale-150"
                  style={{ backgroundColor: service.color }}
                />
                <div
                  className="relative flex h-24 w-24 items-center justify-center rounded-[28px] transition duration-500 group-hover:rotate-6 group-hover:scale-110"
                  style={{
                    backgroundColor: service.bg,
                    color: service.color,
                  }}
                >
                  <service.icon size={45} strokeWidth={1.5} />
                </div>
                <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-slate-600 shadow-sm">
                  {service.category}
                </span>
                <button
                  aria-label="إضافة للمفضلة"
                  className="absolute left-4 top-4 rounded-full bg-white p-2 text-slate-400 shadow-sm transition hover:text-rose-500"
                >
                  <Star size={17} />
                </button>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#059669]">
                    {service.provider}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                    <Star size={14} fill="currentColor" /> {service.rating}
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-extrabold text-slate-900 transition group-hover:text-[#059669]">
                  {service.title}
                </h3>

                <p className="mb-6 min-h-12 text-xs leading-6 text-slate-500">
                  {service.description}
                </p>

                <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                  <div>
                    <span className="mb-1 block text-[10px] text-slate-400">
                      السعر
                    </span>
                    <span className="text-sm font-black text-slate-900">
                      {service.price}
                    </span>
                  </div>
                  <a
                    href="/services"
                    className="flex items-center gap-2 rounded-xl bg-[#ecfdf5] px-4 py-3 text-xs font-bold text-[#047857] transition hover:bg-[#10b981] hover:text-white"
                  >
                    التفاصيل <ArrowLeft size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Search size={35} className="mx-auto mb-4 text-slate-300" />
            <h3 className="font-bold text-slate-700">
              مفيش خدمات مطابقة لبحثك
            </h3>
            <p className="mt-2 text-xs text-slate-400">
              جرب كلمة بحث أو تصنيف مختلف.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("الكل");
              }}
              className="mt-5 rounded-xl bg-[#10b981] px-5 py-3 text-xs font-bold text-[#071b15]"
            >
              إعادة تعيين البحث
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Services;
