import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader, X } from "lucide-react";
import { AddServiceSchema } from "../../../../Schema/admin/AddNewServiceSchema";
import type { AddServiceFormType } from "../../../../Types/admin/AddServiceFormType";
import { useContext } from "react";
import { useOnSubmitService } from "../../../../Hooks/admin/useAddService/useAddNewService";
import { specialty } from "../../../../utils/Arrays/admin/PlateForm";
import FormsContext from "../../../../context/ToggleForm";

export default function AddServiceModal() {
  const closeForm = useContext(FormsContext)?.closeForm;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddServiceFormType>({
    resolver: zodResolver(AddServiceSchema),
  });
  const { mutate: NewService, isPending } = useOnSubmitService();
  const onSubmit: SubmitHandler<AddServiceFormType> = (
    serviceData: AddServiceFormType,
  ) => {
    NewService(serviceData);
    if (!isPending) reset();
  };

  return (
    <div
      onClick={closeForm}
      className="fixed inset-0 z-50 flex items-center justify-center bg-(--bg-canvas)/75 p-4 backdrop-blur-md transition-opacity"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-(--border-color) bg-(--card-surface)/85 p-6 text-(--text-primary) shadow-2xl backdrop-blur-xl sm:p-7"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight text-(--text-primary) sm:text-xl">
            إضافة خدمة جديدة للكتالوج
          </h2>
          <button
            type="button"
            onClick={closeForm}
            aria-label="إغلاق"
            className="rounded-lg p-1.5 text-(--text-muted) transition hover:bg-(--Primary-color) hover:text-(--text-primary)"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 text-start"
        >
          <div>
            <label className="mb-1.5 block text-xs font-medium text-(--text-muted)">
              عنوان الخدمة
            </label>
            <input
              type="text"
              placeholder="مثال: صيانة غسالات ومجففات"
              {...register("title")}
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas)/80 px-4 py-3 text-sm text-(--text-primary) placeholder-(--text-muted) outline-none transition focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/20"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-(--error-color)">
                {errors.title.message}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-(--text-muted)">
              التخصص
            </label>
            <select
              defaultValue=""
              {...register("category")}
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas)/80 px-4 py-3 text-sm text-(--text-primary) outline-none transition focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/20"
            >
              <option
                value=""
                disabled
                className="bg-(--card-surface) text-(--text-muted)"
              >
                اختر التخصص...
              </option>
              {specialty.map((item, index) => (
                <option
                  key={index}
                  value={item}
                  className="bg-(--card-surface) text-(--text-primary)"
                >
                  {item}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs text-(--error-color)">
                {errors.category.message}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-(--text-muted)">
              السعر الأساسي المعتمد (ج.م)
            </label>
            <input
              type="text"
              placeholder="مثال: 350"
              {...register("price")}
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas)/80 px-4 py-3 text-sm text-(--text-primary) placeholder-(--text-muted) outline-none transition focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/20"
            />
            {errors.price && (
              <p className="mt-1 text-xs text-(--error-color)">
                {errors.price.message}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-(--text-muted)">
              وصف مختصر للخدمة
            </label>
            <input
              type="text"
              placeholder="مثال: فحص شامل وإصلاح الأعطال بقطع غيار معتمدة"
              {...register("short_description")}
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas)/80 px-4 py-3 text-sm text-(--text-primary) placeholder-(--text-muted) outline-none transition focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/20"
            />
            {errors.short_description && (
              <p className="mt-1 text-xs text-(--error-color)">
                {errors.short_description.message}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-(--text-muted)">
              تفاصيل الخدمة (عن الخدمة)
            </label>
            <textarea
              rows={3}
              placeholder="مثال: يشمل الكشف الفني، تنظيف الأجزاء الداخلية، وتقديم ضمان على الإصلاح..."
              {...register("about_service")}
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas)/80 px-4 py-3 text-sm text-(--text-primary) placeholder-(--text-muted) outline-none transition focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/20"
            />
            {errors.about_service && (
              <p className="mt-1 text-xs text-(--error-color)">
                {errors.about_service.message}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3 pt-3">
            <button
              type="submit"
              disabled={isPending}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-(--BrandEmerald-Color) px-5 py-3 text-sm font-bold text-(--Primary-color) transition hover:bg-(--Brand-Emerald-Dark) hover:text-(--text-primary) disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {isPending ? (
                <Loader size={20} className="animate-spin" />
              ) : (
                "حفظ الخدمة في الكتالوج"
              )}
            </button>

            <button
              type="button"
              onClick={closeForm}
              className="rounded-xl border border-(--border-color) bg-(--Primary-color)/60 px-5 py-3 text-sm font-medium text-(--text-muted) transition hover:bg-(--Primary-color) hover:text-(--text-primary)"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
