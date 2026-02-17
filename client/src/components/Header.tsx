import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

export function Header() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-10 py-4 border-b border-white/10 bg-[#0B1E3D]/95 backdrop-blur-md">
      {/* Logo Area */}
      <div className="flex items-baseline gap-2">
        <div className="text-base font-bold tracking-tight text-white">
          Uinsure <span className="text-amber-500">Digital Factory</span>
        </div>
        <small className="text-[11px] text-white/40 font-normal hidden sm:inline-block">
          · RACI App
        </small>
      </div>

      {/* Navigation / Breadcrumbs */}
      <div className="hidden md:flex items-center gap-2 text-[11px] text-white/40">
        <Link 
          href="/" 
          className={cn(
            "hover:text-white transition-colors cursor-pointer",
            location === "/" && "text-amber-500 font-semibold"
          )}
        >
          Overview
        </Link>
        <span className="opacity-30">/</span>
        <Link 
          href="/roles" 
          className={cn(
            "hover:text-white transition-colors cursor-pointer",
            location === "/roles" && "text-amber-500 font-semibold"
          )}
        >
          Role Definitions
        </Link>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Link href="/roles">
          <button className={cn(
            "text-[11px] px-3 py-1.5 rounded-[4px] border transition-all duration-200",
            location === "/roles"
              ? "bg-amber-500 text-[#0B1E3D] border-amber-500 font-bold"
              : "border-white/10 text-white/60 hover:text-white hover:border-white/30 hover:bg-white/5"
          )}>
            Role Definitions
          </button>
        </Link>
        <Link href="/">
          <button className={cn(
            "text-[11px] px-3 py-1.5 rounded-[4px] border transition-all duration-200",
            location === "/"
              ? "bg-amber-500 text-[#0B1E3D] border-amber-500 font-bold"
              : "border-white/10 text-white/60 hover:text-white hover:border-white/30 hover:bg-white/5"
          )}>
            Overview
          </button>
        </Link>
      </div>
    </header>
  );
}
