import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ArrowDown, Plus } from "lucide-react";
import { translator, navigation, email, inquiries } from "@/lib/site";
import { products, Product, statusLabels } from "@/lib/products";
import { Icon } from "./Brand";
import { Dashboard, Showcase } from "./Dashboard";
import { Intelligence } from "./Assistant";
import { Pipeline } from "./Pipeline";
import { Scanner, Jastip, Local } from "./Workflow";
type Detail = Local & { p: Product };
export function Home({ l }: Local) {
  const t = translator(l);
  return (
    <>
      <div className="hero">
        <div className="intro">
          <div className="origin">
            <i />
            {t(
              "Independent technology company",
              "Perusahaan teknologi independen",
            )}
            <span>·</span>Indonesia
          </div>
          <h1>
            {t("Intelligent software", "Perangkat lunak cerdas")} <br />
            {t("for real-world businesses", "untuk bisnis nyata")}
            <em>.</em>
          </h1>
          <p>
            {t(
              "From livestock management and personal shopping to AI-powered research, we build software that simplifies complex work.",
              "Dari pengelolaan ternak dan jastip hingga riset berbasis AI, kami membuat perangkat lunak yang menyederhanakan pekerjaan rumit.",
            )}
          </p>
          <div className="actions justify-center">
            <a className="btn fill" href="#products">
              {t("Explore our products", "Jelajahi produk kami")}
              <ArrowDown />
            </a>
            <Link className="btn" href={"/" + l + "/about"}>
              {t("About FalaTech", "Tentang FalaTech")}
            </Link>
          </div>
        </div>
        <Showcase l={l} />
      </div>
      <Ecosystem l={l} />
      <Intelligence l={l} />
      <Technology l={l} />
      <Call l={l} />
    </>
  );
}
function Identity({ p, l }: Detail) {
  return (
    <div className="identity">
      <Icon p={p} />
      {p.name}
      <small>{statusLabels(l)[p.status]}</small>
    </div>
  );
}
function Features({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((v) => (
        <li key={v}>
          <Check size={16} />
          {v}
        </li>
      ))}
    </ul>
  );
}
function Flow({ l, p }: Detail) {
  return p.id === 0 ? (
    <Scanner l={l} />
  ) : p.id === 1 ? (
    <Jastip l={l} />
  ) : (
    <Pipeline l={l} />
  );
}
function flowTitle({ l, p }: Detail) {
  const t = translator(l);
  return [
    t(
      "From ear tag to complete animal history.",
      "Dari anting ke riwayat lengkap ternak.",
    ),
    t(
      "One shopping trip, from request to delivery.",
      "Satu perjalanan, dari pesanan hingga pengiriman.",
    ),
    t(
      "From a question to a source-backed answer.",
      "Dari pertanyaan ke jawaban yang bisa ditelusuri.",
    ),
  ][p.id];
}
export function Ecosystem({ l, standalone }: Local & { standalone?: boolean }) {
  const t = translator(l),
    Heading = standalone ? "h1" : "h2";
  return (
    <section id="products" className="wrap space">
      <span className="label">{navigation(l).products}</span>
      <Heading>
        {t("Different industries.", "Beragam industri.")}
        <br />
        {t("One shared mission.", "Satu misi bersama.")}
      </Heading>
      <p>
        {t(
          "Making complex operations simpler through intelligent software.",
          "Menyederhanakan proses yang rumit dengan perangkat lunak cerdas.",
        )}
      </p>
      {products(l).map((p) => (
        <article
          className="split project"
          key={p.id}
          style={{ "--accent": p.accentColor } as React.CSSProperties}
        >
          <div>
            <span className="label">
              0{p.id + 1} / {p.category}
            </span>
            <Identity p={p} l={l} />
            <h3>{p.tagline}</h3>
            <p>{p.description}</p>
            <b>
              {p.availableFeatures.length
                ? t("Current capabilities", "Fitur saat ini")
                : t("Planned capabilities", "Rencana fitur")}
            </b>
            <Features
              items={(p.availableFeatures.length
                ? p.availableFeatures
                : p.plannedFeatures
              ).slice(0, 2)}
            />
            <Link className="more" href={"/" + l + "/products/" + p.slug}>
              {t("Explore", "Jelajahi")} {p.name}
              <ArrowRight />
            </Link>
          </div>
          <Flow p={p} l={l} />
        </article>
      ))}
    </section>
  );
}
function Actions({ l, p }: Detail) {
  const kind = p.allowEarlyAccess ? "early" : p.id === 1 ? "demo" : "code";
  return (
    <div className="actions">
      <Link
        className="btn fill"
        href={`/${l}/contact?product=${p.slug}&inquiry=${kind}`}
      >
        {kind === "early"
          ? translator(l)("Register your interest", "Daftarkan minat")
          : inquiries(l)[kind]}
        <ArrowRight />
      </Link>
      {p.allowExternalLink && p.websiteUrl && (
        <a className="btn" href={p.websiteUrl} rel="noopener noreferrer">
          {translator(l)("Visit", "Kunjungi")} {p.name}
          <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
export function ProductPage({ l, p }: Detail) {
  const t = translator(l);
  return (
    <div style={{ "--accent": p.accentColor } as React.CSSProperties}>
      <section className="wrap lead">
        <Identity l={l} p={p} />
        <h1>{p.tagline}</h1>
        <p>{p.description}</p>
        {p.allowEarlyAccess && (
          <small>
            {t(
              "In use at IstanaQurban · External subscriptions planned",
              "Digunakan di IstanaQurban · Langganan eksternal dalam perencanaan",
            )}
          </small>
        )}
        <Actions l={l} p={p} />
      </section>
      <div className="showcase">
        <Dashboard p={p} l={l} />
      </div>
      <section className="wrap split space">
        <div>
          <span className="label">{p.category}</span>
          <h2>{flowTitle({ l, p })}</h2>
          <p>{p.problem}</p>
          {p.availableFeatures.length > 0 && (
            <>
              <b>{t("Current capabilities", "Fitur saat ini")}</b>
              <Features items={p.availableFeatures} />
            </>
          )}
        </div>
        <Flow l={l} p={p} />
      </section>
      {p.id === 2 ? <Open l={l} /> : <Intelligence only={p.id} l={l} />}
      <section className="wrap split space">
        <div>
          <span className="label">
            {t("Planned capabilities", "Rencana fitur")}
          </span>
          <h2>
            {
              [
                t(
                  "Built for Qurban businesses nationwide.",
                  "Untuk pelaku usaha kurban di seluruh Indonesia.",
                ),
                t(
                  "A clearer view of every payment.",
                  "Pantau setiap pembayaran.",
                ),
                t(
                  "Your infrastructure, your choice.",
                  "Infrastruktur sesuai pilihan Anda.",
                ),
              ][p.id]
            }
          </h2>
          <p>
            {
              [
                t(
                  "We are preparing seasonal subscriptions for independent breeders, sellers and Qurban organizers across Indonesia. External subscriptions are not yet available.",
                  "Kami sedang menyiapkan langganan musiman untuk peternak, penjual, dan penyelenggara kurban di Indonesia. Langganan eksternal belum dibuka.",
                ),
                t(
                  "For resellers and personal shoppers, one invoice can include several payments. We are designing a ledger that keeps those payments connected to purchases, fees and profit.",
                  "Bagi penjual dan pelaku jastip, satu tagihan bisa dibayar beberapa kali. Kami merancang pembukuan yang menghubungkan pembayaran dengan pembelian, biaya, dan laba.",
                ),
                t(
                  "The proposed stack includes PostgreSQL, pgvector, Redis and Docker, with OpenAI-compatible endpoints.",
                  "Rencana teknologi mencakup PostgreSQL, pgvector, Redis, Docker, serta titik akses yang kompatibel dengan OpenAI.",
                ),
              ][p.id]
            }
          </p>
          <Actions l={l} p={p} />
        </div>
        <Features items={p.plannedFeatures} />
      </section>
      {p.id === 2 && <Technology l={l} />}
    </div>
  );
}
export function Open({ l, standalone }: Local & { standalone?: boolean }) {
  const t = translator(l),
    p = products(l).find((p) => p.id === 2),
    Heading = standalone ? "h1" : "h2";
  return (
    <>
      <section className="night dark">
        <div className="wrap split">
          <div>
            <span className="label">
              Fala AI / {navigation(l)["open-source"]}
            </span>
            <Heading>
              {t(
                "Built for developers. Open by design.",
                "Untuk pengembang. Terbuka sejak awal.",
              )}
            </Heading>
            <p>
              {t(
                "We are building a research platform that gives developers greater control over their models, search providers, data, and infrastructure.",
                "Kami membangun platform riset agar pengembang lebih leluasa memilih model, penyedia pencarian, pengelolaan data, dan infrastruktur.",
              )}
            </p>
            {p?.repositoryUrl ? (
              <a className="more" href={p.repositoryUrl}>
                GitHub <ArrowUpRight />
              </a>
            ) : (
              <b>
                {t(
                  "Open-source release planned.",
                  "Rilis sumber terbuka dalam perencanaan.",
                )}
              </b>
            )}
          </div>
          <div className="stack">
            {t(
              "Self-host the research workspace|Use your own API keys|Choose search and model providers|Inspect each step of a research run|Extend the open core through MCP",
              "Kelola ruang riset di server sendiri|Gunakan kunci API sendiri|Pilih penyedia pencarian dan model|Tinjau setiap tahap riset|Perluas inti terbuka melalui MCP",
            )
              .split("|")
              .map((v, i) => (
                <div key={v}>
                  <span className="label">0{i + 1}</span>
                  {v}
                </div>
              ))}
          </div>
        </div>
      </section>
      {standalone && p && (
        <>
          <section
            className="wrap split space"
            style={{ "--accent": p.accentColor } as React.CSSProperties}
          >
            <div>
              <h2>{flowTitle({ l, p })}</h2>
              <p>{p.description}</p>
              <Link className="more" href={"/" + l + "/products/fala-ai"}>
                {t("Explore Fala AI", "Jelajahi Fala AI")}
                <ArrowRight />
              </Link>
            </div>
            <Pipeline l={l} />
          </section>
          <Technology l={l} />
          <Call l={l} />
        </>
      )}
    </>
  );
}
export function Technology({ l }: Local) {
  const t = translator(l);
  return (
    <section className="wrap split space tech">
      <div>
        <h2>
          {t(
            "The technology behind our products.",
            "Teknologi di balik produk kami.",
          )}
        </h2>
        <p>
          {t(
            "Our direction for engineering and integration. Third-party services may require separate accounts and fees. Names indicate technology choices only.",
            "Arah pengembangan dan integrasi kami. Layanan pihak ketiga mungkin memerlukan akun dan biaya tersendiri. Nama yang tercantum hanya menunjukkan pilihan teknologi.",
          )}
        </p>
      </div>
      <div className="stack">
        {[
          [
            t("In use on this site", "Digunakan di situs ini"),
            "TypeScript · React · Next.js",
          ],
          [
            t("AI and reasoning", "AI dan penalaran"),
            "Anthropic Claude · OpenAI · Gemini · DeepSeek",
          ],
          [
            t("Research and retrieval", "Riset dan pencarian"),
            "Tavily · Exa · Firecrawl",
          ],
          [
            t("Data and infrastructure", "Data dan infrastruktur"),
            "PostgreSQL · Supabase · Docker",
          ],
          [t("App development", "Pengembangan aplikasi"), "Go · Ruby on Rails"],
        ].map(([k, v], i) => (
          <div key={k}>
            <b>{k}</b>
            {i !== 0 && <small>{t("Planned", "Rencana")}</small>}
            <p>{v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Call({ l }: Local) {
  return (
    <section className="call">
      <div className="wrap">
        <h2>
          {translator(l)(
            "Let's build something useful.",
            "Mari buat sesuatu yang bermanfaat.",
          )}
        </h2>
        <Link className="btn fill" href={"/" + l + "/contact"}>
          {navigation(l).contact} FalaTech
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
export function About({ l }: Local) {
  const t = translator(l),
    principles = [
      [
        t("Solve real problems", "Selesaikan masalah nyata"),
        t(
          "Start with the challenges people experience in their daily work.",
          "Mulai dari kesulitan yang orang alami saat bekerja setiap hari.",
        ),
      ],
      [
        t("Build with transparency", "Bangun secara transparan"),
        t(
          "Make software understandable, predictable, and trustworthy.",
          "Buat perangkat lunak yang mudah dipahami, konsisten, dan dapat dipercaya.",
        ),
      ],
      [
        t("Keep complexity under control", "Kendalikan kerumitan"),
        t(
          "Design powerful capabilities that remain easy to use.",
          "Rancang fitur canggih yang tetap mudah digunakan.",
        ),
      ],
      [
        t("Respect user data", "Hormati data pengguna"),
        t(
          "Give users meaningful control over their information.",
          "Beri pengguna kendali atas informasi mereka.",
        ),
      ],
      [
        t("Improve through real usage", "Belajar dari penggunaan nyata"),
        t(
          "Build, observe, learn, and continuously improve.",
          "Kembangkan, amati, pelajari, dan terus perbaiki.",
        ),
      ],
    ];
  return (
    <>
      <article className="wrap space">
        <span className="label">{navigation(l).about} FalaTech</span>
        <h1>
          {t("Built in Indonesia.", "Dibangun di Indonesia.")}
          <br />
          {t("Designed for real work.", "Untuk pekerjaan nyata.")}
        </h1>
        <div className="split story">
          <div className="sketch" />
          <div>
            <p>
              {t(
                "FalaTech is an independent technology startup based in Indonesia. We develop practical software that combines artificial intelligence, research, and business automation.",
                "FalaTech adalah perusahaan rintisan teknologi independen dari Indonesia. Kami mengembangkan perangkat lunak praktis yang menggabungkan kecerdasan buatan, riset, dan otomatisasi bisnis.",
              )}
            </p>
            <p>
              {t(
                "Our work begins with real operational challenges. Managing livestock inventory, tracking personal shopping orders, understanding customer payments, and finding reliable information all require better tools.",
                "Kami memulai dari tantangan operasional sehari-hari. Mengelola stok ternak, melacak pesanan jastip, memeriksa pembayaran pelanggan, dan mencari informasi tepercaya membutuhkan alat yang lebih baik.",
              )}
            </p>
            <p>
              {t(
                "We build software to make these tasks simpler, more transparent, and easier to manage.",
                "Kami membuat perangkat lunak agar pekerjaan tersebut lebih sederhana, transparan, dan mudah dikelola.",
              )}
            </p>
          </div>
        </div>
        <div className="split project">
          <div>
            <span className="label">{t("Mission", "Misi")}</span>
            <h2>
              {t(
                "Make intelligent software accessible to businesses and individuals of every size.",
                "Membuka akses perangkat lunak cerdas untuk setiap orang dan usaha dari segala skala.",
              )}
            </h2>
          </div>
          <div>
            {principles.map(([k, v], i) => (
              <details key={k}>
                <summary>
                  0{i + 1}　{k}
                  <Plus />
                </summary>
                <p>{v}</p>
              </details>
            ))}
          </div>
        </div>
      </article>
      <Call l={l} />
    </>
  );
}
export function Legal({ l, privacy }: Local & { privacy: boolean }) {
  const t = translator(l);
  const sections = privacy
    ? [
        [
          t("Contact requests", "Permintaan kontak"),
          t(
            "We use your name, email, optional company, product selection, inquiry type and message to respond to your request. When delivery is enabled, the information goes through our mail provider to our inbox. Please leave out sensitive information.",
            "Kami menggunakan nama, email, nama perusahaan opsional, pilihan produk, jenis pertanyaan, dan pesan untuk menanggapi permintaan Anda. Jika pengiriman aktif, informasi diteruskan melalui penyedia email ke kotak masuk kami. Hindari mengirim informasi sensitif.",
          ),
        ],
        [
          t("Storage and security", "Penyimpanan dan keamanan"),
          t(
            "Your theme preference is stored in your browser. Demo inputs and payments stay in your browser. The site uses temporary request counters to limit spam. Hosting and email providers may process connection data. Optional server counts record the page and language only. They are off by default.",
            "Preferensi tema disimpan di peramban. Masukan demo dan simulasi pembayaran tetap di peramban Anda. Situs menggunakan penghitung sementara untuk membatasi spam. Penyedia hosting dan email dapat memproses data koneksi. Penghitungan kunjungan opsional hanya mencatat halaman dan bahasa. Fitur ini nonaktif secara bawaan.",
          ),
        ],
        [
          t("Your choices", "Pilihan Anda"),
          t(
            "Clear site data to reset your preferences. Contact us to request access, corrections or deletion of correspondence. External websites follow their own policies.",
            "Hapus data situs untuk mengatur ulang preferensi. Hubungi kami untuk meminta akses, koreksi, atau penghapusan korespondensi. Situs eksternal mengikuti kebijakannya sendiri.",
          ),
        ],
      ]
    : [
        [
          t("Website use", "Penggunaan situs"),
          t(
            "Use the site for information, product exploration and legitimate inquiries. Do not disrupt the service, submit spam or misuse personal information.",
            "Gunakan situs untuk mencari informasi, menjelajahi produk, dan menyampaikan pertanyaan yang sah. Jangan mengganggu layanan, mengirim spam, atau menyalahgunakan data pribadi.",
          ),
        ],
        [
          t("Simulations and availability", "Simulasi dan ketersediaan"),
          t(
            "All previews use illustrative data and simulated responses. They do not process payments, perform live research or send customer messages. Planned features, timing and access may change. Expressing interest creates no subscription or purchase.",
            "Semua pratinjau menggunakan data contoh dan respons simulasi. Demo tidak memproses pembayaran, menjalankan riset langsung, atau mengirim pesan pelanggan. Fitur, jadwal, dan akses dapat berubah. Pendaftaran minat tidak membuat langganan atau transaksi.",
          ),
        ],
        [
          t("Third parties", "Pihak ketiga"),
          t(
            "Linked services may apply separate terms and fees. Technology references do not indicate endorsement or partnership. A planned open-source release does not grant a software license.",
            "Layanan tertaut dapat menerapkan ketentuan dan biaya tersendiri. Penyebutan teknologi tidak menandakan dukungan atau kemitraan. Rencana rilis sumber terbuka tidak memberikan lisensi perangkat lunak.",
          ),
        ],
      ];
  return (
    <article className="wrap space legal">
      <h1>{privacy ? navigation(l).privacy : navigation(l).terms}</h1>
      {sections.map(([k, v]) => (
        <div key={k}>
          <h2>{k}</h2>
          <p>{v}</p>
        </div>
      ))}
      <a className="more" href={"mailto:" + email}>
        {email}
      </a>
    </article>
  );
}
