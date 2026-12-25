import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useState, type ChangeEvent, type ReactNode } from "react";
import { useCart } from "@/lib/cart";
import { checkoutSchema } from "@/lib/orders";
import { GOVERNORATES, SHIPPING_FEE, whatsappLink, displayName } from "@/lib/shop";
import { useI18n, arabicOrderMessage } from "@/lib/i18n";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — GameBoys" },
      { name: "description", content: "Complete your GameBoys order. Pay cash on delivery or by card." },
    ],
  }),
  component: Checkout,
});

type Form = { name: string; phone: string; email: string; governorate: string; address: string; notes: string };
const EMPTY: Form = { name: "", phone: "", email: "", governorate: "", address: "", notes: "" };
const input = "mt-1 w-full rounded-lg border bg-background px-4 py-3 outline-none focus:border-ring";

function Field({ label, error, children }: { label: string; error: string | undefined; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <label className="block">
      <span className="text-sm text-muted-foreground">{t(label)}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-destructive">{t(error)}</span>}
    </label>
  );
}

function Checkout() {
  const { lines, total } = useCart();
  const { t, price } = useI18n();
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: keyof Form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  if (!lines.length)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl uppercase">{t("Your cart is empty")}</h1>
        <Link to="/shop" className="btn mt-6 bg-primary text-primary-foreground">{t("Go shopping")}</Link>
      </div>
    );

  function submit() {
    const parsed = checkoutSchema.safeParse({
      ...form,
      payment: "cod",
      items: lines.map((l) => ({ id: l.id, qty: l.qty })),
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) {
        const k = String(i.path[0]);
        if (!errs[k]) errs[k] = i.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    const text = arabicOrderMessage(lines, total, SHIPPING_FEE, form);
    window.open(whatsappLink(text), "_blank", "noopener");
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-4xl uppercase">{t("Checkout")}</h1>
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_20rem]">
        <div className="space-y-4">
          <Field label="Full name" error={errors["name"]}>
            <input className={input} value={form.name} onChange={set("name")} autoComplete="name" />
          </Field>
          <Field label="Mobile number (we confirm your order on this number)" error={errors["phone"]}>
            <input className={input} value={form.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" placeholder="01012345678" />
          </Field>
          <Field label="Email (optional)" error={errors["email"]}>
            <input className={input} value={form.email} onChange={set("email")} type="email" autoComplete="email" />
          </Field>
          <Field label="Governorate" error={errors["governorate"]}>
            <select className={input} value={form.governorate} onChange={set("governorate")}>
              <option value="">{t("Choose…")}</option>
              {GOVERNORATES.map((g) => <option key={g} value={g}>{t(g)}</option>)}
            </select>
          </Field>
          <Field label="Full address (street, building, floor, landmark)" error={errors["address"]}>
            <textarea className={input} rows={3} value={form.address} onChange={set("address")} autoComplete="street-address" />
          </Field>
          <Field label="Notes (optional)" error={errors["notes"]}>
            <input className={input} value={form.notes} onChange={set("notes")} />
          </Field>

        </div>

        <aside className="h-fit rounded-xl border bg-card p-5">
          <h2 className="text-lg uppercase">{t("Your order")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {lines.map((l) => (
              <li key={l.id} className="flex justify-between gap-3">
                <span>{l.qty} × {t(displayName(l.product).title)}{displayName(l.product).sub ? ` (${t(displayName(l.product).sub!)})` : ""}</span>
                <span className="shrink-0">{price(l.qty * l.product.price)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 border-t pt-4 text-sm">
            <p className="flex justify-between"><span className="text-muted-foreground">{t("Subtotal")}</span>{price(total)}</p>
            <p className="flex justify-between"><span className="text-muted-foreground">{t("Shipping")}</span>{SHIPPING_FEE ? price(SHIPPING_FEE) : t("Not set yet")}</p>
            <p className="flex justify-between pt-2 font-display text-lg"><span>{t("Total")}</span><span className="text-primary">{price(total + SHIPPING_FEE)}</span></p>
          </div>
          <p className="mt-5 rounded-lg border border-whatsapp/40 bg-whatsapp/10 px-3 py-2 text-center text-sm font-semibold">{t("Send your order on WhatsApp so we can proceed with the payment.")}</p>
          <button onClick={submit} className="btn mt-3 w-full bg-whatsapp py-4 text-white">
            <MessageCircle className="h-5 w-5" /> {t("Send order on WhatsApp")}
          </button>
        </aside>
      </div>
    </div>
  );
}
