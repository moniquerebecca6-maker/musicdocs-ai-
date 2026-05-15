import Link from "next/link";
import { Music2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

type LogoProps = {
  href?: string;
  className?: string;
  showWordmark?: boolean;
};

export function Logo({
  href = "/",
  className,
  showWordmark = true,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-80",
        className,
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
        <Music2 className="size-4" strokeWidth={2.25} />
      </span>
      {showWordmark && (
        <span className="text-[15px] font-semibold tracking-tight">
          {siteConfig.name}
        </span>
      )}
    </Link>
  );
}
