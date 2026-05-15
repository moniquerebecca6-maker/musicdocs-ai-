"use client";

import { usePathname } from "next/navigation";
import { dashboardPages } from "@/config/site";
import { TopNav } from "@/components/layout/top-nav";

export function DashboardPageHeader() {
  const pathname = usePathname();
  const page = dashboardPages[pathname] ?? {
    title: "Dashboard",
    description: undefined,
  };

  return <TopNav title={page.title} description={page.description} />;
}
