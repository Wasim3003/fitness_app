"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/dashboard/tracker", label: "Calendar", icon: "calendar_today" },
  { href: "/dashboard/analytics", label: "Analytics", icon: "insights" },
  { href: "/dashboard/workouts", label: "Workouts", icon: "fitness_center" },
  { href: "/dashboard/coach", label: "AI Coach", icon: "psychology" },
  { href: "/dashboard/settings", label: "Settings", icon: "settings" },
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
        className="md:hidden fixed top-4 left-4 z-50 w-10 h-10 border border-slate-200 dark:border-primary/10 rounded-lg flex items-center justify-center text-slate-900 dark:text-white bg-background-light dark:bg-background-dark shadow-sm"
      >
        <span className="material-symbols-outlined">menu</span>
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
          bg-background-light dark:bg-background-dark border-r border-slate-200 dark:border-primary/10
          transition-transform duration-300 ease-in-out font-display
          md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-2xl">monitoring</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              FitTrack <span className="text-primary">Pro</span>
            </h1>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="md:hidden text-slate-500 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          {NAV_ITEMS.map(({ href, label, icon }) => {
            const isActive = pathname === href || pathname?.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all group
                  ${isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                    : "text-slate-600 dark:text-slate-400 hover:bg-primary/10 hover:text-primary"
                  }
                `}
              >
                <span className={`material-symbols-outlined ${isActive ? "filled-icon" : ""}`}>
                  {icon}
                </span>
                <span>{label}</span>
                {label === "AI Coach" && (
                  <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-md bg-primary/20 text-primary font-bold">
                    NEW
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User profile / Sign out */}
        <div className="p-4 border-t border-slate-200 dark:border-primary/10">
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full mb-3 flex items-center gap-3 px-4 py-2 text-sm font-bold text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            Sign Out
          </button>
          
          <div className="flex items-center gap-3 p-2 bg-primary/5 rounded-xl border border-primary/20">
            <div className="size-10 rounded-full bg-slate-300 overflow-hidden shrink-0 ring-2 ring-primary/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtEL_rFnmvME-wmhJS22LwB7KqH3CA6hY2CaYJjf1i5zOj_iRnLTL3tjiXFwJmEOhPtDOv-BC20pSNfA9R8Osjdb4kIafTmlnw7xKtBhnoYwfhxyBLwdDfwy4C8yd0U4oAxJt6urIrJTNG__h-C88Ckkz22Vq-0Nx_vtV5ix3WuEXRevUO9XfXvNuUhKgzkHCa6Z7e6jbSgm0D28wrFlyiHcP-VWDx_-z6Of0JHKJ9zDBBGdlzQEBrrp1sAdsvWhPOGVbhNt4-cSA" alt="User Profile" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-bold text-slate-900 dark:text-white truncate">Alex Rivera</span>
              <span className="text-xs text-primary font-medium">Premium Member</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
