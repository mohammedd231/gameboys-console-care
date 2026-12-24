import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "@/lib/cart";
import { Header, SaleBar, Footer, WhatsAppFab } from "@/components/Layout";
import { LangProvider } from "@/lib/i18n";
import { getProducts } from "@/lib/shop-api";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl text-primary">404</h1>
        <h2 className="mt-4 text-xl text-foreground">Game over — page not found</h2>
        <div className="mt-6">
          <Link to="/" className="btn bg-primary text-primary-foreground">Go home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong. Try refreshing or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn bg-primary text-primary-foreground">Try again</button>
          <a href="/" className="btn border bg-secondary text-secondary-foreground">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "GameBoys — PlayStation & Xbox Shop" },
      { name: "description", content: "Consoles, accessories, games and repairs since 1992." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // Runs before first paint so the saved theme/language shows without a flash.
    scripts: [
      {
        children:
          "try{var d=document.documentElement;if(localStorage.getItem('gb-theme')==='dark')d.classList.add('dark');if(localStorage.getItem('gb-lang')==='ar'){d.lang='ar';d.dir='rtl'}}catch(e){}",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Cairo:wght@400;600;800&family=Hind:wght@400;500;600&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  loader: () => getProducts(),
  staleTime: 60_000,
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const products = Route.useLoaderData();
  const isHome = useRouterState({ select: (s) => s.location.pathname === "/" });
  return (
    <QueryClientProvider client={queryClient}>
      <LangProvider>
      <CartProvider products={products}>
        <div className="sticky top-0 z-40">
          <SaleBar />
          <Header />
        </div>
        <main className={isHome ? "" : "pt-36 md:pt-48"}>
          <Outlet />
        </main>
        <Footer />
        <WhatsAppFab />
      </CartProvider>
      </LangProvider>
    </QueryClientProvider>
  );
}
