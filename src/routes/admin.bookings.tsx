import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useApp } from "@/contexts/AppContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/StatusBadge";
import { Check, X, Ban } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/bookings")({ component: AdminBookings });

function AdminBookings() {
  const { t } = useTranslation();
  const { bookings, rooms, updateBooking } = useApp();

  const act = (id: string, status: "approved" | "rejected" | "cancelled") => {
    updateBooking(id, { status });
    toast.success(`Booking ${status}`);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t("admin.bookings")}</h1>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("common.room")}</TableHead>
                <TableHead className="hidden sm:table-cell">User</TableHead>
                <TableHead>{t("common.date")}</TableHead>
                <TableHead>{t("common.time")}</TableHead>
                <TableHead className="hidden md:table-cell">Purpose</TableHead>
                <TableHead>{t("common.status")}</TableHead>
                <TableHead className="text-right">{t("common.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((b) => {
                const room = rooms.find((r) => r.id === b.roomId);
                return (
                  <TableRow key={b.id}>
                    <TableCell className="font-medium">{room?.name}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="text-sm">{b.userName}</div>
                      <div className="text-xs text-muted-foreground">{b.studentId}</div>
                    </TableCell>
                    <TableCell className="text-sm">{b.date}</TableCell>
                    <TableCell className="text-sm">{String(b.startHour).padStart(2, "0")}-{String(b.endHour).padStart(2, "0")}</TableCell>
                    <TableCell className="hidden max-w-[200px] truncate text-sm md:table-cell">{b.purpose}</TableCell>
                    <TableCell><StatusBadge status={b.status} /></TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        {b.status === "pending" && (
                          <>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-success" onClick={() => act(b.id, "approved")}><Check className="h-4 w-4" /></Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => act(b.id, "rejected")}><X className="h-4 w-4" /></Button>
                          </>
                        )}
                        {b.status === "approved" && (
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => act(b.id, "cancelled")}><Ban className="h-4 w-4" /></Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
