import { createFileRoute, Link } from "@tanstack/react-router";
import { Wrench, Truck, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { CATEGORIES, heroImageAr, heroImageEn, heroImageMobile, repairImage, saleActive, SALE_PERCENT } from "@/lib/shop";
import { useProducts } from "@/lib/cart";
import { ProductCard } from "@/components/Layout";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GameBoys — PS5, PS4 & Xbox Shop and Repairs" },
      { name: "description", content: "Buy PS5, PS4, Xbox consoles, controllers and accessories, and book console repairs at GameBoys, since 1992." },
      { property: "og:title", content: "GameBoys — PS5, PS4 & Xbox Shop and Repairs" },
      { property: "og:description", content: "Consoles, accessories, games and maintenance. Order easily on WhatsApp." },
    ],
  }),
  component: Index,
});

function Index() {
  const PRODUCTS = useProducts();
  const { t, lang } = useI18n();
  const ar = lang === "ar";
  const [sale, setSale] = useState(false);
  useEffect(() => setSale(saleActive()), []);
  return (
    <>
      <section className="relative overflow-hidden bg-[#0b0f2a] [container-type:inline-size]">
        <picture>
          <source media="(max-width: 767px)" srcSet={heroImageMobile} />
          <img
            src={ar ? heroImageAr : heroImageEn}
            alt="GameBoys — consoles, games and repairs since 1992"
            width={2000}
            height={1125}
            className="block h-auto w-full max-md:aspect-[1000/2226] max-md:object-cover max-md:object-top md:aspect-video md:object-cover"
          />
        </picture>
        {/* Mobile: text sits in the empty top part of the picture. Desktop: under the logo, on the picture's empty side. */}
        <div
          className={`absolute inset-x-0 top-[29vw] px-[7vw] text-center text-white [text-shadow:0_2px_14px_rgba(0,0,0,.55)] md:top-[24.5cqw] md:w-[21.5cqw] md:px-0 ${
            ar ? "md:inset-x-auto md:right-[4.6cqw] md:text-right" : "md:inset-x-auto md:left-[6cqw] md:text-left"
          }`}
        >
          {sale ? (
            <>
              <h1 className="text-[9.5vw] uppercase leading-[1.1] md:text-[2.7cqw]">{t("New Year Sale")}</h1>
              <span className="mt-[2vw] inline-block -rotate-3 rounded-xl bg-[#ffd21f] px-[4vw] py-[1vw] font-display text-[8vw] uppercase text-[#0b0f2a] shadow-xl [text-shadow:none] md:mt-[.9cqw] md:px-[1.1cqw] md:py-[.4cqw] md:text-[3.1cqw]">
                {ar ? `خصم ${SALE_PERCENT}%` : `-${SALE_PERCENT}% OFF`}
              </span>
              <p className="mt-[3vw] text-[3.9vw] leading-relaxed text-white/95 md:mt-[1.1cqw] md:text-[1.12cqw] md:leading-[1.65]">
                {t("On controllers, games and accessories. Consoles at their usual price.")}
              </p>
            </>
          ) : (
            <>
              <h1 className="text-[9.5vw] uppercase leading-[1.15] md:text-[2.7cqw]">
                {t("Level up")} <span className="block text-[#ff5a4d]">{t("your game")}</span>
              </h1>
              <p className="mt-[2.5vw] text-[3.9vw] leading-relaxed text-white/95 md:mt-[1.1cqw] md:text-[1.12cqw] md:leading-[1.65]">
                {t("PS5, PS4, Xbox, accessories and expert repairs — all in one shop.")}
              </p>
            </>
          )}
          <div className="mt-[4vw] flex flex-wrap justify-center gap-[2.5vw] md:mt-[1.6cqw] md:justify-start md:gap-[.7cqw]">
            <Link to="/shop" className="btn bg-primary text-primary-foreground shadow-glow-red max-md:!px-[5vw] max-md:!py-[2.8vw] max-md:!text-[3.4vw] md:!px-[1.5cqw] md:!py-[.75cqw] md:!text-[1.02cqw]">{sale ? t("Shop the sale") : t("Shop now")}</Link>
            <Link to="/maintenance" className="btn border border-accent bg-[rgba(10,14,40,.45)] text-white max-md:!px-[5vw] max-md:!py-[2.8vw] max-md:!text-[3.4vw] md:!px-[1.5cqw] md:!py-[.75cqw] md:!text-[1.02cqw]">{t("Book a repair")}</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
        {[
          { icon: ShieldCheck, t: "Trusted since 1992", d: "Over 30 years serving gamers." },
          { icon: Truck, t: "Easy WhatsApp orders", d: "Pick, send, we confirm." },
          { icon: Wrench, t: "In-house repairs", d: "Consoles & controllers fixed fast." },
        ].map(({ icon: I, t: ti, d }) => (
          <div key={ti} className="flex items-center gap-4 rounded-xl border bg-card p-5">
            <I className="h-8 w-8 text-primary" />
            <div>
              <p className="font-display text-sm uppercase">{t(ti)}</p>
              <p className="text-sm text-muted-foreground">{t(d)}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link key={c} to="/shop" search={{ category: c }} className="rounded-full border px-5 py-2 font-display text-sm uppercase hover:border-primary hover:text-primary">
              {t(c)}
            </Link>
          ))}
        </div>
        <div className="mt-8 flex items-end justify-between">
          <h2 className="text-3xl uppercase">{t("Featured")}</h2>
          <Link to="/shop" className="text-sm text-accent hover:underline">{t("View all →")}</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {PRODUCTS.slice(0, 8).map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid overflow-hidden rounded-2xl border bg-card md:grid-cols-2">
          <img src={repairImage} alt="Technician repairing a console" loading="lazy" width={1200} height={800} className="h-full w-full object-cover" />
          <div className="p-8 md:p-12">
            <h2 className="text-3xl uppercase">{t("Console broken?")} <span className="text-primary">{t("We fix it.")}</span></h2>
            <p className="mt-4 text-muted-foreground">{t("Overheating, HDMI, controller drift, disc drive — our technicians repair PlayStation and Xbox consoles.")}</p>
            <Link to="/maintenance" className="btn mt-6 bg-accent text-accent-foreground shadow-glow-blue">{t("See repair services")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
