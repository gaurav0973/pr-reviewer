import { Card } from "@/components/ui/card";

export function StatCard({ title, value, description }: { title: string; value: React.ReactNode; description: string }) {
  return (
    <Card className="gap-1 p-4">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="font-montserrat text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
    </Card>
  );
}
