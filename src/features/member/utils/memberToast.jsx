import { showAppToast } from "@/lib/appToast";

export function showMemberSuccessToast({
  id,
  title,
  description,
  duration = 3500,
}) {
  return showAppToast({
    id,
    variant: "success",
    title,
    description,
    duration,
  });
}
