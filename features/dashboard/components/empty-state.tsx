import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";

export function EmptyState({ title, description, href, action }: { title: string; description: string; href: string; action: string }) {
  return (
    <Card className="items-center gap-3 px-6 py-12 text-center">
      <CardTitle>{title}</CardTitle>
      <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      <Button asChild size="sm">
        <Link href={href}>{action}</Link>
      </Button>
    </Card>
  );
}
