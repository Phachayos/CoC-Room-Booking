import { createFileRoute, Outlet, Link, useRouterState, redirect } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useApp } from "@/contexts/AppContext";
import { LayoutDashboard, CalendarRange, DoorOpen, ArrowLeft, Moon, Sun, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export const Route = createFileRoute("/admin")({ component: AdminLayout });

function AdminLayout() {
  const { t } = useTranslation();
  const { user, theme, toggleTheme, lang, setLang } = useApp();
  const path = useRouterState({ select: (s) => s.location.pathname });

  if (!user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 text-center">
        <div>
          <h1 className="text-xl font-semibold">Admin access required</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in with the admin demo account.</p>
          <Button asChild className="mt-4"><Link to="/login">Login</Link></Button>
        </div>
      </div>
    );
  }

  const items = [
    { to: "/admin", label: t("admin.dashboard"), icon: LayoutDashboard, exact: true },
    { to: "/admin/bookings", label: t("admin.bookings"), icon: CalendarRange },
    { to: "/admin/rooms", label: t("admin.rooms"), icon: DoorOpen },
  ];

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="hidden w-60 flex-col border-r bg-sidebar md:flex">
        <div className="flex h-16 items-center gap-2 border-b px-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-md" style={{ background: "var(--gradient-primary)" }}>
            <span className="text-xs font-bold text-primary-foreground">CoC</span>
          </div>
          <span className="text-sm font-semibold">Admin Panel</span>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {items.map((i) => {
            const active = i.exact ? path === i.to : path.startsWith(i.to);
            return (
              <Link key={i.to} to={i.to}
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50"
                }`}>
                <i.icon className="h-4 w-4" /> {i.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t p-3">
          <Link to="/" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent">
            <ArrowLeft className="h-4 w-4" /> {t("admin.backToSite")}
          </Link>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b px-4 sm:px-6">
          <div className="flex items-center gap-2 md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="outline" size="sm">Menu</Button></DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {items.map((i) => (
                  <DropdownMenuItem key={i.to} asChild><Link to={i.to}>{i.label}</Link></DropdownMenuItem>
                ))}
                <DropdownMenuItem asChild><Link to="/">{t("admin.backToSite")}</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-1.5">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1.5"><Languages className="h-4 w-4" /><span className="text-xs font-semibold">{lang.toUpperCase()}</span></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLang("en")}>🇬🇧 English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLang("th")}>🇹🇭 ไทย</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
