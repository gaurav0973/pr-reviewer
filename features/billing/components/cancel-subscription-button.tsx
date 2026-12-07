"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cancelSubscription } from "@/lib/billing";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

type CancelSubscriptionButtonProps = {
  disabled?: boolean;
};

export function CancelSubscriptionButton({
  disabled = false,
}: CancelSubscriptionButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  async function handleCancel() {
    setLoading(true);

    try {
      await cancelSubscription();
      toast.success(
        "Subscription canceled. Pro access continues until renewal date.",
      );
      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not cancel subscription.";
      toast.error(message);
    } finally {
      setLoading(false);
      setOpen(false);
    }
  }

  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)} disabled={disabled}>
        Cancel subscription
      </Button>
      <ConfirmDialog
        open={open}
        title="Cancel your Pro subscription?"
        confirmLabel="Cancel subscription"
        busyLabel="Canceling…"
        cancelLabel="Keep Pro"
        busy={loading}
        onConfirm={handleCancel}
        onCancel={() => setOpen(false)}
      >
        Your subscription will not renew. Pro access continues until the renewal
        date.
      </ConfirmDialog>
    </>
  );
}
