import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, LogIn, Loader } from "lucide-react";
import { Link } from "react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import type {
  FormErrorMessages,
  LoginFormInputs,
} from "../../Types/authFormInputs";
import { loginSchema } from "../../Schema/authSchema/LoginFormVaildation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoginHook } from "../../Hooks/auth/useLogin";
function LoginPage() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({ resolver: zodResolver(loginSchema) });
  const errorsMessage: FormErrorMessages<LoginFormInputs> = {
    email: errors.email?.message,
    password: errors.password?.message,
  };
  const { mutate: Login, isPending } = useLoginHook();
  const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
    Login(data);
  };
  return (
    <div className="min-h-screen bg-(--bg-canvas) text-(--text-primary) flex items-center justify-center p-4">
      <section className="w-full max-w-md bg-(--card-surface) border border-(--border-color) rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-30 h-30 flex items-center justify-center rounded-full bg-(--bg-canvas) mb-3">
            <img
              src="/platformLogo.png"
              alt="إنجزني"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-xl font-extrabold text-(--text-primary)">
            تسجيل الدخول
          </h1>
          <p className="text-xs text-(--text-muted) mt-1">
            مرحباً بعودتك في منصة إنجزني للصيانة المنزلية
          </p>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-12 gap-4"
        >
          <div className="col-span-12 flex flex-col gap-1.5 text-sm text-start">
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
                className={`w-full outline-0 bg-(--bg-canvas) border border-(--border-color) focus:border-(--BrandEmerald-Color) ${errorsMessage.email && "border-(--error-color)"} rounded-2xl py-2.5 pr-10 pl-3 text-sm text-(--text-primary) transition-colors`}
              />
            </div>
            {errorsMessage.email && (
              <span className="text-(--error-color) text-xs">
                {errorsMessage.email}
              </span>
            )}
          </div>
          <div className="col-span-12 flex flex-col gap-1.5 text-sm text-start">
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
                {...register("password")}
                required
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
              <span className="text-(--error-color) text-xs">
                {errorsMessage.password}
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
                  <LogIn className="w-4 h-4" />
                  <span>دخول</span>
                </>
              )}
            </button>
          </div>
        </form>
        <p className="text-center text-xs text-(--text-muted) mt-6 pt-4 border-t border-(--border-color)">
          ليس لديك حساب؟
          <Link
            to="/register"
            className="text-(--BrandEmerald-Color) font-bold hover:underline mr-2"
          >
            إنشاء حساب جديد
          </Link>
        </p>
      </section>
    </div>
  );
}

export default LoginPage;
