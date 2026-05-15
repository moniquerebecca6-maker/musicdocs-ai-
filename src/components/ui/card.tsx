import { cn } from "@/lib/utils";

type CardProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
};

export function Card({ title, description, children, className }: CardProps) {
  return (
    <section
      className={cn(
        "rounded-xl border border-border bg-background p-6",
        className,
      )}
    >
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      {description && (
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </section>
  );
}
