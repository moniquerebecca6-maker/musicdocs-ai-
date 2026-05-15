"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  LayoutDashboard,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";
import { dashboardNav } from "@/config/site";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

const iconMap: Record<(typeof dashboardNav)[number]["icon"], LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  "file-text": FileText,
  users: Users,
  settings: Settings,
};

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-border bg-background">
      <div className="flex h-14 items-center border-b border-border px-4">
        <Logo href="/dashboard" />
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 p-3">
        {dashboardNav.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" strokeWidth={2} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="rounded-lg bg-muted/50 px-3 py-2.5">
          <p className="text-xs font-medium text-foreground">Pro plan</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Foundation preview — no billing yet.
          </p>
        </div>
      </div>
    </aside>
  );
}

