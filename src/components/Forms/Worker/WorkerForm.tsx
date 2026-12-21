import {
  Wrench,
  MapPin,
  ArrowLeft,
  ShieldCheck,
  UserPlus,
  Loader,
} from "lucide-react";
import type {
  WorkerFormType,
  WorkerRegisterPayload,
} from "../../../Types/Worker";
import { Link, useSearchParams } from "react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { WorkerSchema } from "../../../Schema/authSchema/WorkerForm";
import { FormInput } from "../../../utils/Arrays/Worker/WorlerForm";
import { useSginupWorker } from "../../../Hooks/useSginUpWorker/useSginUpWorker";
function WorkerForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(WorkerSchema) });

  const { mutate: sginup, isPending } = useSginupWorker();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token")?.trim() ?? "";

  const onSubmit: SubmitHandler<WorkerFormType> = (data) => {
    const payload: WorkerRegisterPayload = {
      ...data,
      status: "approved",
      role: "worker",
      is_available: true,
      bio: "",
      active: false,
      token,
    };
    sginup(payload);
  };
  return (
    <section className="order-1 lg:order-2">
      <div className="overflow-hidden rounded-[28px] border border-(--border-color) bg-(--card-surface) shadow-2xl shadow-black/10">
        <div className="flex flex-col items-center border-b border-(--border-color) bg-(--BrandEmerald-Color)/5 px-6 py-8 sm:px-9">
          <div className="mb-5 h-14 w-14 flex items-center justify-center rounded-2xl bg-(--BrandEmerald-Color)/10 text-(--BrandEmerald-Color)">
            <UserPlus size={29} />
          </div>
          <h2 className="text-2xl font-black">انضم كمقدم خدمة</h2>
          <p className="mt-3 text-sm leading-7 text-(--text-muted)">
            املأ البيانات التالية لإنشاء حسابك والبدء في تقديم خدماتك.
          </p>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 p-6 sm:p-9 text-start"
        >
          {FormInput.map((input, index) => (
            <div key={index} className="flex flex-col gap-2">
              <label htmlFor={input.htmlFor} className="text-sm font-bold">
                {input.lable}
              </label>
              <div className="relative">
                <input.icon
                  size={19}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-whie"
                />
                <input
                  id={input.htmlFor}
                  {...register(input.inputNmae)}
                  type={input.inputType}
                  required
                  placeholder={input.placeholder}
                  className="w-full rounded-xl border border-(--border-color) bg-(--bg-canvas) py-3.5 pe-12 px-12 text-sm text-(--text-primary) outline-none transition placeholder:text-(--text-muted) focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/10"
                />
              </div>
              {errors[input.inputNmae]?.message && (
                <p className="text-xs text-(--error-color)">
                  {errors[input.inputNmae]?.message}
                </p>
              )}
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <label htmlFor="provider-specialty" className="text-sm font-bold">
              التخصص
            </label>
            <div className="relative">
              <Wrench
                size={19}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-(--text-muted)"
              />
              <select
                id="provider-specialty"
                {...register("specialty")}
                name="specialty"
                defaultValue=""
                className="w-full appearance-none rounded-xl border border-(--border-color) bg-(--bg-canvas) py-3.5 pe-12 ps-10 text-sm text-(--text-primary) outline-none transition focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/10"
              >
                <option value="" disabled>
                  اختر تخصصك
                </option>
                <option value="صيانة الأجهزة المنزلية">
                  صيانة الأجهزة المنزلية
                </option>
                <option value="السباكة">السباكة</option>
                <option value="الكهرباء">الكهرباء</option>
                <option value="النجارة">النجارة</option>
                <option value="الدهانات">الدهانات</option>
                <option value="النظافة">النظافة</option>
                <option value="تخصص آخر">تخصص آخر</option>
              </select>

              <ArrowLeft
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-(--text-muted)"
              />
            </div>
            {errors.specialty?.message && (
              <p className="text-xs text-(--error-color)">
                {errors.specialty?.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="provider-city" className="text-sm font-bold">
              المدينة
            </label>
            <div className="relative">
              <MapPin
                size={19}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-(--text-muted)"
              />
              <select
                id="provider-city"
                {...register("city")}
                name="city"
                defaultValue=""
                className="w-full appearance-none rounded-xl border border-(--border-color) bg-(--bg-canvas) py-3.5 pe-12 ps-10 text-sm text-(--text-primary) outline-none transition focus:border-(--BrandEmerald-Color) focus:ring-2 focus:ring-(--BrandEmerald-Color)/10"
              >
                <option value="" disabled>
                  اختر مدينتك
                </option>
                <option value="cairo">القاهرة</option>
                <option value="giza">الجيزة</option>
                <option value="alexandria">الإسكندرية</option>
                <option value="monufia">المنوفية</option>
                <option value="qalyubia">القليوبية</option>
                <option value="sharqia">الشرقية</option>
                <option value="dakahlia">الدقهلية</option>
                <option value="other">مدينة أخرى</option>
              </select>

              <ArrowLeft
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-(--text-muted)"
              />
            </div>
            {errors.city?.message && (
              <p className="text-xs text-(--error-color)">
                {errors.city?.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="group mt-3 flex w-full items-center justify-center gap-3 rounded-xl bg-(--BrandEmerald-Color) px-5 py-4 text-sm font-bold text-white shadow-(--shadow) transition-all duration-300 hover:-translate-y-1 hover:bg-(--Brand-Emerald-Dark) active:scale-[0.98] cursor-pointer"
          >
            {isPending ? (
              <Loader size={20} className="animate-spin" />
            ) : (
              <>
                إنشاء حساب مقدم خدمة
                <ArrowLeft
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </>
            )}
          </button>
          <p className="pt-2 text-center text-sm text-(--text-muted) hover:underline">
            لديك حساب بالفعل؟
            <Link
              to="/login"
              className="mr-1 cursor-pointer font-bold text-(--BrandEmerald-Color) transition hover:text-(--Brand-Emerald-Dark)"
            >
              تسجيل الدخول
            </Link>
          </p>
        </form>
      </div>
      <div className="mt-5 flex items-center justify-center gap-2 text-xs text-(--text-muted)">
        <ShieldCheck size={16} className="text-(--BrandEmerald-Color)" />
        بياناتك الشخصية محمية ويتم التعامل معها بسرية.
      </div>
    </section>
  );
}

export default WorkerForm;
