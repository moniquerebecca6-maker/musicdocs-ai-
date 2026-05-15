import { Bell, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type TopNavProps = {
  title: string;
  description?: string;
  className?: string;
};

export function TopNav({ title, description, className }: TopNavProps) {
  return (
    <header
      className={cn(
        "flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-background px-6",
        className,
      )}
    >
      <div className="min-w-0">
        <h1 className="truncate text-sm font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="truncate text-xs text-muted-foreground">{description}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Search"
        >
          <Search className="size-4" />
        </button>
        <button
          type="button"
          className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
        </button>
        <div
          className="ml-1 flex size-8 items-center justify-center rounded-full bg-muted text-xs font-medium text-foreground"
          aria-hidden
        >
          MG
        </div>
      </div>
    </header>
  );
}
