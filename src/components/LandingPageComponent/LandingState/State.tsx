import { Search, Users, Wrench, Zap } from "lucide-react";

function State() {
  return (
    <section className="relative z-10 mx-auto -mt-1 max-w-5xl px-5">
      <div className="grid grid-cols-2 gap-4 rounded-3xl border border-(--border-color)/10 bg-white p-6 shadow-xl shadow-slate-200/50 md:grid-cols-4 md:p-8">
        {[
          { value: "متنوعة", label: "الخدمات المتاحة", icon: Wrench },
          { value: "سهل", label: "الوصول للخدمات", icon: Search },
          { value: "سريع", label: "التواصل والطلب", icon: Zap },
          { value: "مفتوح", label: "لجميع مقدمي الخدمات", icon: Users },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center gap-2 border-l border-(--border-color)/7 last:border-0"
          >
            <item.icon className="text-(--BrandEmerald-Color)" size={23} />
            <h3 className="text-2xl font-black text-black">{item.value}</h3>
            <p className="text-center text-xs text-(--text-muted)">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default State;
