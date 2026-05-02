import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useApp } from "@/contexts/AppContext";
import { Card } from "@/components/ui/card";
import { CalendarCheck, Clock, DoorOpen, TrendingUp } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";

export const Route = createFileRoute("/admin/")({ component: AdminDashboard });

function AdminDashboard() {
  const { t } = useTranslation();
  const { bookings, rooms } = useApp();
  const today = new Date().toISOString().slice(0, 10);
  const todayBookings = bookings.filter((b) => b.date === today);
  const pending = bookings.filter((b) => b.status === "pending").length;
  const activeRooms = rooms.filter((r) => r.status === "active").length;
  const totalHours = todayBookings.filter((b) => b.status === "approved").reduce((s, b) => s + (b.endHour - b.startHour), 0);

  const stats = [
    { label: t("admin.todayUsage"), value: `${totalHours}h`, icon: Clock },
    { label: t("admin.totalBookings"), value: todayBookings.length, icon: CalendarCheck },
    { label: t("admin.pendingApprovals"), value: pending, icon: TrendingUp },
    { label: t("admin.activeRooms"), value: activeRooms, icon: DoorOpen },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t("admin.dashboard")}</h1>
        <p className="text-sm text-muted-foreground">{today}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-4" style={{ boxShadow: "var(--shadow-soft)" }}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
              <s.icon className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-3xl font-bold">{s.value}</p>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <h2 className="mb-3 font-semibold">Today's bookings</h2>
        <div className="space-y-2">
          {todayBookings.length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">No bookings today.</p>}
          {todayBookings.map((b) => {
            const room = rooms.find((r) => r.id === b.roomId);
            return (
              <div key={b.id} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="text-sm font-medium">{room?.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {b.userName} • {String(b.startHour).padStart(2, "0")}:00-{String(b.endHour).padStart(2, "0")}:00
                  </p>
                </div>
                <StatusBadge status={b.status} />
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
