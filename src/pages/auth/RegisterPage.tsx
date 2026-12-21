import { useState } from "react";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  MapPin,
  UserPlus,
  Loader,
} from "lucide-react";
import { Link } from "react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import type {
  FormErrorMessages,
  registerInputs,
} from "../../Types/authFormInputs";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema } from "../../Schema/authSchema/RegisterFormValidation";
import { useRegisterHook } from "../../Hooks/auth/UseRegisterHook";
function RegisterPage() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<registerInputs>({ resolver: zodResolver(RegisterSchema) });
  const errorsMessage: FormErrorMessages<registerInputs> = {
    fullName: errors.fullName?.message,
    email: errors.email?.message,
    password: errors.password?.message,
    address: errors.address?.message,
  };
  const { mutate: registerUser, isPending } = useRegisterHook();
  const onSubmit: SubmitHandler<registerInputs> = (data) => {
    registerUser(data, {
      onSuccess: () => reset(),
    });
  };
  return (
    <div className="min-h-screen bg-(--bg-canvas) text-(--text-primary) flex items-center justify-center p-4">
      <section className="w-full max-w-lg bg-(--card-surface) border border-(--border-color) rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-30 h-30 flex items-center justify-center rounded-full bg-(--bg-canvas) mb-3">
            <img
              src="/platformLogo.png"
              alt="إنجزني"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-xl font-extrabold text-(--text-primary)">
            إنشاء حساب جديد
          </h1>
          <p className="text-xs text-(--text-muted) mt-1">
            انضم إلى منصة إنجزني واطلب خدمات الصيانة في دقائق
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-12 gap-4"
        >
          <div className="col-span-12 flex flex-col gap-1.5 text-sm">
            <label
              htmlFor="fullName"
              className="text-(--text-muted) text-start text-xs font-semibold"
            >
              الاسم كامل
            </label>
            <div className="relative flex items-center">
              <User className="w-4 h-4 text-(--text-muted) absolute right-3.5 pointer-events-none" />
              <input
                id="fullName"
                type="text"
                {...register("fullName")}
                required
                placeholder="مصطفى السيد"
                className={`w-full outline-0 bg-(--bg-canvas) border border-(--border-color) focus:border-(--BrandEmerald-Color) ${errorsMessage.fullName && "border-(--error-color)"} rounded-2xl py-2.5 pr-10 pl-3 text-sm text-(--text-primary) transition-colors`}
              />
            </div>
            {errorsMessage.fullName && (
              <span className="text-(--error-color) text-start text-xs">
                {errorsMessage.fullName}
              </span>
            )}
          </div>
          <div className="col-span-12 flex flex-col gap-1.5 text-sm">
            <label
              htmlFor="email"
              className="text-(--text-muted) text-start text-xs font-semibold"
            >
              البريد الإلكتروني
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-(--text-muted) absolute right-3.5 pointer-events-none" />
              <input
                id="email"
                type="email"
                {...register("email")}
                required
                placeholder="mostafa@example.com"
                className={`w-full outline-0 bg-(--bg-canvas) border border-(--border-color) focus:border-(--BrandEmerald-Color)  ${errorsMessage.email && "border-(--error-color)"} rounded-2xl py-2.5 pr-10 pl-3 text-sm text-(--text-primary) transition-colors`}
              />
            </div>
            {errorsMessage.email && (
              <span className="text-(--error-color) text-start text-xs">
                {errorsMessage.email}
              </span>
            )}
          </div>
          <div className="col-span-12 flex flex-col gap-1.5 text-sm">
            <label
              htmlFor="password"
              className="text-(--text-muted) text-start text-xs font-semibold"
            >
              كلمة المرور
            </label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-(--text-muted) absolute right-3.5 pointer-events-none" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                {...register("password")}
                placeholder="••••••••"
                className={`w-full outline-0 bg-(--bg-canvas) border border-(--border-color) focus:border-(--BrandEmerald-Color) ${errorsMessage.password && "border-(--error-color)"} rounded-2xl py-2.5 pr-10 pl-10 text-sm text-(--text-primary) transition-colors`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3.5 text-(--text-muted) hover:text-(--text-primary) cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {errorsMessage.password && (
              <span className="text-(--error-color) text-xs text-start">
                {errorsMessage.password}
              </span>
            )}
          </div>
          <div className="col-span-12 flex flex-col gap-1.5 text-sm">
            <label
              htmlFor="address"
              className="text-(--text-muted) text-start text-xs font-semibold"
            >
              العنوان
            </label>
            <div className="relative flex items-center">
              <MapPin className="w-4 h-4 text-(--text-muted) absolute right-3.5 pointer-events-none" />
              <input
                id="address"
                type="text"
                required
                {...register("address")}
                placeholder="المنوفية - الباجور - بجوار فيلا السرايا"
                className={`w-full outline-0 bg-(--bg-canvas) border border-(--border-color) focus:border-(--BrandEmerald-Color) ${errorsMessage.address && "border-(--error-color)"} rounded-2xl py-2.5 pr-10 pl-3 text-sm text-(--text-primary) transition-colors`}
              />
            </div>
            {errorsMessage.address && (
              <span className="text-(--error-color) text-start text-xs">
                {errorsMessage.address}
              </span>
            )}
          </div>
          <div className="col-span-12 mt-2">
            <button
              type="submit"
              style={{ boxShadow: "var(--shadow)" }}
              className="w-full bg-(--BrandEmerald-Color) hover:bg-(--Brand-Emerald-Dark) text-(--text-primary) font-extrabold py-2.5 rounded-2xl text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {isPending ? (
                <Loader size={20} className="animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>إنشاء الحساب</span>
                </>
              )}
            </button>
          </div>
        </form>
        <p className="text-center text-xs text-(--text-muted) mt-6 pt-4 border-t border-(--border-color)">
          لديك حساب بالفعل؟{" "}
          <Link
            to="/login"
            className="text-(--BrandEmerald-Color) font-bold hover:underline mr-2"
          >
            تسجيل الدخول
          </Link>
        </p>
      </section>
    </div>
  );
}

export default RegisterPage;
