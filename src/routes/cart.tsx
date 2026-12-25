import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { productImage, displayName } from "@/lib/shop";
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
      <div className="mt-6 divide-y rounded-xl border bg-card">
        {lines.map((l) => (
          <div key={l.id} className="flex gap-4 p-4 md:gap-6 md:p-5">
            <img src={productImage(l.product)} alt={t(l.product.name)} className="aspect-square w-28 shrink-0 rounded-xl object-cover sm:w-36 md:w-48" />
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-display text-sm uppercase leading-tight sm:text-base md:text-xl">{t(displayName(l.product).title)}</p>
                  {displayName(l.product).sub && <p className="mt-0.5 text-xs text-muted-foreground">{t(displayName(l.product).sub!)}</p>}
                </div>
                <button aria-label={t("Remove")} onClick={() => setQty(l.id, 0)} className="shrink-0 p-1 text-muted-foreground hover:text-primary"><Trash2 className="h-5 w-5" /></button>
              </div>
              <div className="mt-2 leading-tight">
                {l.product.oldPrice && <span className="block text-xs text-muted-foreground line-through">{price(l.product.oldPrice)}</span>}
                <span className={`font-display text-base md:text-xl ${l.product.oldPrice ? "text-primary" : "text-accent"}`}>{price(l.product.price)}</span>
              </div>
              <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                <div className="flex items-center gap-2">
                  <button aria-label={t("Less")} onClick={() => setQty(l.id, l.qty - 1)} className="rounded-md bg-secondary p-2"><Minus className="h-4 w-4" /></button>
                  <span className="w-6 text-center font-bold">{l.qty}</span>
                  <button aria-label={t("More")} onClick={() => setQty(l.id, l.qty + 1)} className="rounded-md bg-secondary p-2"><Plus className="h-4 w-4" /></button>
                </div>
                {l.qty > 1 && <span className="text-sm text-muted-foreground">{price(l.qty * l.product.price)}</span>}
              </div>
            </div>
          </div>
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
