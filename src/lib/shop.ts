import hero from "@/assets/hero.jpg";
import heroAr from "@/assets/hero-ar.webp";
import heroEn from "@/assets/hero-en.webp";
import heroMob from "@/assets/hero-mob.webp";
import controller from "@/assets/controller.jpg";
import accessories from "@/assets/accessories.jpg";
import repair from "@/assets/repair.jpg";

export const WHATSAPP_NUMBER = "201065118434";
export const CURRENCY = "EGP";

// Flat shipping fee in EGP. Set to the real courier price (0 = free shipping).
export const SHIPPING_FEE = 0;

export const GOVERNORATES = [
  "Cairo", "Giza", "Alexandria", "Qalyubia", "Sharqia", "Dakahlia", "Gharbia", "Monufia",
  "Beheira", "Kafr El Sheikh", "Damietta", "Port Said", "Ismailia", "Suez", "North Sinai",
  "South Sinai", "Fayoum", "Beni Suef", "Minya", "Assiut", "Sohag", "Qena", "Luxor",
  "Aswan", "Red Sea", "New Valley", "Matrouh",
] as const;

export const formatPrice = (n: number) => `${n.toLocaleString("en-US")} ${CURRENCY}`;

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export type Category = "PS5" | "PS4" | "Xbox" | "Handhelds" | "Accessories" | "Games";
export const CATEGORIES: Category[] = ["PS5", "PS4", "Xbox", "Handhelds", "Accessories", "Games"];

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  /** Public image URL, or "asset:hero|controller|accessories" for the built-in photos, or "". */
  image: string;
  tag?: string;
  active?: boolean;
  sort?: number;
  /** Set while a sale is on: the price before the discount. */
  oldPrice?: number;
};

/** New Year sale: 10% off everything except consoles. Change SALE_ENDS to extend or end it (Cairo time). */
export const SALE_PERCENT = 10;
export const SALE_ENDS = "2027-01-05T23:59:59+02:00";
export const saleActive = () => Date.now() <= new Date(SALE_ENDS).getTime();
const CONSOLE_IDS = ["ps5-disc", "ps5-digital", "ps4-slim", "xbox-x", "xbox-s"];
export const isConsole = (p: Product) =>
  p.category === "Handhelds" || CONSOLE_IDS.includes(p.id) || (/console/i.test(p.name) && !/controller|pad/i.test(p.name));
export const applySale = (products: Product[]): Product[] =>
  saleActive()
    ? products.map((p) =>
        p.price > 0 && !isConsole(p)
          ? { ...p, oldPrice: p.price, price: Math.round((p.price * (100 - SALE_PERCENT)) / 100) }
          : p,
      )
    : products;

const BUILT_IN: Record<string, string> = { hero, controller, accessories };
const CATEGORY_FALLBACK: Record<Category, string> = { PS5: hero, PS4: hero, Xbox: hero, Handhelds: accessories, Accessories: accessories, Games: controller };

/** The picture to show for a product (own upload > built-in photo > category default). */
const resolveImage = (img: string, category: Category) =>
  img.startsWith("asset:") ? (BUILT_IN[img.slice(6)] ?? CATEGORY_FALLBACK[category]) : img || CATEGORY_FALLBACK[category];

/** A product's photos are stored in `image`, several separated by "|". The first one is the main photo. */
export const productImageList = (p: Pick<Product, "image" | "category">): string[] => {
  const parts = p.image.split("|").map((x) => x.trim()).filter(Boolean);
  return (parts.length ? parts : [""]).map((x) => resolveImage(x, p.category));
};
export const productImage = (p: Pick<Product, "image" | "category">) => productImageList(p)[0]!;

