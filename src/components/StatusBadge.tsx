import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

type S = "available" | "booked" | "pending" | "approved" | "rejected" | "cancelled" | "maintenance" | "active";

export function StatusBadge({ status }: { status: S }) {
  const { t } = useTranslation();
  const map: Record<S, string> = {
    available: "bg-success/15 text-success border-success/30",
    active: "bg-success/15 text-success border-success/30",
    booked: "bg-destructive/15 text-destructive border-destructive/30",
    pending: "bg-warning/15 text-warning-foreground border-warning/40 dark:text-warning",
    approved: "bg-success/15 text-success border-success/30",
    rejected: "bg-destructive/15 text-destructive border-destructive/30",
    cancelled: "bg-muted text-muted-foreground border-border",
    maintenance: "bg-warning/15 border-warning/40 text-warning-foreground dark:text-warning",
  };
  const label = status === "active" ? t("common.available") : t(`common.${status}`);
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium", map[status])}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
