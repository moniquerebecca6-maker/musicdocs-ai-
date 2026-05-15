import { Card } from "@/components/ui/card";
import { FileText, Users } from "lucide-react";

const stats = [
  { label: "Documents", value: "—", icon: FileText },
  { label: "Artists", value: "—", icon: Users },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-background p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <stat.icon className="size-4 text-muted-foreground" />
            </div>
            <p className="mt-2 text-2xl font-semibold tracking-tight">
              {stat.value}
            </p>
          </div>
        ))}
        <div className="rounded-xl border border-dashed border-border bg-muted/20 p-5 sm:col-span-2 lg:col-span-1">
          <p className="text-sm font-medium text-foreground">Getting started</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Connect auth, storage, and document workflows in upcoming releases.
          </p>
        </div>
      </div>

      <Card
        title="Recent activity"
        description="Your latest document updates will appear here."
      >
        <p className="text-sm text-muted-foreground">No activity yet.</p>
      </Card>
    </div>
  );
}