// Starter catalog. Used to seed the database and as the local-dev fallback; the live shop reads products from Supabase.
export const SAMPLE_PRODUCTS: Product[] = [
  { id: "ps5-disc", name: "PlayStation 5 Console (Disc + Digital)", category: "PS5", price: 52000, image: "/products/ps5-disc.webp", tag: "Hot" },
  { id: "ps5-digital", name: "PlayStation 5 Digital Edition (Digital Only)", category: "PS5", price: 47000, image: "/products/ps5-digital.webp" },
  { id: "ps5-pad", name: "DualSense Wireless Controller – White", category: "PS5", price: 5100, image: "/products/ps5-pad.webp" },
  { id: "ps5-pad-red", name: "DualSense Wireless Controller – Cosmic Red", category: "PS5", price: 5100, image: "/products/ps5-pad-red.webp", active: false },
  { id: "ps4-slim", name: "PlayStation 4 Slim 500GB (Used)", category: "PS4", price: 11500, image: "/products/ps4-slim.webp", tag: "Used – checked" },
  { id: "ps4-pad", name: "DualShock 4 Controller – Black", category: "PS4", price: 1700, image: "/products/ps4-pad.webp" },
  { id: "ps4-pad-orange", name: "DualShock 4 Controller – Orange", category: "PS4", price: 1700, image: "/products/ps4-pad-orange.webp", active: false },
  { id: "xbox-x", name: "Xbox Series X", category: "Xbox", price: 65000, image: "/products/xbox-x.webp" },
  { id: "switch", name: "Nintendo Switch Console", category: "Handhelds", price: 28000, image: "/products/switch.webp", active: false },
  { id: "ps-portal", name: "PlayStation Portal Remote Player", category: "Handhelds", price: 29000, image: "/products/ps-portal.webp", active: false },
  { id: "psp", name: "Sony PSP Console + 30 Games + Memory Card", category: "Handhelds", price: 3500, image: "/products/psp.webp", active: false },
  { id: "r36s-black", name: "R36S Retro Handheld Console – Black", category: "Handhelds", price: 2300, image: "/products/r36s-black.webp", active: false },
  { id: "r36s-blue", name: "R36S Retro Handheld Console – Blue", category: "Handhelds", price: 2300, image: "/products/r36s-blue.webp", active: false },
  { id: "g29-wheel", name: "Logitech G29 Driving Force Racing Wheel", category: "Accessories", price: 0, image: "/products/g29-wheel.webp", active: false },
  { id: "g-shifter", name: "Logitech Driving Force Shifter", category: "Accessories", price: 0, image: "/products/g-shifter.webp", active: false },
  { id: "ctrl-kit", name: "Controller Accessories Kit", category: "Accessories", price: 0, image: "/products/ctrl-kit.webp", active: false },
  { id: "ps-backpack", name: "PlayStation-Style Backpack", category: "Accessories", price: 0, image: "/products/ps-backpack.webp", active: false },
  { id: "ps-plus-3m", name: "PlayStation Gift Card (US $10 / UAE $20 / UK £40)", category: "Games", price: 0, image: "/products/ps-plus-3m.webp", tag: "Digital card" },
  { id: "fc27-ps5", name: "EA SPORTS FC 27 (PS5 Disc)", category: "Games", price: 3900, image: "/products/fc27-ps5.webp", tag: "New" },
  { id: "cod-mw-ps5", name: "Call of Duty: Modern Warfare (PS5 Disc)", category: "Games", price: 3950, image: "/products/cod-mw-ps5.webp" },
  { id: "rayman-ps5", name: "Rayman Legends Retold (PS5 Disc)", category: "Games", price: 3400, image: "/products/rayman-ps5.webp" },
  { id: "xbox-s", name: "Xbox Series S", category: "Xbox", price: 17500, image: "asset:hero" },
  { id: "xbox-pad", name: "Xbox Wireless Controller", category: "Xbox", price: 3200, image: "asset:controller" },
  { id: "headset", name: "Gaming Headset", category: "Accessories", price: 1900, image: "asset:accessories" },
  { id: "dock", name: "Dual Controller Charging Dock", category: "Accessories", price: 850, image: "asset:accessories" },
  { id: "hdmi", name: "HDMI 2.1 Cable", category: "Accessories", price: 350, image: "asset:accessories" },
];

export const SERVICES = [
  { name: "Cleaning & thermal paste", from: 500, desc: "Deep dust cleaning, new thermal paste, quieter fans." },
  { name: "HDMI port replacement", from: 900, desc: "No picture? We replace damaged HDMI ports." },
  { name: "Controller repair", from: 300, desc: "Stick drift, buttons, charging port, battery." },
  { name: "Disc drive repair", from: 800, desc: "Discs not reading or ejecting." },
  { name: "Software & updates", from: 250, desc: "System errors, safe mode, storage upgrades." },
  { name: "Power & overheating", from: 700, desc: "Won't turn on, shuts down, blue light of death." },
];

export const repairImage = repair;
export const heroImage = hero;
export const heroImageAr = heroAr;
export const heroImageEn = heroEn;
export const heroImageMobile = heroMob;

/** Simple header name for controllers ("PS5 Controller") with the full name kept as the detail line. */
export function displayName(p: { id: string; name: string }): { title: string; sub?: string } {
  if (p.id.startsWith("ps5-pad")) return { title: "PS5 Controller", sub: p.name };
  if (p.id.startsWith("ps4-pad")) return { title: "PS4 Controller", sub: p.name };
  return { title: p.name };
}
