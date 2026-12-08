import { CheckCircle2, Sparkles } from "lucide-react";
import {
  QUICK_NOTES,
  REGISTER_STEPS,
} from "../../utils/Arrays/Worker/WorlerForm";

export default function WorkerInviteSidebar() {

  return (
    <aside className="space-y-6 text-start" aria-label="معلومات إتمام التسجيل">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-(--border-color) bg-(--Brand-Emerald-Dark)/10 px-3.5 py-1.5 text-xs font-semibold text-(--BrandEmerald-Color)">
        <Sparkles size={15} />
        <span>دعوة انضمام معتمدة — إتمام الحساب</span>
      </div>
      <div className="space-y-3">
        <h1 className="text-3xl font-black leading-[1.45] text-(--text-primary) sm:text-4xl">
          أهلاً بك في فريق{" "}
          <span className="block text-(--BrandEmerald-Color)">
            انجزني لمقدمي الخدمات!
          </span>
        </h1>
        <p className="max-w-xl text-sm leading-7 text-(--text-muted) sm:text-base">
          تمت مراجعة طلبك واعتمادك بنجاح. أكمل بيانات حسابك الآن عبر نموذج
          التسجيل لتفعيل ملفك الشخصي والبدء في استقبال فرص العمل.
        </p>
      </div>
      <div className="space-y-3.5">
        {REGISTER_STEPS.map((step) => {
          return (
            <div
              key={step.title}
              className="flex items-start gap-4 rounded-2xl border border-(--border-color) bg-(--bg-canvas) p-4 transition hover:border-(--BrandEmerald-Color)/50"
            >
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--text-primary)/5"
                style={{ color: step.iconColor }}
              >
                <step.icon size={20} />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-bold text-(--text-primary) sm:text-base">
                  {step.title}
                </h2>
                <p className="text-xs leading-6 text-(--text-muted) sm:text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="rounded-2xl border border-(--border-color) bg-(--bg-canvas) p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-(--text-primary)">
            تنبيهات مهمة قبل الإرسال
          </h3>
          <span className="rounded-full bg-(--BrandEmerald-Color)/15 px-2.5 py-0.5 text-xs font-semibold text-(--BrandEmerald-Color)">
            دعوة خاصة
          </span>
        </div>

        <ul className="space-y-2.5">
          {QUICK_NOTES.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2.5 text-xs leading-6 text-(--text-muted) sm:text-sm"
            >
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-(--BrandEmerald-Color)"
              />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
