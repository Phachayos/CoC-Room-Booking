import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import i18n from "@/lib/i18n";

export type Theme = "light" | "dark";
export type Lang = "en" | "th";

export type User = { id: string; name: string; email: string; avatar?: string; role: "student" | "admin" };

export type Room = {
  id: string;
  name: string;
  capacity: number;
  status: "active" | "maintenance";
  description?: string;
};

export type Booking = {
  id: string;
  roomId: string;
  userId: string;
  userName: string;
  studentId: string;
  major: string;
  phone: string;
  purpose: string;
  date: string; // YYYY-MM-DD
  startHour: number; // 8..17
  endHour: number;
  status: "pending" | "approved" | "rejected" | "cancelled";
};

interface Ctx {
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  user: User | null;
  login: (asAdmin?: boolean) => void;
  logout: () => void;
  rooms: Room[];
  setRooms: (r: Room[]) => void;
  bookings: Booking[];
  addBooking: (b: Omit<Booking, "id" | "status">) => void;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
}

const AppCtx = createContext<Ctx | null>(null);

const initialRooms: Room[] = [
  { id: "r1", name: "CoC-301 Innovation Lab", capacity: 12, status: "active", description: "Main meeting room with smart board" },
  { id: "r2", name: "CoC-302 Discussion Room", capacity: 6, status: "active", description: "Small group discussion" },
  { id: "r3", name: "CoC-401 Conference Hall", capacity: 30, status: "active", description: "Large conference space" },
  { id: "r4", name: "CoC-205 Project Studio", capacity: 8, status: "active", description: "Project work studio" },
  { id: "r5", name: "CoC-Lab AI Workshop", capacity: 16, status: "maintenance", description: "Currently under maintenance" },
];

const today = new Date().toISOString().slice(0, 10);
const initialBookings: Booking[] = [
  { id: "b1", roomId: "r1", userId: "u1", userName: "Somchai Jaidee", studentId: "65010001", major: "Computer Science", phone: "0812345678", purpose: "Senior project meeting", date: today, startHour: 10, endHour: 12, status: "approved" },
  { id: "b2", roomId: "r3", userId: "u2", userName: "Areeya Wong", studentId: "65010099", major: "Data Science", phone: "0898765432", purpose: "Club meeting", date: today, startHour: 14, endHour: 16, status: "pending" },
  { id: "b3", roomId: "r2", userId: "u1", userName: "Somchai Jaidee", studentId: "65010001", major: "Computer Science", phone: "0812345678", purpose: "Group study", date: today, startHour: 16, endHour: 17, status: "approved" },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [lang, setLangState] = useState<Lang>("en");
  const [user, setUser] = useState<User | null>(null);
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);

  useEffect(() => {
    const t = (localStorage.getItem("theme") as Theme) || "light";
    const l = (localStorage.getItem("lang") as Lang) || "en";
    const u = localStorage.getItem("user");
    setTheme(t);
    setLangState(l);
    if (u) setUser(JSON.parse(u));
    document.documentElement.classList.toggle("dark", t === "dark");
    i18n.changeLanguage(l);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
    i18n.changeLanguage(l);
  };

  const login = (asAdmin = false) => {
    const u: User = asAdmin
      ? { id: "admin", name: "Admin Staff", email: "admin@coc.edu", role: "admin" }
      : { id: "u1", name: "Somchai Jaidee", email: "somchai@student.coc.edu", role: "student" };
    setUser(u);
    localStorage.setItem("user", JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const addBooking = (b: Omit<Booking, "id" | "status">) =>
    setBookings((p) => [...p, { ...b, id: `b${Date.now()}`, status: "pending" }]);

  const updateBooking = (id: string, patch: Partial<Booking>) =>
    setBookings((p) => p.map((b) => (b.id === id ? { ...b, ...patch } : b)));

  return (
    <AppCtx.Provider value={{ theme, toggleTheme, lang, setLang, user, login, logout, rooms, setRooms, bookings, addBooking, updateBooking }}>
      {children}
    </AppCtx.Provider>
  );
}

export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp must be used inside AppProvider");
  return c;
};
