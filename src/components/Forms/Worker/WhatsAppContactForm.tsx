import { useForm } from "react-hook-form";
import type { wahtappForm } from "../../../Types/Worker";
import { zodResolver } from "@hookform/resolvers/zod";
import { ApplicationForm } from "../../../Schema/WhatsAppAplicaation/FormSchema";
import { Loader, MessageCircle } from "lucide-react";
import { useWhatsAppForm } from "../../../Hooks/useWhatsAppForm/useForm";

function WhatsAppContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<wahtappForm>({ resolver: zodResolver(ApplicationForm) });

  const { mutate: sendApplication, isPending } = useWhatsAppForm();
  const onSubmit = (formData: wahtappForm) => {
    sendApplication(formData);
    if (!isPending) reset();
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 p-6 text-start sm:p-9"
    >
      <div className="flex flex-col gap-2">
        <label
          htmlFor="wa-fullName"
          className="text-sm font-bold text-(--text-primary)"
        >
          الاسم الكامل
        </label>
        <input
          id="wa-fullName"
          type="text"
          required
          {...register("fullName")}
          placeholder="مصطفى السيد"
          className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-3.5 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted)/70 focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/15"
        />
        {errors.fullName?.message && (
          <p className="text-xs text-(--error-color)">
            {errors.fullName?.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="wa-age"
          className="text-sm font-bold text-(--text-primary)"
        >
          السن
        </label>
        <input
          id="wa-age"
          type="text"
          required
          {...register("age")}
          placeholder="20"
          className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-3.5 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted)/70 focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/15"
        />
        {errors.age?.message && (
          <p className="text-xs text-(--error-color)">{errors.age?.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="wa-phone"
          className="text-sm font-bold text-(--text-primary)"
        >
          رقم التلفون
        </label>
        <input
          id="wa-phone"
          type="text"
          required
          {...register("phone")}
          placeholder="*********01"
          className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-3.5 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted)/70 focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/15"
        />
        {errors.phone?.message && (
          <p className="text-xs text-(--error-color)">
            {errors.phone?.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="wa-email"
          className="text-sm font-bold text-(--text-primary)"
        >
          بريد إلكتروني{" "}
        </label>
        <input
          id="wa-email"
          type="text"
          required
          {...register("email")}
          placeholder="Mostate@gmailcom"
          className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-3.5 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted)/70 focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/15"
        />
        {errors.phone?.message && (
          <p className="text-xs text-(--error-color)">
            {errors.email?.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="wa-specispecialtyalty"
          className="text-sm font-bold text-(--text-primary)"
        >
          التخصص
        </label>
        <input
          id="wa-specialty"
          type="text"
          required
          {...register("specialty")}
          placeholder=" كهرباء، سباكة، دهانات، صيانة ....."
          className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-3.5 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted)/70 focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/15"
        />
        {errors.specialty?.message && (
          <p className="text-xs text-(--error-color)">
            {errors.specialty?.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="wa-city"
          className="text-sm font-bold text-(--text-primary)"
        >
          المدينة / المحافظة
        </label>
        <input
          id="wa-city"
          type="text"
          required
          {...register("city")}
          placeholder="المنوفية، القاهرة، الجيزة ......"
          className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) px-4 py-3.5 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted)/70 focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/15"
        />
        {errors.city?.message && (
          <p className="text-xs text-(--error-color)">{errors.city?.message}</p>
        )}
      </div>
      <button
        type="submit"
        style={{ boxShadow: "var(--shadow)" }}
        className="mt-2 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-linear-to-l from-(--BrandEmerald-Color) to-(--Brand-Emerald-Dark) px-6 py-4 text-sm font-extrabold text-(--text-primary) transition hover:brightness-110 active:scale-[0.99]"
      >
        {isPending ? (
          <Loader size={20} className="animate-spin" />
        ) : (
          <>
            <MessageCircle size={20} color="var(--text-primary)" />
            <span>تواصل معنا عبر واتساب للتقديم</span>
          </>
        )}
      </button>
    </form>
  );
}

export default WhatsAppContactForm;
