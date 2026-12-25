import { NavLink } from "react-router";
import { LoaderCircle, LogOut } from "lucide-react";
import { useLogout } from "../../Hooks/auth/useLogout";
import { navList } from "../../utils/Arrays/client/Sidebar";
import DesktopSidebar from "../UI/SkeletonComponent/DesktopSidbare";

function ClientSidebar() {
  const { mutate: logout, isPending } = useLogout();
  return (
    <>
      <nav
        aria-label="التنقل السريع"
        className="fixed inset-x-0 bottom-0 z-40 px-4 py-4 backdrop-blur-lg md:hidden"
      >
        <ul className="flex items-center justify-around gap-1">
          {navList.map((item) => (
            <li key={item.id} className="min-w-0 flex-1">
              <NavLink
                to={item.path}
                end={item.path === "/client"}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 rounded-full py-2 text-[11px] transition-colors ${
                    isActive
                      ? "bg-(--BrandEmerald-Color) font-semibold text-black shadow-(--shadow)"
                      : "text-(--text-muted) hover:bg-(--bg-canvas) hover:text-(--text-primary)"
                  }`
                }
              >
                <item.icon size={20} />
              </NavLink>
            </li>
          ))}

          <li>
            <button
              type="button"
              onClick={() => logout()}
              disabled={isPending}
              aria-label="تسجيل خروج"
              className="flex flex-col items-center justify-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] text-(--text-muted) transition-colors hover:bg-[#b01c1c] hover:text-white disabled:opacity-60"
            >
              {isPending ? (
                <LoaderCircle size={20} className="animate-spin" />
              ) : (
                <LogOut size={20} />
              )}{" "}
            </button>
          </li>
        </ul>
      </nav>

      <DesktopSidebar
        items={navList}
        rootPath="/client"
        roleLabel="عميل"
        onLogout={() => logout()}
        isPending={isPending}
      />
    </>
  );
}

export default ClientSidebar;