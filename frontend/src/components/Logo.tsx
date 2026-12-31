import { Plane } from "lucide-react";

export default function Logo({ light = false, tag }: { light?: boolean; tag: string }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="flex items-center gap-1">
        <Plane className={`h-5 w-5 -rotate-12 sm:h-6 sm:w-6 ${light ? "text-white" : "text-brand"}`} fill="currentColor" />
        <span className={`text-2xl font-extrabold italic tracking-tight sm:text-3xl ${light ? "text-white" : "text-navy"}`}>
          Road<span className={light ? "text-sky-300" : "text-brand"}>fly</span>
        </span>
      </div>
      <span className={`h-5 w-px ${light ? "bg-white/50" : "bg-navy/40"}`} />
      <span className={`text-[11px] font-medium sm:text-sm ${light ? "text-white" : "text-navy"}`}>{tag}</span>
    </div>
  );
}
