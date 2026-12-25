import { NavLink } from "react-router";
import { LoaderCircle, LogOut } from "lucide-react";
import { workerNavList } from "../../utils/Arrays/Worker/WorkerSidebar";
import { useLogout } from "../../Hooks/auth/useLogout";
import DesktopSidebar from "../UI/SkeletonComponent/DesktopSidbare";

function WorkerSidebar() {
  const { mutate: logout, isPending } = useLogout();

  return (
    <>
      <nav
           aria-label="تنقل لوحة التحكم"
              className="fixed inset-x-0 bottom-0 z-40 px-4 py-4 backdrop-blur-lg md:hidden"
         >
           <ul className="flex items-center justify-around gap-1">
             {workerNavList.map((item) => (
               <li key={item.id} className="min-w-0 flex-1">
                 <NavLink
                   to={item.path}
                   end={item.path === "/worker"}
                   className={({ isActive }) =>
                     `flex flex-col items-center justify-center gap-1 rounded-full px-2 py-1.5 text-[11px] transition-colors ${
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
                 )}
               </button>
             </li>
           </ul>
         </nav>
      <DesktopSidebar
        items={workerNavList}
        rootPath="/worker"
        roleLabel="فني"
        onLogout={() => logout()}
        isPending={isPending}
      />
    </>
  );
}

export default WorkerSidebar;