import { Link, NavLink } from "react-router";
import { LoaderCircle, LogOut, Settings2 } from "lucide-react";
import { useProfileUser } from "../../../Hooks/client/useProfileForm/useGetProfileUser";
import type { DesktopSidebarProps } from "../../../Types/SidBar";
import { ProfileSideBarSkeleton } from "./ProfileSkeletton";

function DesktopSidebar({
  items,
  rootPath,
  roleLabel,
  onLogout,
}: DesktopSidebarProps) {
  const { data, isPending } = useProfileUser();
  const initial = data?.fullName?.trim().charAt(0) || "؟";
  return (
    <aside className="hidden border-e border-(--border-color) bg-(--card-surface) md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col">
      <div className="relative flex flex-col items-center gap-2 overflow-hidden border-b border-(--border-color) px-4 pt-6 pb-4">
        <div className="pointer-events-none absolute -top-12 left-1/2 h-28 w-48 -translate-x-1/2 rounded-full bg-(--BrandEmerald-Color)/15 blur-3xl" />
        <img
          src="/platformLogo.png"
          alt="إنجزني"
          className="relative h-20 w-full object-contain"
        />
        <span className="relative text-[11px] text-(--text-muted)">
          خدمات الصيانة المنزلية
        </span>
      </div>
      <nav
        aria-label="القائمة الرئيسية"
        className="flex-1 overflow-y-auto px-3 py-5"
      >
        <p className="mb-3 px-3 text-[11px] font-bold text-(--text-muted)">
          القائمة الرئيسية
        </p>
        <ul className="flex flex-col gap-1.5 text-start">
          {items.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                end={item.path === rootPath}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 rounded-xl p-2 text-sm transition-colors duration-200 ${
                    isActive
                      ? "bg-(--BrandEmerald-Color)/10 font-semibold text-(--BrandEmerald-Color)"
                      : "text-(--text-muted) hover:bg-(--bg-canvas) hover:text-(--text-primary)"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute inset-y-3 inset-s-0 w-1 rounded-e-full bg-(--BrandEmerald-Color)" />
                    )}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                        isActive
                          ? "bg-(--BrandEmerald-Color) text-black"
                          : "bg-(--bg-canvas) group-hover:text-(--BrandEmerald-Color)"
                      }`}
                    >
                      <item.icon size={18} />
                    </span>
                    <span className="truncate">{item.namePage}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-3">
        <div className="relative rounded-2xl border border-(--border-color) bg-(--bg-canvas) p-3">
          {isPending ? (
            <ProfileSideBarSkeleton />
          ) : (
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--BrandEmerald-Color)/15 font-bold text-(--BrandEmerald-Color)">
                {initial}
                <span className="absolute inset-e-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-(--bg-canvas) bg-(--BrandEmerald-Color)" />
              </span>
              <div className="min-w-0 flex-1 flex flex-col items-start gap-2">
                <h2 className="w-full truncate text-sm font-semibold text-(--text-primary)">
                  {data?.fullName || "المستخدم غير محدد"}
                </h2>
                <p className="rounded-2xl bg-(--card-surface) px-3 text-[11px] text-(--text-muted)">
                  {roleLabel}
                </p>
              </div>
              <Link
                to="/client/ProfileEdit"
                aria-label="تعديل الملف الشخصي"
                className="shrink-0 -mt-5 text-(--text-muted) hover:text-(--text-primary)"
              >
                <Settings2 size={17} className="cursor-pointer" />
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={onLogout}
            disabled={isPending}
            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-t border-(--border-color) py-2.5 text-xs font-medium text-(--text-primary) transition-colors duration-150 hover:bg-[#b01c1c]/15 bg-(--error-color) disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                <span>جارى تسجيل الخروج</span>
              </>
            ) : (
              <>
                <LogOut size={16} />
                <span>تسجيل خروج</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}

export default DesktopSidebar;
