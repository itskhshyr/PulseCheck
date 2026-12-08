"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, BarChart3, History, LayoutDashboard, Settings } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/history", label: "History", icon: History },
  { href: "/compare", label: "Compare", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-indigo-100 bg-white/75 p-4 backdrop-blur lg:min-h-screen lg:w-60 lg:border-b-0 lg:border-r lg:p-5">
      <Link href="/dashboard" className="mb-5 flex items-center gap-2.5 px-1 text-lg font-bold tracking-tight text-slate-950 lg:mb-9">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><Activity size={22} /></span>
        PulseCheck
      </Link>
      <nav aria-label="Dashboard navigation" className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"}`}>
              <Icon size={18} />{label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto hidden rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-100 p-4 lg:mt-10 lg:block">
        <div className="mb-2 flex items-center gap-2 text-amber-500"><span className="text-lg">♛</span><span className="text-sm font-semibold text-slate-800">Upgrade to Pro</span></div>
        <p className="text-xs leading-5 text-slate-500">Unlock advanced features and more reports.</p>
        <button type="button" className="mt-3 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white">Explore plans →</button>
      </div>
      <div className="mt-auto hidden items-center gap-2.5 border-t border-indigo-50 pt-4 lg:mt-6 lg:flex">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">K</span>
        <span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-slate-800">Khashayar Ramezani</span><span className="text-[11px] text-slate-500">Free plan</span></span>
      </div>
    </aside>
  );
}
