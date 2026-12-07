import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ANGLES, type Severity } from "@/features/marketing/content";

const SEVERITY_TONE: Record<Severity, "danger" | "warning" | "default"> = {
  critical: "danger",
  warning: "warning",
  info: "default",
};

export function ReviewAngles() {
  return (
    <Tabs defaultValue={ANGLES[0].id}>
      <TabsList variant="segmented">
        {ANGLES.map((angle) => (
          <TabsTrigger key={angle.id} value={angle.id}>
            {angle.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {ANGLES.map((angle) => (
        <TabsContent key={angle.id} value={angle.id}>
          <Card className="gap-5 p-5 sm:p-8">
            <div className="space-y-2">
              <h3 className="font-montserrat text-lg font-semibold">{angle.name}</h3>
              <p className="max-w-2xl text-sm text-muted-foreground">{angle.description}</p>
            </div>
            <p className="font-mono text-xs break-all text-muted-foreground">{angle.file}</p>
            <ul className="divide-y divide-border border-y border-border">
              {angle.findings.map((finding) => (
                <li key={finding.line} className="space-y-1.5 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium">
                      Line {finding.line}: {finding.issue}
                    </p>
                    <Chip tone={SEVERITY_TONE[finding.type]} className="capitalize">
                      {finding.type}
                    </Chip>
                  </div>
                  <p className="text-sm text-muted-foreground">Fix: {finding.fix}</p>
                </li>
              ))}
            </ul>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}
