import { useMatches } from "react-router";

function WorkerHeader() {
  const matches = useMatches();
  const currentTitle = matches[matches.length - 1]?.handle as { title: string };
  
  return (
    <header className="flex items-center justify-between py-4 px-4 bg-(--card-surface)">
      <div className="flex items-center gap-2">
        <span className="p-1.5 rounded-full bg-(--BrandEmerald-Color) animate-pulse"></span>
        <h1 className="tex-xs lg:text-2xl">{currentTitle.title}</h1>
      </div>

    </header>
  );
}

export default WorkerHeader;
