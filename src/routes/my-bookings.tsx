import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useApp } from "@/contexts/AppContext";
import { TopNav } from "@/components/TopNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { Calendar, Clock, MapPin, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/my-bookings")({ component: MyBookings });

function MyBookings() {
  const { t } = useTranslation();
  const { user, bookings, rooms, updateBooking } = useApp();

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <div className="mx-auto max-w-md px-4 py-16 text-center">
          <p className="text-muted-foreground">{t("auth.mustLogin")}</p>
          <Button asChild className="mt-4"><Link to="/login">{t("nav.login")}</Link></Button>
        </div>
      </div>
    );
  }

  const mine = bookings.filter((b) => b.userId === user.id);
  const cancel = (id: string) => {
    updateBooking(id, { status: "cancelled" });
    toast.success(t("booking.cancelled"));
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold">{t("myBookings.title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>

        <div className="mt-6 space-y-3">
          {mine.length === 0 && (
            <Card className="p-8 text-center text-sm text-muted-foreground">{t("myBookings.empty")}</Card>
          )}
          {mine.map((b) => {
            const room = rooms.find((r) => r.id === b.roomId);
            return (
              <Card key={b.id} className="p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{room?.name}</h3>
                      <StatusBadge status={b.status} />
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {b.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {String(b.startHour).padStart(2, "0")}:00 - {String(b.endHour).padStart(2, "0")}:00</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {b.purpose}</span>
                    </div>
                  </div>
                  {(b.status === "pending" || b.status === "approved") && (
                    <Button variant="outline" size="sm" onClick={() => cancel(b.id)} className="gap-1.5">
                      <X className="h-3.5 w-3.5" /> {t("common.cancel")}
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
