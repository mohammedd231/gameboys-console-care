// Tiny i18n: English text is the key, Arabic is looked up in AR (missing = shows English).
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { CURRENCY, displayName } from "./shop";

export type Lang = "en" | "ar";
const KEY = "gb-lang";

const AR: Record<string, string> = {
  // nav / footer
  Home: "الرئيسية", Shop: "المتجر", Maintenance: "الصيانة", Contact: "اتصل بنا",
  "Open menu": "فتح القائمة", "Close menu": "إغلاق القائمة", Cart: "السلة",
  "Consoles, accessories & repairs since 1992.": "أجهزة وإكسسوارات وصيانة منذ 1992.",
  "Visit us": "زورونا", "Roxy, Cairo": "روكسي، القاهرة", "Order on WhatsApp": "اطلب عبر واتساب",
  "Chat with us on WhatsApp": "تواصل معنا عبر واتساب",
  // hero / home
  "Since 1992": "منذ 1992", "Level up": "ارتقِ", "your game": "بلعبتك",
  "PS5, PS4, Xbox, accessories and expert repairs — all in one shop.": "بلايستيشن 5 و4 وإكس بوكس وإكسسوارات وصيانة احترافية — كل شيء في مكان واحد.",
  "Shop now": "تسوق الآن", "Book a repair": "احجز صيانة",
  "Trusted since 1992": "موثوق منذ 1992", "Over 30 years serving gamers.": "أكثر من 30 عامًا في خدمة اللاعبين.",
  "Easy WhatsApp orders": "طلب سهل عبر واتساب", "Pick, send, we confirm.": "اختر وأرسل ونحن نؤكد.",
  "In-house repairs": "صيانة داخل المحل", "Consoles & controllers fixed fast.": "إصلاح سريع للأجهزة وأذرع التحكم.",
  Featured: "المنتجات المميزة", "View all →": "عرض الكل ←",
  "Console broken?": "جهازك بايظ؟", "We fix it.": "إحنا نصلحه.",
  "Overheating, HDMI, controller drift, disc drive — our technicians repair PlayStation and Xbox consoles.": "سخونة، منفذ HDMI، ذراع تحكم، قارئ الأسطوانات — فنيونا يصلحون أجهزة بلايستيشن وإكس بوكس.",
  "See repair services": "شاهد خدمات الصيانة",
  // categories / shop
  All: "الكل", Handhelds: "أجهزة محمولة", Accessories: "إكسسوارات", Games: "ألعاب", Xbox: "إكس بوكس", Add: "أضف", "New Year Sale": "عروض رأس السنة", "on everything except consoles": "على كل حاجة ماعدا الأجهزة", until: "لحد", "Shop the sale": "تسوق العروض",
  "On controllers, games and accessories. Consoles at their usual price.": "على الدراعات والألعاب والإكسسوارات. الأجهزة بسعرها العادي.",
  Proceed: "متابعة", "Add to cart": "أضف للسلة", "Added ✓": "اتضاف ✓", "View cart": "شوف السلة", "Cash on delivery · we confirm your order on WhatsApp": "الدفع كاش عند الاستلام · بنأكد معاك الطلب على واتساب", "Ask for price": "اسأل عن السعر", "Send order on WhatsApp": "ابعت الطلب على واتساب", "We confirm your order on WhatsApp. Pay cash on delivery.": "هنأكد معاك الطلب على واتساب. الدفع كاش عند الاستلام.", Ask: "اسأل",
  "Hot": "الأكثر طلبًا", "Used – checked": "مستعمل – مفحوص",
  // cart
  "Your cart is empty": "سلتك فارغة", "Go shopping": "تسوق الآن", Less: "أقل", More: "أكثر", Remove: "حذف",
  "Clear cart": "إفراغ السلة", "Total:": "الإجمالي:", Checkout: "إتمام الطلب", "Or order on WhatsApp": "أو اطلب عبر واتساب",
  // checkout
  "Full name": "الاسم بالكامل", "Mobile number (we confirm your order on this number)": "رقم الموبايل (نؤكد طلبك على هذا الرقم)",
  "Email (optional)": "البريد الإلكتروني (اختياري)", Governorate: "المحافظة", "Choose…": "اختر…",
  "Full address (street, building, floor, landmark)": "العنوان بالتفصيل (الشارع، العمارة، الدور، علامة مميزة)",
  "Notes (optional)": "ملاحظات (اختياري)", Payment: "الدفع",
  "Cash on delivery": "الدفع عند الاستلام", "Pay the courier. We call or message you to confirm first.": "ادفع للمندوب. نتصل بك أو نراسلك للتأكيد أولًا.",
  "Card or mobile wallet": "بطاقة أو محفظة إلكترونية", "Pay now on Paymob's secure page.": "ادفع الآن عبر صفحة Paymob الآمنة.",
  "Your order": "طلبك", Subtotal: "المجموع الفرعي", Shipping: "الشحن", Free: "مجاني", "Not set yet": "لم يحدد بعد", Total: "الإجمالي",
  "Placing order…": "جارٍ إرسال الطلب…", "Continue to payment": "المتابعة للدفع", "Place order": "تأكيد الطلب",
  "We couldn't place your order. Check your connection and try again, or order on WhatsApp.": "تعذر إرسال طلبك. تحقق من الاتصال وحاول مرة أخرى أو اطلب عبر واتساب.",
  "Enter your full name": "أدخل اسمك بالكامل", "Enter a valid Egyptian mobile number": "أدخل رقم موبايل مصري صحيح",
  "Enter a valid email": "أدخل بريدًا إلكترونيًا صحيحًا", "Choose your governorate": "اختر المحافظة",
  "Enter your full address": "أدخل العنوان بالتفصيل", "Your cart is empty.": "سلتك فارغة",
  // order page
  Thanks: "شكرًا", Order: "الطلب", "keep this page to check your order.": "احتفظ بهذه الصفحة لمتابعة طلبك.",
  "Courier tracking number:": "رقم تتبع الشحنة:", "Your card payment isn't complete yet.": "لم تكتمل عملية الدفع بالبطاقة بعد.",
  "Pay now": "ادفع الآن", "Opening…": "جارٍ الفتح…",
  "Couldn't open the payment page. Try again in a moment or message us on WhatsApp.": "تعذر فتح صفحة الدفع. حاول بعد قليل أو راسلنا على واتساب.",
  "Pay the courier on delivery.": "ادفع للمندوب عند الاستلام.", "Paid by card.": "تم الدفع بالبطاقة.", "Card payment pending.": "الدفع بالبطاقة قيد الانتظار.",
  "Delivery to": "التوصيل إلى", "Message us about this order": "راسلنا بخصوص هذا الطلب", "Keep shopping": "متابعة التسوق",
  "Order not found": "الطلب غير موجود", "Check the link, or message us on WhatsApp with your phone number.": "تحقق من الرابط أو راسلنا على واتساب مع رقم هاتفك.",
  "WhatsApp us": "راسلنا على واتساب", "This order is": "هذا الطلب",
  New: "جديد", Confirmed: "تم التأكيد", Shipped: "تم الشحن", Delivered: "تم التسليم", Cancelled: "ملغي", Returned: "مرتجع",
  // contact
  "Get in": "تواصل", touch: "معنا", Address: "العنوان", Phone: "الهاتف",
  "Roxy, Cairo (full address coming soon)": "روكسي، القاهرة (العنوان بالتفصيل قريبًا)", "Chat on WhatsApp": "تحدث معنا على واتساب",
  // maintenance
  "Repair": "صيانة", "& maintenance": "وإصلاح",
  "Bring your console back to life. Starting prices below — final price after inspection.": "أعد جهازك للحياة. الأسعار أدناه تبدأ من — والسعر النهائي بعد الفحص.",
  "Your name": "اسمك", "What's the problem?": "ما هي المشكلة؟", "Send on WhatsApp": "أرسل عبر واتساب",
  "From": "ابتداءً من",
  "Cleaning & thermal paste": "تنظيف ومعجون حراري", "Deep dust cleaning, new thermal paste, quieter fans.": "تنظيف عميق من الغبار ومعجون حراري جديد ومراوح أهدأ.",
  "HDMI port replacement": "تغيير منفذ HDMI", "No picture? We replace damaged HDMI ports.": "لا توجد صورة؟ نستبدل منافذ HDMI التالفة.",
  "Controller repair": "إصلاح ذراع التحكم", "Stick drift, buttons, charging port, battery.": "انحراف العصا، الأزرار، منفذ الشحن، البطارية.",
  "Disc drive repair": "إصلاح قارئ الأسطوانات", "Discs not reading or ejecting.": "الأسطوانات لا تُقرأ أو لا تخرج.",
  "Software & updates": "برامج وتحديثات", "System errors, safe mode, storage upgrades.": "أخطاء النظام، الوضع الآمن، ترقية التخزين.",
  "Power & overheating": "الطاقة والسخونة", "Won't turn on, shuts down, blue light of death.": "لا يعمل، ينطفئ، الضوء الأزرق.",
  "Other": "أخرى", Controller: "ذراع تحكم",
  "Dark mode": "الوضع الداكن", "Light mode": "الوضع الفاتح",
  // misc
  "Game over — page not found": "انتهت اللعبة — الصفحة غير موجودة", "Go home": "الرئيسية",
  // governorates
  Cairo: "القاهرة", Giza: "الجيزة", Alexandria: "الإسكندرية", Qalyubia: "القليوبية", Sharqia: "الشرقية", Dakahlia: "الدقهلية",
  Gharbia: "الغربية", Monufia: "المنوفية", Beheira: "البحيرة", "Kafr El Sheikh": "كفر الشيخ", Damietta: "دمياط", "Port Said": "بورسعيد",
  Ismailia: "الإسماعيلية", Suez: "السويس", "North Sinai": "شمال سيناء", "South Sinai": "جنوب سيناء", Fayoum: "الفيوم",
  "Beni Suef": "بني سويف", Minya: "المنيا", Assiut: "أسيوط", Sohag: "سوهاج", Qena: "قنا", Luxor: "الأقصر", Aswan: "أسوان",
  "Red Sea": "البحر الأحمر", "New Valley": "الوادي الجديد", Matrouh: "مطروح",
  // product names (sample catalog)
  "PlayStation 5 Console (Disc)": "جهاز بلايستيشن 5 (بقارئ أسطوانات)", "PlayStation 5 Digital Edition": "بلايستيشن 5 النسخة الرقمية",
  "DualSense Wireless Controller": "ذراع تحكم DualSense لاسلكي", "PlayStation 4 Slim 1TB": "بلايستيشن 4 سليم 1 تيرا",
  "PS5 Controller": "ذراع تحكم PS5", "Send your order on WhatsApp so we can proceed with the payment.": "ابعت طلبك على واتساب عشان نكمل معاك الدفع.", "PlayStation 4 Slim 500GB (Used)": "بلايستيشن 4 سليم 500 جيجا (مستعمل)", "Sony PSP Console + 30 Games + Memory Card": "جهاز سوني PSP + 30 لعبة + كارت ميموري", "Marvel's Spider-Man 2 (PS5 Disc)": "Marvel's Spider-Man 2 (أسطوانة PS5)", "Minecraft (PS5 Disc)": "ماينكرافت (أسطوانة PS5)", "PlayStation Gift Card (US $10 / UAE $20 / UK £40)": "كارت بلايستيشن (أمريكي 10$ / إماراتي 20$ / بريطاني 40£)", "Digital card": "كارت رقمي", "PS4 Controller": "ذراع تحكم PS4", "DualShock 4 Controller": "ذراع تحكم DualShock 4", "Xbox Series X": "إكس بوكس سيريس إكس", "Xbox Series S": "إكس بوكس سيريس إس",
  "Xbox Wireless Controller": "ذراع تحكم إكس بوكس لاسلكي", "Gaming Headset": "سماعة ألعاب", "Dual Controller Charging Dock": "قاعدة شحن لذراعين",
  "HDMI 2.1 Cable": "كابل HDMI 2.1",
};

