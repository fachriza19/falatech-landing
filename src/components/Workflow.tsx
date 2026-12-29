"use client";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  ScanBarcode,
  Check,
  RotateCcw,
  ReceiptText,
} from "lucide-react";
import { motion } from "motion/react";
import { animals, rp, invoice, bag } from "@/lib/data";
import { Locale, translator } from "@/lib/site";
export type Local = { l: Locale };
export function Label({ l }: Local) {
  return (
    <span className="label">
      {translator(l)(
        "Interactive demo · Sample data",
        "Demo interaktif · Data contoh",
      )}
    </span>
  );
}
export function Values({ rows }: { rows: (string | number)[][] }) {
  return (
    <dl>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
export const stockStates = (l: Locale) =>
  translator(l)("Available|Reserved|Sold", "Tersedia|Dipesan|Terjual").split(
    "|",
  );
export const payStates = (l: Locale) =>
  translator(l)(
    "Unpaid|Down payment|Partially paid|Paid|Overdue|Refunded",
    "Belum dibayar|Uang muka|Dibayar sebagian|Lunas|Jatuh tempo|Dana dikembalikan",
  ).split("|");
export function Animal({
  l,
  a = animals[0],
}: Local & { a?: (typeof animals)[number] }) {
  const t = translator(l);
  return (
    <>
      <b>
        {a.id} · {stockStates(l)[a.state]}
      </b>
      <Values
        rows={[
          [t("Ear tag", "Anting"), a.tag],
          [t("Cattle", "Sapi"), a.breed + " · " + a.weight + " kg"],
          [t("Purchase", "Pembelian"), rp(a.buy)],
          [t("Added costs", "Biaya tambahan"), rp(a.add)],
          [t("Total cost", "HPP"), rp(a.total)],
          [t("Selling price", "Harga jual"), rp(a.sell)],
          [t("Gross profit", "Laba kotor"), rp(a.profit)],
          [
            t("Gross margin", "Margin kotor"),
            a.margin.toLocaleString(l, { maximumFractionDigits: 2 }) + "%",
          ],
        ]}
      />
    </>
  );
}
// Code 39 narrow/wide patterns for the tag alphabet, including start and stop.
function Barcode() {
  const patterns: Record<string, string> = {
    "*": "010010100",
    I: "001001100",
    Q: "000000111",
    "-": "010000101",
    0: "000110100",
    8: "100100100",
    7: "000100101",
  };
  let x = 28;
  return (
    <g>
      {Array.from("*IQ-0087*").map((c, i) => (
        <g key={i}>
          {Array.from(patterns[c] + "0").map((w, j) => {
            const left = x,
              width = w === "1" ? 3 : 1;
            x += width;
            return j % 2 ? null : (
              <rect key={j} x={left} y="114" width={width} height="43" />
            );
          })}
        </g>
      ))}
    </g>
  );
}
export function Scanner({ l }: Local) {
  const [state, set] = useState(0),
    t = translator(l);
  useEffect(() => {
    if (state === 1) {
      const id = setTimeout(() => set(2), 1050);
      return () => clearTimeout(id);
    }
  }, [state]);
  return (
    <div className="sample">
      <Label l={l} />
      <div className="tagArea" aria-live="polite">
        {state === 2 ? (
          <motion.div className="w-full" initial={{ y: 6 }} animate={{ y: 0 }}>
            <strong className="inline-flex gap-2">
              <Check size={18} />
              {t("Animal identified", "Ternak ditemukan")}
            </strong>
            <br />
            <Animal l={l} />
          </motion.div>
        ) : (
          <svg
            viewBox="0 0 200 210"
            width="200"
            role="img"
            aria-label={t("Livestock ear tag IQ-0087", "Anting ternak IQ-0087")}
            fill="#171814"
          >
            <path
              fill="#f7c548"
              stroke="#d5a02c"
              strokeWidth="2"
              fillRule="evenodd"
              d="M10 190V94Q10 86 19 81L69 51V32A31 31 0 0 1 131 32V51L181 81Q190 86 190 94V190Q190 202 178 202H22Q10 202 10 190ZM86 32A14 14 0 1 0 114 32A14 14 0 1 0 86 32"
            />
            <text
              x="100"
              y="96"
              textAnchor="middle"
              fontSize="25"
              fontWeight="700"
            >
              IQ-0087
            </text>
            <rect x="17" y="107" width="166" height="57" rx="4" fill="white" />
            <Barcode />
            <text x="100" y="188" textAnchor="middle" fontSize="14">
              IstanaQurban
            </text>
            {state === 1 && (
              <rect
                className="laser"
                x="14"
                y="105"
                height="3"
                width="172"
                fill="#ed3320"
              />
            )}
          </svg>
        )}
      </div>
      <button
        className="btn fill w-full"
        onClick={() => set(state === 2 ? 0 : 1)}
        disabled={state === 1}
      >
        {state === 2 ? <RotateCcw /> : <ScanBarcode />}
        {
          [
            t("Simulate scan", "Simulasikan pemindaian"),
            t("Scanning…", "Memindai…"),
            t("Reset", "Ulangi"),
          ][state]
        }
      </button>
    </div>
  );
}
export function Jastip({ l }: Local) {
  const t = translator(l),
    [n, set] = useState(0);
  const steps = t(
    "Create customer order|Assign shopping batch|Record purchase|Calculate service fee|Generate invoice|Record partial payment|Calculate outstanding balance|Simulate final payment|Mark ready for delivery",
    "Buat pesanan|Tentukan grup belanja|Catat pembelian|Hitung biaya jasa|Buat tagihan|Catat pembayaran sebagian|Hitung sisa tagihan|Simulasikan pelunasan|Siapkan pengiriman",
  ).split("|");
  const { total, paid, balance } = invoice(
    n >= 3 ? 1200000 : 0,
    n >= 4 ? 200000 : 0,
    n >= 5 ? 50000 : 0,
    n >= 6 ? 500000 : 0,
    n >= 8 ? bag.balance : 0,
  );
  return (
    <div className="sample receipt">
      <Label l={l} />
      <h3>
        <ReceiptText />{" "}
        {n >= 5 ? "INV-234" : t("Shopping request", "Titipan belanja")}{" "}
        <small>{n}/9</small>
      </h3>
      <progress max={9} value={n} />
      <div aria-live="polite">
        <Values
          rows={[
            [t("Customer", "Pelanggan"), n ? "Nadia" : "—"],
            [
              t("Product", "Produk"),
              n ? t("Travel bag", "Tas perjalanan") : "—",
            ],
            [
              t("Batch", "Grup"),
              n >= 2 ? t("Japan · December", "Jepang · Desember") : "—",
            ],
            [t("Purchase", "Pembelian"), rp(n >= 3 ? 1200000 : 0)],
            [t("Service fee", "Jasa titip"), rp(n >= 4 ? 200000 : 0)],
            [t("Shipping", "Ongkir"), rp(n >= 5 ? 50000 : 0)],
            ["Total", rp(total)],
            [t("Paid", "Dibayar"), rp(paid)],
            [t("Balance", "Sisa"), n >= 7 ? rp(balance) : "—"],
          ]}
        />
        <b>
          {n === 9
            ? t("Ready for delivery", "Siap dikirim")
            : n < 5
              ? t("Draft", "Draf")
              : payStates(l)[n >= 8 ? 3 : n >= 6 ? 2 : 0]}
        </b>
      </div>
      <button
        className="btn fill w-full mt-4"
        onClick={() => set((n + 1) % 10)}
      >
        {steps[n] || t("Reset", "Ulangi")}
        <ArrowRight />
      </button>
    </div>
  );
}
