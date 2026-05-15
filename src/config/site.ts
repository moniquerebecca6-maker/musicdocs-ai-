export const siteConfig = {
  name: "MusicDocs AI",
  description:
    "Professional music documentation for artists, labels, and teams.",
  url: "https://musicdocs.ai",
} as const;

export const marketingNav = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
] as const;

export const dashboardNav = [
  { label: "Overview", href: "/dashboard", icon: "layout-dashboard" },
  { label: "Documents", href: "/dashboard/documents", icon: "file-text" },
  { label: "Artists", href: "/dashboard/artists", icon: "users" },
  { label: "Settings", href: "/dashboard/settings", icon: "settings" },
] as const;

export const dashboardPages: Record<
  string,
  { title: string; description?: string }
> = {
  "/dashboard": {
    title: "Overview",
    description: "Your workspace at a glance",
  },
  "/dashboard/documents": {
    title: "Documents",
    description: "Manage releases, contracts, and splits",
  },
  "/dashboard/artists": {
    title: "Artists",
    description: "Roster and collaborator directory",
  },
  "/dashboard/settings": {
    title: "Settings",
    description: "Workspace preferences",
  },
};
