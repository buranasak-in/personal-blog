import { toast } from "sonner";
import { AppToastCard } from "@/components/ui/AppToastCard";

export function showAppToast({
  id,
  variant = "info",
  title,
  description,
  duration = 4000,
  onDismiss,
  onAutoClose,
}) {
  return toast.custom(
    (toastId) => (
      <AppToastCard
        variant={variant}
        title={title}
        description={description}
        onClose={() => toast.dismiss(toastId)}
      />
    ),
    {
      id,
      duration,
      dismissible: true,
      onDismiss,
      onAutoClose,
    },
  );
}
