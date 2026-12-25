import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { productImage, displayName, SALE_PERCENT } from "@/lib/shop";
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
  const { lines, total, setQty, clear } = useCart();
  const { t, price } = useI18n();
  const [selId, setSelId] = useState<string | null>(null);
  if (!lines.length)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl uppercase">{t("Your cart is empty")}</h1>
        <Link to="/shop" className="btn mt-6 bg-primary text-primary-foreground">{t("Go shopping")}</Link>
      </div>
    );
  const l = lines.find((x) => x.id === selId) ?? lines[0]!;
  const p = l.product;
  const dn = displayName(p);
  const count = lines.reduce((a, x) => a + x.qty, 0);
  const summary = (
    <>
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-muted-foreground">{t("Total:")} <span className="text-xs">({count})</span></span>
        <span className="font-display text-2xl text-primary md:text-3xl">{price(total)}</span>
      </div>
      <Link to="/checkout" className="btn mt-3 w-full bg-primary py-4 text-primary-foreground">{t("Proceed")}</Link>
    </>
  );
  return (
    <div className="mx-auto max-w-5xl px-4 pb-44 pt-8 md:pb-12 md:pt-12">
      <h1 className="text-3xl uppercase md:text-4xl">{t("Cart")}</h1>
      <div className="mt-5 grid gap-5 md:mt-6 md:grid-cols-[1.1fr_1fr] md:gap-8">
        <div>
          <div className="relative aspect-[1/0.85] overflow-hidden rounded-2xl bg-muted md:aspect-square">
            <img src={productImage(p)} alt={t(p.name)} className="h-full w-full object-cover" />
            {p.oldPrice && <span className="absolute start-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">-{SALE_PERCENT}%</span>}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {lines.map((x) => (
              <button
                key={x.id}
                onClick={() => setSelId(x.id)}
                aria-label={t(displayName(x.product).title)}
                className={`relative h-16 w-16 overflow-hidden rounded-lg border-2 md:h-[4.6rem] md:w-[4.6rem] ${x.id === l.id ? "border-primary" : "border-border opacity-70 hover:opacity-100"}`}
              >
                <img src={productImage(x.product)} alt="" className="h-full w-full object-cover" />
                {x.qty > 1 && <span className="absolute bottom-0.5 end-0.5 rounded-full bg-background/90 px-1.5 text-[10px] font-bold">×{x.qty}</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          {p.oldPrice ? (
            <span className="inline-block self-start rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">-{SALE_PERCENT}% {t("New Year Sale")}</span>
          ) : (
            p.tag && <span className="inline-block self-start rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground">{t(p.tag)}</span>
          )}
          <h2 className="mt-3 font-display text-xl uppercase leading-tight md:text-3xl">{t(dn.title)}</h2>
          {dn.sub && <p className="mt-1 text-sm text-muted-foreground">{t(dn.sub)}</p>}
          <div className="mt-3 flex items-baseline gap-3 md:block">
            <span className={`font-display text-2xl md:text-3xl ${p.oldPrice ? "text-primary" : "text-accent"}`}>{price(p.price)}</span>
            {p.oldPrice && <span className="text-sm text-muted-foreground line-through md:block md:text-base">{price(p.oldPrice)}</span>}
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 font-bold">
              <button aria-label={t("Less")} onClick={() => setQty(l.id, l.qty - 1)} className="px-1">−</button>
              <span className="w-5 text-center">{l.qty}</span>
              <button aria-label={t("More")} onClick={() => setQty(l.id, l.qty + 1)} className="px-1">+</button>
            </div>
            <button onClick={() => { setQty(l.id, 0); setSelId(null); }} className="btn flex-1 border border-border bg-transparent py-3 text-muted-foreground hover:text-primary">
              <Trash2 className="h-4 w-4" /> {t("Remove")}
            </button>
          </div>
          {l.qty > 1 && <p className="mt-3 text-sm text-muted-foreground">{l.qty} × {price(p.price)} = <span className="font-bold text-foreground">{price(l.qty * p.price)}</span></p>}
          <div className="mt-8 hidden rounded-2xl border bg-card p-5 md:block">
            {summary}
            <button onClick={clear} className="mt-3 w-full text-center text-sm text-muted-foreground hover:text-primary">{t("Clear cart")}</button>
          </div>
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-[60] border-t bg-background/95 px-4 pb-4 pt-3 backdrop-blur md:hidden">{summary}</div>
    </div>
  );
}
