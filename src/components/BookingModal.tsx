import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useApp, Room } from "@/contexts/AppContext";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  room: Room | null;
  date: string;
  startHour: number;
  endHour: number;
}

export function BookingModal({ open, onOpenChange, room, date, startHour, endHour }: Props) {
  const { t } = useTranslation();
  const { user, addBooking } = useApp();
  const [form, setForm] = useState({
    fullName: user?.name || "", studentId: "", major: "", phone: "", purpose: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = t("booking.required");
    if (!/^\d+$/.test(form.studentId)) errs.studentId = t("booking.invalidId");
    if (!form.major.trim()) errs.major = t("booking.required");
    if (!form.phone.trim()) errs.phone = t("booking.required");
    if (!form.purpose.trim()) errs.purpose = t("booking.required");
    setErrors(errs);
    if (Object.keys(errs).length || !room || !user) return;

    addBooking({
      roomId: room.id, userId: user.id, userName: form.fullName, studentId: form.studentId,
      major: form.major, phone: form.phone, purpose: form.purpose, date, startHour, endHour,
    });
    toast.success(t("booking.success"));
    onOpenChange(false);
    setForm({ fullName: user.name, studentId: "", major: "", phone: "", purpose: "" });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t("booking.title")}</DialogTitle>
          <DialogDescription>
            {room?.name} • {date} • {String(startHour).padStart(2, "0")}:00 - {String(endHour).padStart(2, "0")}:00
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="fullName">{t("booking.fullName")}</Label>
            <Input id="fullName" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
            {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="studentId">{t("booking.studentId")} <span className="text-xs text-muted-foreground">({t("booking.studentIdHint")})</span></Label>
            <Input id="studentId" inputMode="numeric" pattern="[0-9]*" value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value.replace(/\D/g, "") })} />
            {errors.studentId && <p className="text-xs text-destructive">{errors.studentId}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="major">{t("booking.major")}</Label>
              <Input id="major" value={form.major} onChange={(e) => setForm({ ...form, major: e.target.value })} />
              {errors.major && <p className="text-xs text-destructive">{errors.major}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">{t("booking.phone")}</Label>
              <Input id="phone" inputMode="tel" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^\d-+ ]/g, "") })} />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="purpose">{t("booking.purpose")}</Label>
            <Textarea id="purpose" rows={3} value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} />
            {errors.purpose && <p className="text-xs text-destructive">{errors.purpose}</p>}
          </div>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>{t("common.cancel")}</Button>
            <Button type="submit">{t("common.confirm")}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
