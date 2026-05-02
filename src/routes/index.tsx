import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useApp, Room } from "@/contexts/AppContext";
import { TopNav } from "@/components/TopNav";
import { StatusBadge } from "@/components/StatusBadge";
import { BookingModal } from "@/components/BookingModal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Users, Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({ component: HomePage });

const HOURS = Array.from({ length: 10 }, (_, i) => i + 8); // 8..17

function HomePage() {
  const { t } = useTranslation();
  const { rooms, bookings, user } = useApp();
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [slot, setSlot] = useState<{ start: number; end: number } | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const isBooked = (roomId: string, hour: number) =>
    bookings.some(
      (b) =>
        b.roomId === roomId &&
        b.date === date &&
        b.status !== "rejected" &&
        b.status !== "cancelled" &&
        hour >= b.startHour &&
        hour < b.endHour,
    );

  const currentHour = new Date().getHours();
  const roomStatusToday = useMemo(() => {
    return rooms.map((r) => {
      if (r.status === "maintenance") return { ...r, live: "maintenance" as const };
      const live: "booked" | "available" = isBooked(r.id, currentHour) ? "booked" : "available";
      return { ...r, live };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rooms, bookings, date]);

  const openBooking = (room: Room, hour: number) => {
    if (!user) {
      window.location.href = "/login";
      return;
    }
    setSelectedRoom(room);
    setSlot({ start: hour, end: hour + 1 });
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 opacity-90" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
          <div className="max-w-2xl text-primary-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> {t("home.heroBadge")}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">{t("home.title")}</h1>
            <p className="mt-3 text-base opacity-90 sm:text-lg">{t("home.subtitle")}</p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Room cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roomStatusToday.map((r) => (
            <Card key={r.id} className="group p-5 transition-all hover:shadow-lg" style={{ boxShadow: "var(--shadow-soft)" }}>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold leading-tight">{r.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-3.5 w-3.5" /> {r.capacity} {t("common.capacity").toLowerCase()}
                  </p>
                </div>
                <StatusBadge status={r.live} />
              </div>
              {r.description && <p className="mt-3 text-sm text-muted-foreground">{r.description}</p>}
              <Button variant="ghost" size="sm" className="mt-3 -ml-2" onClick={() => document.getElementById(`tl-${r.id}`)?.scrollIntoView({ behavior: "smooth" })}>
                {t("home.viewSchedule")} <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </Card>
          ))}
        </div>

        {/* Date picker + Timeline */}
        <div className="mt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold">{t("home.timeline")}</h2>
              <p className="text-sm text-muted-foreground">{date}</p>
            </div>
            <div className="w-full sm:w-auto">
              <label className="mb-1 block text-xs font-medium text-muted-foreground">{t("home.selectDate")}</label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="sm:w-48" />
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {rooms.map((r) => (
              <Card id={`tl-${r.id}`} key={r.id} className="overflow-hidden p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-medium">{r.name}</p>
                  <StatusBadge status={r.status === "maintenance" ? "maintenance" : "active"} />
                </div>

                <div className="overflow-x-auto">
                  <div className="flex min-w-max gap-1.5">
                    {HOURS.map((h) => {
                      const booked = r.status === "maintenance" || isBooked(r.id, h);
                      return (
                        <button
                          key={h}
                          disabled={booked}
                          onClick={() => openBooking(r, h)}
                          className={`flex h-16 w-16 flex-col items-center justify-center rounded-md border text-xs font-medium transition-all sm:h-20 sm:w-20 ${
                            booked
                              ? "cursor-not-allowed border-destructive/30 bg-destructive/10 text-destructive"
                              : "border-success/30 bg-success/10 text-success hover:scale-105 hover:bg-success/20 hover:shadow-md"
                          }`}
                        >
                          <span className="text-sm font-semibold">{String(h).padStart(2, "0")}:00</span>
                          <span className="mt-0.5 text-[10px] opacity-80">{booked ? t("common.booked") : t("common.available")}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {!user && (
          <Card className="mt-8 flex flex-col items-center justify-between gap-3 p-5 sm:flex-row">
            <p className="text-sm text-muted-foreground">{t("auth.mustLogin")}</p>
            <Button asChild><Link to="/login">{t("nav.login")}</Link></Button>
          </Card>
        )}
      </main>

      <BookingModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        room={selectedRoom}
        date={date}
        startHour={slot?.start ?? 8}
        endHour={slot?.end ?? 9}
      />
    </div>
  );
}
