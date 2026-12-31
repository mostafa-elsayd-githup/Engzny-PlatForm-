import { useQueryClient } from "@tanstack/react-query";
import { RotateCw } from "lucide-react";
import { useState } from "react";
import { useMatches } from "react-router";
import { handleRefreshStats } from "../../../Hooks/admin/useRefreshButton/useRefresh";

function AdminHeader() {
  const [isDisabled, setDisable] = useState<boolean>(false);
  const queryClient = useQueryClient();

  const refresh = async () => {
    if (isDisabled) return;
    setDisable(true);
    try {
      await handleRefreshStats(queryClient);
    } finally {
      setDisable(false);
    }
  };

  const matches = useMatches();
  const currentTitle = matches[matches.length - 1]?.handle as { title: string };

  return (
    <header className="relative flex items-center justify-between py-4 px-4 bg-(--card-surface)">
      <div className="flex items-center gap-2">
        <span className="p-1.5 rounded-full bg-(--BrandEmerald-Color) animate-pulse"></span>
        <h1 className="tex-xs lg:text-2xl">{currentTitle.title}</h1>
      </div>
      <button
        className={`sm:absolute left-[50%] hover:top-0 ${isDisabled ? "top-0" : "-top-10"} duration-150 group bg-(--bg-canvas) sm:p-4 p-2 rounded-full cursor-pointer ${isDisabled ? "cursor-no-drop animate-spin" : null}`}
        disabled={isDisabled}
        onClick={() => refresh()}
      >
        <RotateCw
          strokeWidth={2.5}
          size={23}
          className=" duration-150 text-(--text-muted)"
        />
      </button>
    </header>
  );
}

export default AdminHeader;
