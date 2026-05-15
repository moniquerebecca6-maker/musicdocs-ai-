import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Card title="Profile" description="Account details (placeholder).">
        <p className="text-sm text-muted-foreground">
          Profile settings will be available once authentication is added.
        </p>
      </Card>
      <Card title="Workspace" description="Team and organization preferences.">
        <p className="text-sm text-muted-foreground">
          Workspace configuration coming soon.
        </p>
      </Card>
    </div>
  );
}
