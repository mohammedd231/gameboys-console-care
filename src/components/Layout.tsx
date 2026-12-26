import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShoppingCart, MessageCircle, Menu, X, Sun, Moon } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { whatsappLink, productImage, displayName, productImageList, saleActive, SALE_PERCENT, SALE_ENDS, type Product } from "@/lib/shop";
import { useI18n } from "@/lib/i18n";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/maintenance", label: "Maintenance" },
  { to: "/contact", label: "Contact" },
] as const;

/** Light / dark switch. Choice is remembered; light is the default. */
function ThemeToggle({ className = "", withLabel = false }: { className?: string; withLabel?: boolean }) {
  const { t } = useI18n();
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("gb-theme", next ? "dark" : "light");
    } catch {}
  };
  const label = dark ? t("Light mode") : t("Dark mode");
  const base = withLabel ? "" : "h-11 w-11 place-items-center rounded-full border bg-card/90 text-foreground shadow-sm backdrop-blur hover:bg-card";
  return (
    <button onClick={toggle} aria-label={label} title={label} className={`${base} ${className}`}>
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      {withLabel && label}
    </button>
  );
}

export function SaleBar() {
  const { t } = useI18n();
  const [on, setOn] = useState(false);
  useEffect(() => setOn(saleActive()), []);
  if (!on) return null;
  return (
    <div className="relative z-50 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-gradient-to-r from-[#d71f2f] to-[#ff5a4d] px-3 py-3 text-center text-sm font-bold text-white md:py-3.5 md:text-lg">
      <span className="font-display uppercase">✦ {t("New Year Sale")}</span>
      <span className="rounded-full bg-white px-3.5 py-0.5 text-base text-[#d71f2f] md:text-xl">-{SALE_PERCENT}%</span>
      <span>{t("on everything except consoles")} · {t("until")} {new Date(SALE_ENDS).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Africa/Cairo" })}</span>
    </div>
  );
}

export function Header() {
  const { count } = useCart();
  const { t, lang, toggle } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  // On the home page the hero picture already contains the logo, so on desktop hide the bar logo and show white links until the page is scrolled.
  const onHero = pathname === "/" && !scrolled && !open;
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const link = `font-display uppercase tracking-wide text-foreground/70 transition-colors hover:text-foreground dark:text-white/80 dark:hover:text-white dark:[text-shadow:0_1px_6px_rgba(0,0,0,.7)] ${onHero ? "md:text-white/90 md:hover:text-white md:[text-shadow:0_1px_6px_rgba(0,0,0,.7)]" : ""}`;
  const active = { className: `!text-foreground dark:!text-white border-b-2 border-primary ${onHero ? "md:!text-white" : ""}` };
  return (
    // h-0 sticky shell: the bar floats over the page (transparent) instead of pushing content down.
    <header className="relative z-40 h-0">
      <div
        className={`absolute inset-x-0 top-0 transition-colors duration-300 ${
          scrolled || open ? "border-b bg-background/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="relative mx-auto max-w-6xl px-4 pb-2 pt-3 md:flex md:items-center md:gap-6 md:pb-3">
          <button
            onClick={() => setOpen((v) => !v)}
            className="absolute start-4 top-4 rounded-full border bg-card/90 text-foreground shadow-sm backdrop-blur hover:bg-card p-3 md:hidden"
            aria-label={open ? t("Close menu") : t("Open menu")}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link to="/" className="mx-auto flex w-fit justify-center md:order-1 md:mx-0 md:justify-start" aria-label="GameBoys home" onClick={() => setOpen(false)}>
            <img src="/gameboys-logo.png" alt="GameBoys — since 1992" className={`h-16 w-auto drop-shadow-lg md:h-24 ${onHero ? "md:pointer-events-none md:opacity-0" : ""}`} />
          </Link>
          <button
            onClick={toggle}
            className="absolute end-[4.5rem] top-[1.1rem] rounded-full border bg-card/90 text-foreground shadow-sm backdrop-blur hover:bg-card px-4 py-3 text-xs font-bold md:static md:order-4"
            aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
          >
            {lang === "ar" ? "EN" : "عربي"}
          </button>
          <Link to="/cart" className="absolute end-4 top-4 rounded-full border bg-card/90 text-foreground shadow-sm backdrop-blur hover:bg-card p-3 md:static md:order-5" aria-label={t("Cart")}>
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -end-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>
          <ThemeToggle className="hidden md:grid md:order-3" />
          <nav className="hidden justify-center gap-10 text-sm md:order-2 md:flex md:flex-1">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className={link} activeProps={active} activeOptions={{ exact: true }}>
                {t(n.label)}
              </Link>
            ))}
          </nav>
        </div>
        {open && (
          <nav className="flex flex-col items-center gap-1 border-t pb-4 pt-2 md:hidden">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={`${link} w-full py-3 text-center text-base`}
                activeProps={{ className: "!text-primary" }}
                activeOptions={{ exact: true }}
              >
                {t(n.label)}
              </Link>
            ))}
            <ThemeToggle withLabel className="mt-1 flex items-center gap-2 rounded-full border px-5 py-2 text-sm" />
          </nav>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
        <div>
          <img src="/gameboys-logo.png" alt="GameBoys" className="h-20 w-auto" />
          <p className="mt-3 text-sm text-muted-foreground">{t("Consoles, accessories & repairs since 1992.")}</p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p className="font-display uppercase text-foreground">{t("Visit us")}</p>
          <p className="mt-2">{t("Roxy, Cairo")}</p>
        </div>
        <div className="text-sm">
          <p className="font-display uppercase">{t("Order on WhatsApp")}</p>
          <a href={whatsappLink("Hello GameBoys!")} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-whatsapp">
            <MessageCircle className="h-4 w-4" /> <span dir="ltr">+20 106 511 8434</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function ProductModal({ p, open, onClose }: { p: Product; open: boolean; onClose: () => void }) {
  const { add } = useCart();
  const { t, price } = useI18n();
  const imgs = productImageList(p);
  const [idx, setIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) { onClose(); setIdx(0); setQty(1); setAdded(false); } }}>
      <DialogContent className="max-h-[92vh] w-full max-w-4xl gap-0 overflow-y-auto p-4 md:grid md:grid-cols-[1.1fr_1fr] md:gap-7 md:p-6 max-md:!bottom-0 max-md:!top-auto max-md:!translate-y-0 max-md:rounded-b-none">
        <div>
          <div className="aspect-square overflow-hidden rounded-xl bg-muted">
            <img src={imgs[Math.min(idx, imgs.length - 1)]} alt={t(p.name)} className="h-full w-full object-cover" />
          </div>
          {imgs.length > 1 && (
            <div className="mt-3 flex gap-2">
              {imgs.map((src, i) => (
                <button key={i} onClick={() => setIdx(i)} aria-label={`${t(p.name)} ${i + 1}`} className={`h-16 w-16 overflow-hidden rounded-lg border-2 md:h-[4.6rem] md:w-[4.6rem] ${i === idx ? "border-primary" : "border-border opacity-70 hover:opacity-100"}`}>
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="mt-4 md:mt-0">
          {p.oldPrice ? (
            <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">-{SALE_PERCENT}% {t("New Year Sale")}</span>
          ) : (
            p.tag && <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground">{t(p.tag)}</span>
          )}
          <DialogTitle className="mt-3 font-display text-xl uppercase leading-tight md:text-3xl">{t(displayName(p).title)}</DialogTitle>
          {displayName(p).sub && <p className="mt-1 text-sm text-muted-foreground">{t(displayName(p).sub!)}</p>}
          {p.price > 0 ? (
            <>
              <div className="mt-3">
                {p.oldPrice && <span className="block text-muted-foreground line-through">{price(p.oldPrice)}</span>}
                <span className={`font-display text-2xl md:text-3xl ${p.oldPrice ? "text-primary" : "text-accent"}`}>{price(p.price)}</span>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 font-bold">
                  <button aria-label={t("Less")} onClick={() => setQty(Math.max(1, qty - 1))} className="px-1">−</button>
                  <span className="w-5 text-center">{qty}</span>
                  <button aria-label={t("More")} onClick={() => setQty(qty + 1)} className="px-1">+</button>
                </div>
                <button
                  onClick={() => { for (let i = 0; i < qty; i++) add(p.id); setAdded(true); }}
                  className="btn flex-1 bg-primary py-3.5 text-primary-foreground"
                >
                  {added ? t("Added ✓") : t("Add to cart")}
                </button>
              </div>
              {added && <Link to="/cart" onClick={onClose} className="mt-3 block text-center text-sm text-accent underline">{t("View cart")}</Link>}
              <p className="mt-4 text-xs text-muted-foreground">{t("Cash on delivery · we confirm your order on WhatsApp")}</p>
            </>
          ) : (
            <>
              <p className="mt-3 font-display text-lg text-muted-foreground">{t("Ask for price")}</p>
              <a href={whatsappLink(`أهلاً جيم بويز! كام سعر ${p.name}؟`)} target="_blank" rel="noreferrer" className="btn mt-5 w-full bg-primary py-3.5 text-primary-foreground">{t("Ask")}</a>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const { t, price } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="group overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 hover:border-accent hover:shadow-glow-blue">
      <ProductModal p={p} open={open} onClose={() => setOpen(false)} />
      <div className="relative aspect-square cursor-pointer overflow-hidden" onClick={() => setOpen(true)}>
        <img src={productImage(p)} alt={t(p.name)} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {p.oldPrice ? (
          <span className="absolute start-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">-{SALE_PERCENT}%</span>
        ) : (
          p.tag && <span className="absolute start-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground">{t(p.tag)}</span>
        )}
        <span className="absolute end-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs">{t(p.category)}</span>
      </div>
      <div className="p-4">
        <h3 className="cursor-pointer text-base leading-tight" onClick={() => setOpen(true)}>{t(displayName(p).title)}</h3>
        {displayName(p).sub && <p className="mt-0.5 text-xs text-muted-foreground">{t(displayName(p).sub!)}</p>}
        <div className="mt-3 flex items-center justify-between">
          {p.price > 0 ? (
            <>
              {p.oldPrice ? (
                <span className="leading-tight">
                  <span className="block text-xs text-muted-foreground line-through">{price(p.oldPrice)}</span>
                  <span className="font-display text-primary">{price(p.price)}</span>
                </span>
              ) : (
                <span className="font-display text-accent">{price(p.price)}</span>
              )}
              <button onClick={() => add(p.id)} className="btn bg-primary px-4 py-2 text-xs text-primary-foreground">
                {t("Add")}
              </button>
            </>
          ) : (
            <>
              <span className="font-display text-sm text-muted-foreground">{t("Ask for price")}</span>
              <a href={whatsappLink(`أهلاً جيم بويز! كام سعر ${p.name}؟`)} target="_blank" rel="noreferrer" className="btn bg-primary px-4 py-2 text-xs text-primary-foreground">
                {t("Ask")}
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** Floating WhatsApp chat button, shown on every shop page. */
export function WhatsAppFab() {
  const { t } = useI18n();
  return (
    <a
      href={whatsappLink("Hello GameBoys!")}
      target="_blank"
      rel="noreferrer"
      aria-label={t("Chat with us on WhatsApp")}
      className="fixed bottom-5 end-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition-transform hover:scale-110"
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.56 4.19 1.61 6.01L4 29l8.1-1.58a12.02 12.02 0 0 0 3.94.66h.01C22.68 28.08 28 22.68 28 16.05 28 9.4 22.68 3 16.04 3Zm0 22.05h-.01c-1.2 0-2.38-.32-3.4-.93l-.24-.15-4.81.94.99-4.69-.16-.25a9.9 9.9 0 0 1-1.52-5.29c0-5.5 4.48-9.97 9.99-9.97 5.5 0 9.97 4.47 9.97 9.97 0 5.5-4.47 9.37-10.8 10.37Zm5.47-7.46c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
