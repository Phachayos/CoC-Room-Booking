import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useApp, Room } from "@/contexts/AppContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/StatusBadge";
import { Plus, Pencil, Trash2, Users } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/rooms")({ component: AdminRooms });

function AdminRooms() {
  const { t } = useTranslation();
  const { rooms, setRooms } = useApp();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);
  const [form, setForm] = useState({ name: "", capacity: 8, status: "active" as Room["status"], description: "" });

  const openNew = () => { setEditing(null); setForm({ name: "", capacity: 8, status: "active", description: "" }); setOpen(true); };
  const openEdit = (r: Room) => { setEditing(r); setForm({ name: r.name, capacity: r.capacity, status: r.status, description: r.description || "" }); setOpen(true); };

  const save = () => {
    if (!form.name.trim()) return toast.error("Room name required");
    if (editing) {
      setRooms(rooms.map((r) => (r.id === editing.id ? { ...editing, ...form } : r)));
      toast.success("Room updated");
    } else {
      setRooms([...rooms, { id: `r${Date.now()}`, ...form }]);
      toast.success("Room added");
    }
    setOpen(false);
  };

  const remove = (id: string) => {
    setRooms(rooms.filter((r) => r.id !== id));
    toast.success("Room removed");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("admin.rooms")}</h1>
        <Button onClick={openNew} className="gap-1.5"><Plus className="h-4 w-4" /> {t("admin.addRoom")}</Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((r) => (
          <Card key={r.id} className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">{r.name}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                  <Users className="h-3.5 w-3.5" /> {r.capacity}
                </p>
              </div>
              <StatusBadge status={r.status === "maintenance" ? "maintenance" : "active"} />
            </div>
            {r.description && <p className="mt-2 text-sm text-muted-foreground">{r.description}</p>}
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => openEdit(r)} className="gap-1"><Pencil className="h-3.5 w-3.5" /> {t("common.edit")}</Button>
              <Button size="sm" variant="ghost" className="gap-1 text-destructive" onClick={() => remove(r.id)}><Trash2 className="h-3.5 w-3.5" /> {t("common.delete")}</Button>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{editing ? t("admin.editRoom") : t("admin.addRoom")}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label>{t("admin.roomName")}</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>{t("common.capacity")}</Label>
                <Input type="number" min={1} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: parseInt(e.target.value) || 1 })} />
              </div>
              <div className="space-y-1.5">
                <Label>{t("common.status")}</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as Room["status"] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">{t("common.available")}</SelectItem>
                    <SelectItem value="maintenance">{t("common.maintenance")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>{t("common.cancel")}</Button>
            <Button onClick={save}>{t("common.save")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
