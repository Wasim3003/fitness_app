"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Zap, LayoutDashboard, Calendar, BarChart3,
  Dumbbell, Bot, Settings, LogOut, Menu, X, Flame
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/tracker", label: "Tracker", icon: Calendar },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/workouts", label: "Workouts", icon: Dumbbell },
  { href: "/dashboard/coach", label: "AI Coach", icon: Bot },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 w-10 h-10 glass-card rounded-lg flex items-center justify-center text-text-secondary hover:text-primary transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 h-full z-50 w-64 flex flex-col
          bg-[#0d0d0d] border-r border-[#2a1800]
          transition-transform duration-300 ease-in-out
          md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#2a1800]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center animate-glow-pulse">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">
              FitTrack <span className="text-primary">Pro</span>
            </span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="md:hidden text-text-secondary hover:text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group
                  ${isActive
                    ? "nav-active"
                    : "text-text-secondary hover:text-text hover:bg-white/5"
                  }
                `}
              >
                <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-primary" : "group-hover:text-primary transition-colors"}`} />
                {label}
                {label === "AI Coach" && (
                  <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-primary/20 text-primary font-semibold">
                    NEW
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Streak quick-view */}
        <div className="mx-3 mb-3 p-3 glass-card-orange rounded-xl">
          <div className="flex items-center gap-2 mb-1">
            <Flame className="w-4 h-4 text-primary animate-streak-glow" />
            <span className="text-xs font-semibold text-primary">Keep your streak!</span>
          </div>
          <p className="text-xs text-text-secondary">Log today&apos;s calories to maintain it.</p>
        </div>

        {/* Sign out */}
        <div className="px-3 pb-4 border-t border-[#2a1800] pt-3">
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-text-secondary hover:text-red-400 hover:bg-red-500/5 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
