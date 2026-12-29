"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Locale, translator } from "@/lib/site";
import { animals, orders, rp, due } from "@/lib/data";
import { Label, Values, Local } from "./Workflow";
import { products } from "@/lib/products";
import { Icon } from "./Brand";
function conversation(l: Locale, id: number) {
  const t = translator(l),
    a = animals[0];
  const stock = animals.filter((a) => a.state === 2);
  const prompts = [
    t(
      "How many animals are still available?|What is our current inventory value?|Which animals have the lowest profit margins?|Summarize today’s sales.|Show animals weighing more than 300 kg.|Calculate the gross margin of animal IQ-0087.",
      "Berapa ternak yang masih tersedia?|Berapa nilai persediaan saat ini?|Ternak mana yang marginnya paling rendah?|Ringkas penjualan hari ini.|Tampilkan ternak di atas 300 kg.|Hitung margin kotor ternak IQ-0087.",
    ),
    t(
      "Who hasn't paid yet?|What was my profit this month?|Which products sell the most?|Show overdue invoices.|Summarize my latest shopping batch.|Prepare payment reminder messages.",
      "Siapa yang belum lunas?|Berapa laba bulan ini?|Produk apa yang paling laris?|Tampilkan tagihan jatuh tempo.|Ringkas grup belanja terbaru.|Buat pesan pengingat pembayaran.",
    ),
    t(
      "How do I compare coding agents?|Which sources should I check?|How can I test the results?",
      "Bagaimana cara membandingkan agen pemrograman?|Sumber apa yang perlu diperiksa?|Bagaimana cara menguji hasilnya?",
    ),
  ][id].split("|");
  const answers: string[][][] = [
    [
      [t("Available out of 248", "Tersedia dari 248"), "86"],
      [t("Reserved", "Dipesan"), "42"],
      [t("Sold", "Terjual"), "120"],
    ],
    [[t("Total inventory cost", "Total biaya persediaan"), rp(3840000000)]],
    [...animals]
      .sort((x, y) => x.margin - y.margin)
      .slice(0, 2)
      .map((x) => [
        x.tag,
        x.margin.toLocaleString(l, { maximumFractionDigits: 2 }) + "%",
      ]),
    [
      [t("Animals sold today", "Terjual hari ini"), String(stock.length)],
      ["Total", rp(stock.reduce((v, x) => v + x.sell, 0))],
    ],
    animals.filter((x) => x.weight > 300).map((x) => [x.tag, x.weight + " kg"]),
    [
      [t("Gross profit", "Laba kotor"), rp(a.profit)],
      [t("Selling price", "Harga jual"), rp(a.sell)],
      [
        "Margin",
        a.margin.toLocaleString(l, { maximumFractionDigits: 2 }) + "%",
      ],
    ],
  ];
  const invoices = orders.filter((o) => o.balance);
  const pos = [
    [
      [t("12 customers · 3 overdue", "12 pelanggan · 3 jatuh tempo"), rp(due)],
      ...invoices.slice(0, 3).map((x) => [x.name, rp(x.balance)]),
    ],
    [
      [t("Monthly sales", "Penjualan bulanan"), rp(48750000)],
      [t("Costs", "Biaya"), rp(39300000)],
      [t("Net profit", "Laba bersih"), rp(48750000 - 39300000)],
    ],
    [
      [t("Travel bags", "Tas perjalanan"), "28"],
      [t("Sneakers", "Sepatu kets"), "19"],
    ],
    invoices
      .filter((x) => x.state === 4)
      .map((x) => [x.id + " · " + x.name, rp(x.balance)]),
    [
      [t("Japan · December", "Jepang · Desember"), "Nadia"],
      [t("Invoice", "Tagihan"), rp(orders[0].amount)],
      [t("Balance", "Sisa"), rp(orders[0].balance)],
    ],
    [
      [
        t("Preview only", "Pratinjau"),
        t(
          "Hi Nadia, your balance for INV-234 is Rp 950.000. Please let us know once paid. Thank you!",
          "Halo Nadia, sisa tagihan INV-234 sebesar Rp 950.000. Mohon kabari kami setelah pembayaran. Terima kasih!",
        ),
      ],
    ],
  ];
  const research = [
    [
      [
        t("Compare", "Bandingkan"),
        t(
          "Permissions, context and test execution",
          "Izin, konteks, dan pelaksanaan pengujian",
        ),
      ],
    ],
    [
      [
        t("Primary sources", "Sumber utama"),
        t(
          "Model documentation and release notes",
          "Dokumentasi model dan catatan rilis",
        ),
      ],
    ],
    [
      [
        t("Evaluation", "Evaluasi"),
        t(
          "Run the same task and compare diffs and tests.",
          "Jalankan tugas yang sama, bandingkan perubahan dan hasil uji.",
        ),
      ],
    ],
  ];
  return { prompts, answers: [answers, pos, research][id] };
}
export function Assistant({ l, id }: Local & { id: number }) {
  const [review, setReview] = useState(false),
    [q, set] = useState(0),
    { prompts, answers } = conversation(l, id),
    t = translator(l);
  return (
    <div className="chat">
      <div>
        {prompts.map((p, i) => (
          <button
            key={p}
            aria-pressed={q === i}
            onClick={() => {
              set(i);
              setReview(false);
            }}
          >
            {p}
            <ArrowUpRight size={16} />
          </button>
        ))}
      </div>
      <div className="answer" aria-live="polite">
        <motion.div key={q} initial={{ y: 6 }} animate={{ y: 0 }}>
          <Sparkles />
          <b>{prompts[q]}</b>
          {!id && q === 0 && <progress value="86" max="248" />}
          <Values rows={answers[q]} />
          {review && (
            <Values
              rows={orders
                .filter((x) => x.balance)
                .slice(3)
                .map((x) => [x.id + " · " + x.name, rp(x.balance)])}
            />
          )}
          {id === 0 && [2, 4].includes(q) && (
            <small>
              {t("Among five recent records", "Dari lima catatan terakhir")}
            </small>
          )}
        </motion.div>
        <button
          onClick={() => {
            if (id === 1 && q === 0 && !review) setReview(true);
            else {
              setReview(false);
              set((q + 1) % prompts.length);
            }
          }}
        >
          {id === 1 && q === 0 && !review
            ? t("Review outstanding invoices", "Tinjau tunggakan")
            : t("Next question", "Pertanyaan berikutnya")}{" "}
          →
        </button>
      </div>
    </div>
  );
}
export function Intelligence({ l, only }: Local & { only?: number }) {
  const [index, set] = useState(0),
    t = translator(l),
    all = products(l),
    id = only ?? all[index].id;
  return (
    <section className="night dark">
      <div className="wrap">
        <Label l={l} />
        <h2>
          {only === 0
            ? t(
                "Understand your operations in seconds.",
                "Pahami operasional dalam hitungan detik.",
              )
            : only === 1
              ? t(
                  "Ask your business anything.",
                  "Tanyakan apa saja tentang bisnis Anda.",
                )
              : t(
                  "Intelligence across every workflow.",
                  "Kecerdasan di setiap alur kerja.",
                )}
        </h2>
        <p>
          {t(
            "We are bringing AI into everyday tools to help teams understand data and automate repetitive work. Try these simulated answers.",
            "Kami mengembangkan AI agar tim lebih mudah memahami data dan mengotomatiskan pekerjaan berulang. Coba simulasi jawaban berikut.",
          )}
        </p>
        {only === undefined && (
          <div className="modes">
            {all.map((p, i) => (
              <button
                key={p.id}
                aria-pressed={id === p.id}
                onClick={() => set(i)}
              >
                <Icon p={p} />
                {
                  t(
                    "Livestock intelligence|Commerce intelligence|Research intelligence",
                    "AI peternakan|AI perdagangan|AI riset",
                  ).split("|")[p.id]
                }
              </button>
            ))}
          </div>
        )}
        <Assistant key={id} id={id} l={l} />
      </div>
    </section>
  );
}
