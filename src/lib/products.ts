import { Locale, translator, url, navigation } from "./site";
export const statusLabels = (l: Locale) => ({
  available: translator(l)("Available", "Tersedia"),
  beta: "Beta",
  development: translator(l)("In development", "Dalam pengembangan"),
  planned: translator(l)("Planned", "Direncanakan"),
  "early-access": translator(l)("Early access", "Akses awal"),
});
export type ProductStatus = keyof ReturnType<typeof statusLabels>;
export type FeatureStatus = "available" | "beta" | "planned" | "unverified";
export type Product = {
  id: number;
  slug: string;
  name: string;
  icon: "cow" | "bag" | "ai" | "finance";
  accentColor: string;
  visible: boolean;
  status: ProductStatus;
  websiteUrl?: string;
  repositoryUrl?: string;
  allowExternalLink: boolean;
  allowEarlyAccess: boolean;
  integrationStatus: FeatureStatus;
  category: string;
  short: string;
  description: string;
  tagline: string;
  problem: string;
  availableFeatures: string[];
  plannedFeatures: string[];
};
export function catalog(l: Locale): Product[] {
  const t = translator(l);
  const pos = url(process.env.NEXT_PUBLIC_FALA_POS_URL),
    ai = url(process.env.NEXT_PUBLIC_FALA_AI_URL);
  return [
    {
      id: 0,
      slug: "istanaqurban",
      name: "IstanaQurban",
      icon: "cow",
      accentColor: "#18794e",
      visible: true,
      status: "available",
      websiteUrl:
        url(process.env.NEXT_PUBLIC_ISTANAQURBAN_URL) ||
        "https://istanaqurban.com",
      allowExternalLink: true,
      allowEarlyAccess: true,
      integrationStatus: "unverified",
      category: t("Livestock management", "Manajemen ternak"),
      short: t(
        "Livestock and Qurban management.",
        "Pengelolaan ternak dan kurban.",
      ),
      tagline: t(
        "Every animal tracked. Every operation connected.",
        "Setiap ternak tercatat. Semua proses terhubung.",
      ),
      description: t(
        "IstanaQurban connects livestock procurement, individual identification, pricing, costs and reporting for Qurban businesses.",
        "IstanaQurban menghubungkan pengadaan ternak, identifikasi individu, penetapan harga, biaya, dan laporan usaha kurban.",
      ),
      problem: t(
        "When hundreds of animals arrive before Qurban, a misplaced receipt can change the margin on a sale. Record each purchase against one ear tag, add feed and transport costs, then scan the tag to check the selling price.",
        "Saat ratusan ternak datang menjelang kurban, satu nota yang hilang bisa mengubah perhitungan laba. Catat pembelian per nomor anting, masukkan biaya pakan dan angkut, lalu pindai anting untuk memeriksa harga jual.",
      ),
      availableFeatures: t(
        "Procurement and purchase records|Ear tags, barcode scanning and animal lookup|Purchase costs, cost of goods sold and sales pricing|Operational reports",
        "Pengadaan dan catatan pembelian|Anting, pemindaian kode batang, dan pencarian ternak|Biaya pembelian, HPP, dan harga jual|Laporan operasional",
      ).split("|"),
      plannedFeatures: t(
        "Separate workspaces, seasonal subscriptions and team roles|Branch management, sales commissions and customer payments|Financial analytics, delivery tracking and customer portal|Digital Qurban certificates, AI summaries, inventory and price guidance",
        "Ruang kerja terpisah, langganan musiman, dan peran tim|Pengelolaan cabang, komisi penjualan, dan pembayaran pelanggan|Analisis keuangan, pelacakan pengiriman, dan portal pelanggan|Sertifikat kurban digital, ringkasan AI, analisis stok dan harga",
      ).split("|"),
    },
    {
      id: 1,
      slug: "fala-pos",
      name: "Fala POS",
      icon: "bag",
      accentColor: "#315efb",
      visible: true,
      status: "development",
      websiteUrl: pos,
      allowExternalLink: !!pos,
      allowEarlyAccess: false,
      integrationStatus: "planned",
      category: t("Commerce management", "Manajemen perdagangan"),
      short: t(
        "Orders, customers, and payments.",
        "Pesanan, pelanggan, dan pembayaran.",
      ),
      tagline: t(
        "From order to payment, all in one place.",
        "Dari pesanan hingga pembayaran, semua di satu tempat.",
      ),
      description: t(
        "Manage personal shopping orders, customer payments, invoices, and business performance with an intelligent commerce platform built for growing sellers.",
        "Kelola pesanan jastip, pembayaran pelanggan, tagihan, dan kinerja usaha dalam satu platform untuk bisnis yang berkembang.",
      ),
      problem: t(
        "A single shopping trip can span dozens of chat threads and two currencies. Group requests by trip, match each purchase to its customer and see what is still owed after deposits.",
        "Satu perjalanan jastip bisa melibatkan puluhan percakapan dan dua mata uang. Kelompokkan pesanan berdasarkan perjalanan, cocokkan barang dengan pemesan, lalu periksa sisa tagihan setelah uang muka.",
      ),
      availableFeatures: [],
      plannedFeatures: t(
        "Customer orders, shopping trips, batches and products|Purchase costs, selling prices, currency conversion and jastip fees|Invoices, deposits, partial payments, confirmation and reconciliation|Payment reminders, refunds, shipping costs, delivery tracking and customer portal|Profit and revenue analytics with an AI business assistant",
        "Pesanan pelanggan, perjalanan, grup belanja, dan produk|Harga beli, harga jual, konversi mata uang, dan biaya jastip|Tagihan, uang muka, cicilan, konfirmasi, dan rekonsiliasi|Pengingat pembayaran, pengembalian dana, ongkir, pelacakan, dan portal pelanggan|Analisis laba dan pendapatan dengan asisten bisnis AI",
      ).split("|"),
    },
    {
      id: 2,
      slug: "fala-ai",
      name: "Fala AI",
      icon: "ai",
      accentColor: "#5145cd",
      visible: true,
      status: "development",
      websiteUrl: ai,
      repositoryUrl: url(process.env.NEXT_PUBLIC_FALA_AI_GITHUB_URL),
      allowExternalLink: !!ai,
      allowEarlyAccess: false,
      integrationStatus: "planned",
      category: t("Artificial intelligence", "Kecerdasan buatan"),
      short: t("Open-source AI research.", "Riset AI sumber terbuka."),
      tagline: t(
        "Research deeper. Discover what matters.",
        "Telusuri lebih dalam. Temukan yang penting.",
      ),
      description: t(
        "An AI research workspace that combines multi-provider web search, intelligent content extraction, and advanced reasoning to turn complex questions into source-backed insights.",
        "Ruang kerja riset AI yang menggabungkan pencarian web dari beberapa penyedia, ekstraksi konten, dan penalaran untuk menjawab pertanyaan rumit dengan sumber yang bisa ditelusuri.",
      ),
      problem: t(
        "Comparing sources across dozens of tabs makes it easy to lose the trail of evidence. Fala AI is designed to keep each conclusion connected to the passages behind it.",
        "Saat membandingkan puluhan tab, asal sebuah temuan mudah terlupakan. Fala AI dirancang agar setiap kesimpulan tetap terhubung dengan kutipan sumbernya.",
      ),
      availableFeatures: [],
      plannedFeatures: t(
        "Autonomous planning, query decomposition and multi-agent research|Web and semantic search, crawling and content extraction|Source comparison, credibility checks and inline citations|Multiple models, personal API keys, MCP and self-hosting|Open-source core, managed hosting, history, collections, Markdown and PDF export",
        "Perencanaan otomatis, penguraian pertanyaan, dan riset multiagen|Pencarian web dan semantik, penelusuran serta ekstraksi konten|Perbandingan sumber, pemeriksaan kredibilitas, dan sitasi dalam teks|Berbagai model, kunci API pribadi, MCP, dan hosting mandiri|Inti sumber terbuka, hosting terkelola, riwayat, koleksi, ekspor Markdown dan PDF",
      ).split("|"),
    },
    {
      id: 3,
      name: "Fala Finance",
      slug: "fala-finance",
      icon: "finance",
      accentColor: "#315efb",
      visible: false,
      status: "planned",
      allowExternalLink: false,
      allowEarlyAccess: false,
      integrationStatus: "planned",
      category: "",
      tagline: "",
      description: "",
      short: "",
      problem: "",
      availableFeatures: [],
      plannedFeatures: [],
    },
  ];
}
export const products = (l: Locale) => catalog(l).filter((p) => p.visible);
export const routes = (l: Locale) => [
  ...Object.keys(navigation(l)),
  ...products(l).map((p) => "products/" + p.slug),
];
