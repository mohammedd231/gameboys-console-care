import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { productImageList, displayName, SALE_PERCENT } from "@/lib/shop";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — GameBoys" },
      { name: "description", content: "Review your GameBoys cart and check out." },
      { property: "og:title", content: "Your Cart — GameBoys" },
      { property: "og:description", content: "Send your order to GameBoys on WhatsApp." },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { lines, total, clear } = useCart();
  const { t, price } = useI18n();
  if (!lines.length)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl uppercase">{t("Your cart is empty")}</h1>
        <Link to="/shop" className="btn mt-6 bg-primary text-primary-foreground">{t("Go shopping")}</Link>
      </div>
    );
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl uppercase">{t("Cart")}</h1>
      <div className="mt-6 space-y-5">
        {lines.map((l) => (
          <CartItem key={l.id} l={l} />
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <button onClick={clear} className="text-sm text-muted-foreground hover:text-primary">{t("Clear cart")}</button>
        <p className="font-display text-2xl">{t("Total:")} <span className="text-primary">{price(total)}</span></p>
      </div>
      <Link to="/checkout" className="btn mt-6 w-full bg-primary py-4 text-primary-foreground">
        {t("Proceed")}
      </Link>
    </div>
  );
}

function CartItem({ l }: { l: ReturnType<typeof useCart>["lines"][number] }) {
  const { setQty } = useCart();
  const { t, price } = useI18n();
  const p = l.product;
  const imgs = productImageList(p);
  const [idx, setIdx] = useState(0);
  const dn = displayName(p);
  return (
    <div className="grid gap-4 rounded-2xl border bg-card p-4 md:grid-cols-[1.1fr_1fr] md:gap-7 md:p-6">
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
      <div className="flex flex-col">
        {p.oldPrice ? (
          <span className="inline-block self-start rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">-{SALE_PERCENT}% {t("New Year Sale")}</span>
        ) : (
          p.tag && <span className="inline-block self-start rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground">{t(p.tag)}</span>
        )}
        <h2 className="mt-3 font-display text-xl uppercase leading-tight md:text-3xl">{t(dn.title)}</h2>
        {dn.sub && <p className="mt-1 text-sm text-muted-foreground">{t(dn.sub)}</p>}
        <div className="mt-3">
          {p.oldPrice && <span className="block text-muted-foreground line-through">{price(p.oldPrice)}</span>}
          <span className={`font-display text-2xl md:text-3xl ${p.oldPrice ? "text-primary" : "text-accent"}`}>{price(p.price)}</span>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <div className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 font-bold">
            <button aria-label={t("Less")} onClick={() => setQty(l.id, l.qty - 1)} className="px-1">−</button>
            <span className="w-5 text-center">{l.qty}</span>
            <button aria-label={t("More")} onClick={() => setQty(l.id, l.qty + 1)} className="px-1">+</button>
          </div>
          <button onClick={() => setQty(l.id, 0)} className="btn flex-1 border border-border bg-transparent py-3 text-muted-foreground hover:text-primary">
            <Trash2 className="h-4 w-4" /> {t("Remove")}
          </button>
        </div>
        {l.qty > 1 && <p className="mt-4 text-sm text-muted-foreground">{l.qty} × {price(p.price)} = <span className="font-bold text-foreground">{price(l.qty * p.price)}</span></p>}
      </div>
    </div>
  );
}
