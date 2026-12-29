import { notFound } from "next/navigation";
import { site, locales, navigation, translator } from "@/lib/site";
import { products, routes } from "@/lib/products";
import {
  About,
  Ecosystem,
  Home,
  Legal,
  Open,
  ProductPage,
} from "@/components/Sections";
import { Contact } from "@/components/Contact";
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) =>
    routes(locale).map((k) => ({ locale, path: k ? k.split("/") : [] })),
  );
}
type Props = { params: Promise<{ locale: string; path?: string[] }> };
async function read({ params }: Props) {
  const { locale, path = [] } = await params;
  const l = locales.find((v) => v === locale);
  if (!l) notFound();
  const key = path.join("/"),
    nav = navigation(l),
    p = products(l).find((p) => "products/" + p.slug === key);
  const name = p?.name || nav[key as keyof typeof nav],
    t = translator(l);
  if (!name || !routes(l).includes(key)) notFound();
  const description =
    p?.description ||
    (
      {
        "": t(
          "Discover FalaTech's intelligent software for livestock management, personal shopping, business automation, and open-source AI research.",
          "Temukan perangkat lunak FalaTech untuk peternakan, jastip, otomatisasi bisnis, dan riset AI sumber terbuka.",
        ),
        products: t(
          "Explore interactive previews of IstanaQurban, Fala POS and Fala AI.",
          "Coba demo interaktif IstanaQurban, Fala POS, dan Fala AI.",
        ),
        about: t(
          "Meet the independent Indonesian software company behind IstanaQurban, Fala POS and Fala AI.",
          "Kenali perusahaan teknologi independen Indonesia di balik IstanaQurban, Fala POS, dan Fala AI.",
        ),
        "open-source": t(
          "Explore the plans for self-hosted research with Fala AI.",
          "Jelajahi rencana riset dengan hosting mandiri bersama Fala AI.",
        ),
        contact: t(
          "Ask FalaTech about product demos, early access or partnerships.",
          "Hubungi FalaTech untuk demo produk, akses awal, atau kemitraan.",
        ),
        privacy: t(
          "How FalaTech handles website data and contact requests.",
          "Cara FalaTech mengelola data situs dan pesan kontak.",
        ),
        terms: t(
          "Terms for FalaTech website visitors and demo users.",
          "Ketentuan bagi pengunjung situs dan pengguna demo FalaTech.",
        ),
      } as Record<string, string>
    )[key];
  const link = (lang: string) => site + "/" + lang + (key ? "/" + key : "");
  return { l, p, key, name, description, link, nav, t };
}
export async function generateMetadata(props: Props) {
  const { l, key, name, description, link, t } = await read(props);
  const title = key
    ? name + " — FalaTech"
    : t(
        "FalaTech — AI-Powered Business Software",
        "FalaTech — Perangkat Lunak Bisnis Berbasis AI",
      );
  const images = [site + "/og-" + l + ".png"];
  return {
    title,
    description,
    alternates: {
      canonical: link(l),
      languages: { en: link("en"), id: link("id"), "x-default": link("en") },
    },
    openGraph: {
      title,
      description,
      url: link(l),
      locale: l === "en" ? "en_US" : "id_ID",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export default async function Page(props: Props) {
  const { l, p, key, name, link, description, nav } = await read(props);
  const pages = {
    "": <Home l={l} />,
    products: <Ecosystem l={l} standalone />,
    about: <About l={l} />,
    "open-source": <Open standalone l={l} />,
    contact: <Contact l={l} />,
    terms: <Legal l={l} privacy={false} />,
    privacy: <Legal privacy l={l} />,
  };
  const crumbs = [
    ["FalaTech", site + "/" + l],
    ...(p ? [[nav.products, site + "/" + l + "/products"]] : []),
    ...(key ? [[name, link(l)]] : []),
  ];
  const graph = [
    {
      "@type": "Organization",
      name: "FalaTech",
      url: site,
      logo: site + "/apple.png",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, item], i) => ({
        "@type": "ListItem",
        name,
        item,
        position: i + 1,
      })),
    },
    ...(p
      ? [
          {
            "@type": "SoftwareApplication",
            name,
            url: link(l),
            description,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
          },
        ]
      : []),
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }).replace(/</g, "\\u003c"),
        }}
      />
      {p ? <ProductPage l={l} p={p} /> : pages[key as keyof typeof pages]}
    </>
  );
}
