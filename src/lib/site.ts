export type Locale = "en" | "id";
export const locales: Locale[] = ["en", "id"];
export const translator = (l: Locale) => (en: string, id: string) =>
  l === "en" ? en : id;
export function url(v?: string) {
  if (!v) return;
  const u = new URL(v);
  if (
    u.username ||
    u.password ||
    !(
      u.protocol === "https:" ||
      (u.protocol === "http:" && u.hostname === "localhost")
    )
  )
    throw Error("Invalid public URL");
  return u.href.replace(/\/$/, "");
}
export const site =
  url(process.env.NEXT_PUBLIC_SITE_URL) || "https://falatech.net";
export const email =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@falatech.net";
if (!/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email))
  throw Error("Invalid contact address");
export const navigation = (l: Locale) => {
  const t = translator(l);
  return {
    "": "FalaTech",
    products: t("Products", "Produk"),
    "open-source": t("Open Source", "Sumber Terbuka"),
    about: t("About", "Tentang"),
    contact: t("Contact", "Kontak"),
    privacy: t("Privacy Policy", "Kebijakan Privasi"),
    terms: t("Terms of Service", "Ketentuan Layanan"),
  };
};
export const inquiries = (l: Locale) => {
  const t = translator(l);
  return {
    general: t("General inquiry", "Pertanyaan umum"),
    product: t("Product inquiry", "Informasi produk"),
    demo: t("Request a demo", "Minta demo"),
    early: t("Early access", "Akses awal"),
    subscription: t("Subscription interest", "Minat berlangganan"),
    partner: t("Technology partnership", "Kemitraan teknologi"),
    code: t("Open-source collaboration", "Kolaborasi sumber terbuka"),
  };
};
