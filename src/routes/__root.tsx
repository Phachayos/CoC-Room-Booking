import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { AppProvider } from "@/contexts/AppContext";
import "@/lib/i18n";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">The page you're looking for doesn't exist.</p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Go home</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CoC Room Booking — College of Computing" },
      { name: "description", content: "Book meeting rooms at the College of Computing." },
      { property: "og:title", content: "CoC Room Booking — College of Computing" },
      { name: "twitter:title", content: "CoC Room Booking — College of Computing" },
      { property: "og:description", content: "Book meeting rooms at the College of Computing." },
      { name: "twitter:description", content: "Book meeting rooms at the College of Computing." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f59eecca-d6ec-402d-8adb-2cb257d47850/id-preview-1340ff7a--19365c13-c2ac-4970-a0eb-b6e7ff1d08d5.lovable.app-1777547984387.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f59eecca-d6ec-402d-8adb-2cb257d47850/id-preview-1340ff7a--19365c13-c2ac-4970-a0eb-b6e7ff1d08d5.lovable.app-1777547984387.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <AppProvider>
      <Outlet />
      <Toaster richColors position="top-right" />
    </AppProvider>
  );
}
