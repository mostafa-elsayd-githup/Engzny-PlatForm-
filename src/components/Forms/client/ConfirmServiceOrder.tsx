import { useForm, useWatch } from "react-hook-form";
import { LoaderCircle, X } from "lucide-react";
import { useContext } from "react";
import FormsContext from "../../../context/ToggleForm";
import { FormatPrice } from "../../../utils/FormatPrice";
import type { OrderFormValues } from "../../../Types/cliient/orderFormInterFace";
import { zodResolver } from "@hookform/resolvers/zod";
import { createOrderSchema } from "../../../Schema/client/OrderForm";
import { getLiveOrderHints } from "../../../utils/client/orderValidation";
import { useSubmitOrder } from "../../../Hooks/client/useSubmitOrder/useSubmitOrder";

function ConfirmServiceOrderModal() {
  const closeForm = useContext(FormsContext)?.closeForm;
  const itemId = useContext(FormsContext)?.editingItemId || undefined;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<OrderFormValues>({ resolver: zodResolver(createOrderSchema) });
  const watchedValues = useWatch({ control });
  const liveHints = getLiveOrderHints(watchedValues);
  const addressMessage = errors.address?.message ?? liveHints.address;
  const phoneMessage = errors.phone?.message ?? liveHints.phone;
  const visitSlotMessage = errors.visitSlot?.message ?? liveHints.visitSlot;
  const notesMessage = errors.notes?.message ?? liveHints.notes;

  const { mutate: orderAsyncm, isPending, isSuccess } = useSubmitOrder();
  const onSubmit = async (values: OrderFormValues) => {
    const order = { ...values, itemId };
    await orderAsyncm(order);
  };
  if (isSuccess) closeForm?.();
  return (
    <div className="fixed inset-1 z-50 flex items-center justify-center bg-black/60 backdrop-blur-2xl p-4">
      <div className="w-full text-start max-w-xl rounded-2xl border border-(--border-color) bg-(--card-surface) p-6 text-(--text-primary)">
        <div className="mb-5 flex items-start justify-between border-b border-(--border-color) pb-4">
          <div>
            <h2 className="text-lg font-bold">تأكيد طلب خدمة صيانة</h2>
            <p className="mt-1 text-sm text-(--BrandEmerald-Color)"></p>
          </div>
          <button
            type="button"
            aria-label="إغلاق"
            onClick={closeForm}
            className="rounded-lg p-1.5 text-(--text-muted) transition-colors hover:bg-(--bg-canvas) hover:text-(--text-primary)"
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-(--text-muted)">
              العنوان التفصيلي
            </label>
            <input
              type="text"
              required
              placeholder="شبين الكوم، شارع 9، عماره 14"
              {...register("address")}
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-2.5 text-sm text-(--text-primary) outline-none focus:border-(--BrandEmerald-Color)"
            />
            {addressMessage && (
              <span className="text-(--error-color) text-xs">
                {addressMessage}
              </span>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-(--text-muted)">
              رقم التواصل
            </label>
            <input
              type="tel"
              required
              placeholder="01********"
              {...register("phone")}
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-2.5 text-sm text-(--text-primary) outline-none focus:border-(--BrandEmerald-Color)"
            />
            {phoneMessage && (
              <span className="text-(--error-color) text-xs">
                {phoneMessage}
              </span>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-(--text-muted)">
              موعد الزيارة
            </label>
            <input
              type="text"
              placeholder="اليوم / الساعه : (الاربعاء / الساعه 4 عصرا)"
              {...register("visitSlot")}
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-2.5 text-sm text-(--text-primary) outline-none focus:border-(--BrandEmerald-Color)"
            ></input>
            {visitSlotMessage && (
              <span className="text-(--error-color) text-xs">
                {visitSlotMessage}
              </span>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-(--text-muted)">
              وصف المشكلة أو العطل
            </label>
            <textarea
              rows={4}
              required
              placeholder="اشرح باختصار المشكلة التي تواجهك ليجهز الفني الأدوات المناسبة..."
              {...register("notes")}
              className="w-full resize-none rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-2.5 text-sm text-(--text-primary) outline-none focus:border-(--BrandEmerald-Color)"
            />
            {notesMessage && (
              <span className="text-(--error-color) text-xs">
                {notesMessage}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-3 text-sm">
            <span className="text-(--text-muted)">
              التكلفة الأساسية المعتمدة:
            </span>
            <span className="text-lg font-bold text-(--BrandEmerald-Color)">
              {FormatPrice(Number(200))}
            </span>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              disabled={isPending}
              onClick={closeForm}
              className="rounded-xl bg-(--bg-canvas) px-5 py-2.5 text-sm text-(--text-primary) transition-colors hover:opacity-85"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-(--BrandEmerald-Color) px-5 py-2.5 text-sm md:text- font-semibold text-(--text-primary) transition-colors hover:bg-(--Brand-Emerald-Dark) cursor-pointer"
            >
              {isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <LoaderCircle size={22} className="animate-spin" />
                  جارى حجز الخدمه
                </span>
              ) : (
                "تأكيد وإرسال الطلب"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ConfirmServiceOrderModal;