/** Order message for WhatsApp: always Egyptian Arabic, product names stay as they are. */
export function arabicOrderMessage(
  lines: { qty: number; product: { name: string; price: number } }[],
  total: number,
  shipping: number,
  customer?: { name: string; phone: string; email?: string; governorate: string; address: string; notes?: string },
) {
  const egp = (n: number) => `${n.toLocaleString("en-US")} ج.م`;
  return (
    `أهلاً جيم بويز! عايز أطلب:\n` +
    lines.map((l) => `• ${l.qty} × ${displayName(l.product).title}${displayName(l.product).sub ? ` (${displayName(l.product).sub})` : ""} — ${egp(l.qty * l.product.price)}`).join("\n") +
    `\n\nالمجموع: ${egp(total)}` +
    `\nالشحن: ${shipping ? egp(shipping) : "لم يحدد بعد"}` +
    `\nالإجمالي: ${egp(total + shipping)}` +
    (customer
      ? `\n\nالاسم: ${customer.name}\nالموبايل: ${customer.phone}` +
        (customer.email ? `\nالإيميل: ${customer.email}` : "") +
        `\nالمحافظة: ${AR[customer.governorate] ?? customer.governorate}\nالعنوان: ${customer.address}` +
        (customer.notes ? `\nملاحظات: ${customer.notes}` : "")
      : "")
  );
}

type Ctx = { lang: Lang; t: (s: string) => string; price: (n: number) => string; toggle: () => void; dir: "ltr" | "rtl" };
const I18n = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "ar") setLang("ar");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const value: Ctx = {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    t: (s) => (lang === "ar" ? (AR[s] ?? s) : s),
    price: (n) => `${n.toLocaleString("en-US")} ${lang === "ar" ? "ج.م" : CURRENCY}`,
    toggle: () => {
      const next: Lang = lang === "ar" ? "en" : "ar";
      setLang(next);
      try {
        localStorage.setItem(KEY, next);
      } catch {}
    },
  };
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}

export function useI18n() {
  const c = useContext(I18n);
  if (!c) throw new Error("useI18n outside LangProvider");
  return c;
}
