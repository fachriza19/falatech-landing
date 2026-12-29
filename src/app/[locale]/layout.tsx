import "../global.css";
import localFont from "next/font/local";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Providers, Switches } from "@/components/Nav";
import { Brand } from "@/components/Brand";
import { email, locales, navigation, site, translator } from "@/lib/site";
import { products } from "@/lib/products";
const sans = localFont({
  src: "../../fonts/Geist-Variable.woff2",
  variable: "--sans",
  weight: "100 900",
});
const mono = localFont({
  src: "../../fonts/GeistMono-Variable.woff2",
  variable: "--mono",
  weight: "100 900",
  preload: false,
});
export const metadata = {
  metadataBase: new URL(site),
  icons: { icon: "/favicon.svg", apple: "/apple.png" },
};
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locales.find((v) => v === locale);
  if (!l) notFound();
  const nav = navigation(l),
    t = translator(l);
  return (
    <html
      lang={l}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={sans.variable + " " + mono.variable}
    >
      <body>
        <Providers>
          <a className="skip" href="#main">
            {t("Skip to content", "Lewati ke konten")}
          </a>
          <Header l={l} />
          <main id="main">{children}</main>
          <footer className="wrap">
            <div className="foot">
              <div>
                <Link href={"/" + l}>
                  <Brand />
                </Link>
                <p>
                  {t(
                    "Independent technology company based in Indonesia.",
                    "Perusahaan teknologi independen yang berbasis di Indonesia.",
                  )}
                </p>
                <a href={"mailto:" + email}>{email}</a>
              </div>
              <div>
                <b>{nav.products}</b>
                {products(l).map((p) => (
                  <Link key={p.id} href={"/" + l + "/products/" + p.slug}>
                    {p.name}
                  </Link>
                ))}
              </div>
              <div>
                <b>{t("Company", "Perusahaan")}</b>
                {Object.entries(nav)
                  .slice(2, 5)
                  .map(([k, v]) => (
                    <Link key={k} href={"/" + l + "/" + k}>
                      {v}
                    </Link>
                  ))}
              </div>
              <div>
                <b>{t("Legal", "Ketentuan")}</b>
                <Link href={"/" + l + "/privacy"}>{nav.privacy}</Link>
                <Link href={"/" + l + "/terms"}>{nav.terms}</Link>
              </div>
            </div>
            <div className="bottom flex justify-between items-center">
              <small>© {new Date().getFullYear()} FalaTech</small>
              <Switches l={l} />
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
