import { Card } from "@/components/ui/card";

export default function DocumentsPage() {
  return (
    <Card
      title="Documents"
      description="Release notes, split sheets, and rights documentation."
    >
      <p className="text-sm text-muted-foreground">
        Document management will be available in a future release.
      </p>
    </Card>
  );
}
