import { ShieldCheck } from "lucide-react";
import WorkerStatistics from "./WorkerStatistics";
import ApplicationCard from "./ApplicationCard";
import FilterInput from "./FilterBtn";
import SreachInput from "./SearchInput";
function AdminApplicants() {

  return (
    <section className="min-h-screen p-4 sm:p-6 lg:p-8 space-y-6 text-(--text-primary) bg-(--bg-canvas)">
      <div className="flex flex-col md:text-start md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center text-start gap-2 text-xs font-semibold px-3 py-1 rounded-full border border-(--border-color) bg-(--card-surface) text-(--BrandEmerald-Color)">
            <ShieldCheck size={14} />
            <span>لوحة الإدارة • مراجعة المتقدمين</span>
          </div>
          <h1 className="text-md sm:text-3xl font-bold tracking-tight text-(--text-primary)">
            طلبات التقديم وتفعيل الحسابات
          </h1>
          <p className="text-xs text-(--text-muted)">
            استعرض المتقدمين الجدد الذين أتموا نموذج التقديم وفعّل حساباتهم
            وبريدهم الإلكتروني.
          </p>
        </div>
      </div>
      <WorkerStatistics />
      <div className="rounded-2xl p-4 border border-(--border-color) bg-(--card-surface) grid grid-cols-12 items-center gap-4">
        <SreachInput />
        <FilterInput />
      </div>
      <ApplicationCard />
    </section>
  );
}

export default AdminApplicants;
