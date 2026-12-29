"use client";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  LayoutDashboard,
  PawPrint,
  Package,
  ShoppingCart,
  Tags,
  Calculator,
  ScanBarcode,
  Sparkles,
  ChartNoAxesColumn,
  Settings,
  Users,
  PackageOpen,
  Receipt,
  Wallet,
  Truck,
  SquarePen,
  History,
  Folder,
  BookOpen,
  Maximize2,
  X,
  CheckCircle2,
  Clock3,
  CircleDollarSign,
  Boxes,
  ArrowRight,
  LockKeyhole,
  Search,
  ChevronsUpDown,
} from "lucide-react";
import Link from "next/link";
import { products, Product } from "@/lib/products";
import { translator, Locale } from "@/lib/site";
import { animals, rp, due, orders } from "@/lib/data";
import {
  Local,
  Animal,
  Values,
  payStates,
  stockStates,
  Scanner,
  Jastip,
} from "./Workflow";
import { Assistant } from "./Assistant";
import dynamic from "next/dynamic";
import { Icon } from "./Brand";
import { Charts, Spark, Period } from "./Charts";
const Research = dynamic(() => import("./Research").then((m) => m.Research), {
  loading: () => <progress aria-label="Fala AI" />,
});
const menus = [
  [
    LayoutDashboard,
    PawPrint,
    Package,
    ShoppingCart,
    Tags,
    Calculator,
    ScanBarcode,
    Sparkles,
    ChartNoAxesColumn,
    Settings,
  ],
  [
    LayoutDashboard,
    ShoppingCart,
    Users,
    Boxes,
    PackageOpen,
    Receipt,
    Wallet,
    Truck,
    ChartNoAxesColumn,
    Sparkles,
  ],
  [SquarePen, History, Folder, BookOpen, Settings],
];
function menu(l: Locale, id: number) {
  const t = translator(l);
  return [
    t(
      "Overview|Livestock|Procurement|Sales|Pricing|Cost management|Barcode scanner|AI assistant|Reports|Settings",
      "Ringkasan|Ternak|Pengadaan|Penjualan|Harga|Manajemen biaya|Pemindai kode|Asisten AI|Laporan|Pengaturan",
    ),
    t(
      "Overview|Orders|Customers|Shopping batches|Products|Invoices|Payments|Shipping|Analytics|AI assistant",
      "Ringkasan|Pesanan|Pelanggan|Grup belanja|Produk|Tagihan|Pembayaran|Pengiriman|Analisis|Asisten AI",
    ),
    t(
      "New research|Research history|Collections|Sources|Settings",
      "Riset baru|Riwayat riset|Koleksi|Sumber|Pengaturan",
    ),
  ][id].split("|");
}
function Metrics({ l, pos }: Local & { pos: boolean }) {
  const t = translator(l),
    labels = pos
      ? t(
          "Total sales|Outstanding|Net profit|Active orders",
          "Total penjualan|Tunggakan|Laba bersih|Pesanan aktif",
        ).split("|")
      : [t("Total livestock", "Total ternak"), ...stockStates(l)];
  return (
    <div className="metrics">
      {labels.map((s, i) => {
        const I = (
          pos
            ? [CircleDollarSign, Clock3, Wallet, Package]
            : [Boxes, CheckCircle2, Clock3, ShoppingCart]
        )[i];
        return (
          <div
            key={i}
            className="tile"
            style={
              {
                "--line": (pos
                  ? ["#315efb", "#df8c14", "#139360", "#805beb"]
                  : ["#198459", "#3474f3", "#df8c14", "#805beb"])[i],
              } as React.CSSProperties
            }
          >
            <div>
              <span>
                <I size={16} />
              </span>
              {s}
            </div>
            <strong>
              {
                (pos
                  ? [rp(48750000), rp(due), rp(9450000), 124]
                  : [248, 86, 42, 120])[i]
              }
            </strong>
            <Spark i={i} />
          </div>
        );
      })}
    </div>
  );
}
function Records({ l, pos, page }: Local & { pos: boolean; page: number }) {
  const t = translator(l),
    [term, search] = useState(""),
    [filter, set] = useState(!pos && page === 3 ? stockStates(l)[2] : ""),
    [selected, select] = useState(-1);
  const states = pos ? payStates(l) : stockStates(l);
  const heads = (
    pos
      ? t(
          "Invoice|Customer|Amount|Paid|Balance|Status",
          "Tagihan|Pelanggan|Jumlah|Dibayar|Sisa|Status",
        )
      : t(
          "Animal ID|Ear tag|Type|Breed|Weight|Purchase|Price|Status",
          "ID ternak|Anting|Jenis|Ras|Bobot|Harga beli|Harga jual|Status",
        )
  ).split("|");
  const rows = pos
    ? orders.map((o) => [
        o.id,
        o.name,
        rp(o.amount),
        rp(o.paid),
        rp(o.balance),
        states[o.state],
      ])
    : animals.map((a) => [
        a.id,
        a.tag,
        t("Cattle", "Sapi"),
        a.breed,
        a.weight + " kg",
        rp(a.buy),
        rp(a.sell),
        states[a.state],
      ]);
  const visible = rows
    .map((row, i) => ({ row, i }))
    .filter(
      ({ row, i }) =>
        (!pos || page !== 5 || orders[i].balance > 0) &&
        (!filter || row.at(-1) === filter) &&
        row.join(" ").toLowerCase().includes(term.toLowerCase()),
    );
  return (
    <div className="tile records">
      <div className="filters">
        <b>
          {pos
            ? t("Customer transactions", "Transaksi pelanggan")
            : t("Recent livestock", "Ternak terbaru")}
        </b>
        <label>
          <Search size={14} />
          <input
            value={term}
            aria-label={t("Search", "Cari")}
            placeholder={t("Search", "Cari")}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <select
          aria-label="Status"
          value={filter}
          onChange={(e) => set(e.target.value)}
        >
          <option value="">{t("All statuses", "Semua status")}</option>
          {states.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {heads.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible
              .slice(0, page || filter || term ? undefined : 5)
              .map(({ row, i }) => (
                <tr key={i} onClick={() => select(i)}>
                  {row.map((v, j) => (
                    <td key={j} data-label={heads[j]}>
                      {!j ? (
                        <button onClick={() => select(i)}>{v}</button>
                      ) : j === row.length - 1 ? (
                        <span className="badge" data-state={states.indexOf(v)}>
                          {v}
                        </span>
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {visible.length === 0 && <p>{t("No matches", "Tidak ada hasil")}</p>}
      <Dialog.Root open={selected >= 0} onOpenChange={() => select(-1)}>
        <Dialog.Portal>
          <Dialog.Overlay className="scrim" />
          <Dialog.Content className="detail" aria-describedby={undefined}>
            <Dialog.Title>{t("Record details", "Rincian data")}</Dialog.Title>
            <Dialog.Close aria-label={t("Close", "Tutup")}>
              <X />
            </Dialog.Close>
            {selected >= 0 &&
              (pos ? (
                <Values rows={heads.map((v, i) => [v, rows[selected][i]])} />
              ) : (
                <Animal a={animals[selected]} l={l} />
              ))}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
function Business({ l, page, pos }: Local & { page: number; pos: boolean }) {
  const [week, change] = useState(false),
    [compact, toggle] = useState(false),
    t = translator(l);
  if (page === (pos ? 9 : 7)) return <Assistant id={Number(pos)} l={l} />;
  if (!pos && page === 6) return <Scanner l={l} />;
  if (!pos && page === 9)
    return (
      <label className="flex gap-3">
        <input
          type="checkbox"
          checked={compact}
          onChange={(e) => toggle(e.target.checked)}
        />
        {t(
          "Compact overview (hide charts)",
          "Ringkasan ringkas (sembunyikan grafik)",
        )}
      </label>
    );
  if (pos && [1, 7].includes(page)) return <Jastip l={l} />;
  if (pos && page === 3)
    return (
      <Values
        rows={[
          [t("Japan · December", "Jepang · Desember"), "Nadia · INV-234"],
          [t("Korea · November", "Korea · November"), "Sari · INV-222"],
        ]}
      />
    );
  if (pos && page === 4)
    return (
      <div className="tile">
        <b>{t("Travel bag · Nadia", "Tas perjalanan · Nadia")}</b>
        <Values
          rows={[
            [t("Invoice total", "Total tagihan"), rp(orders[0].amount)],
            [t("Purchase cost", "Harga beli"), rp(1200000)],
            [t("Shipping charged at cost", "Ongkir sesuai biaya"), rp(50000)],
            [
              t("Gross profit from service fee", "Laba kotor dari jasa titip"),
              rp(orders[0].amount - 1200000 - 50000),
            ],
          ]}
        />
      </div>
    );
  if (!pos && page === 5) return <Animal l={l} />;
  const hint = pos
    ? {
        2: t(
          "Select an invoice to review the customer’s balance.",
          "Pilih tagihan untuk memeriksa sisa pembayaran pelanggan.",
        ),
        5: t("Open invoices", "Tagihan belum lunas") + " · " + rp(due),
        6: t(
          "Filter payments by settlement status.",
          "Saring pembayaran berdasarkan status pelunasan.",
        ),
      }[page]
    : {
        2: t(
          "Purchase records are linked to each ear tag. Select an animal to review additional costs.",
          "Catatan pembelian terhubung dengan nomor anting. Pilih ternak untuk melihat biaya tambahan.",
        ),
        3:
          t("Recent sales · 2 animals", "Penjualan terbaru · 2 ternak") +
          " · " +
          rp(
            animals
              .filter((a) => a.state === 2)
              .reduce((s, a) => s + a.sell, 0),
          ),
        4: t(
          "Select a record to compare price with cost and gross margin.",
          "Pilih data untuk membandingkan harga, HPP, dan margin kotor.",
        ),
      }[page];
  return (
    <div className={pos ? "pos" : ""}>
      {(page === 0 || page === 8) && (
        <>
          <Metrics l={l} pos={pos} />
          {!compact && (
            <>
              <div className="periodBox">
                <Period l={l} week={week} change={change} />
              </div>
              <Charts l={l} pos={pos} week={week} />
            </>
          )}
          <div className="summary">
            {pos
              ? t(
                  "Revenue less Rp 39.300.000 in costs",
                  "Pendapatan dikurangi biaya Rp 39.300.000",
                )
              : t("Total inventory cost", "Total biaya persediaan")}{" "}
            <b>{rp(pos ? 9450000 : 3840000000)}</b>
            {!pos && (
              <>
                <progress value="120" max="248" />
                <span>120 / 248 {t("sold", "terjual")}</span>
              </>
            )}
          </div>
        </>
      )}
      {hint && <p>{hint}</p>}
      <Records key={page} l={l} page={page} pos={pos} />
    </div>
  );
}
function Panel({
  p,
  l,
  close,
  page,
  set,
}: {
  p: Product;
  l: Locale;
  close?: boolean;
  page: number;
  set: (page: number) => void;
}) {
  const t = translator(l),
    labels = menu(l, p.id);
  return (
    <div
      className="window"
      style={{ "--accent": p.accentColor } as React.CSSProperties}
    >
      <div className="chrome">
        <div aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <span>
          <LockKeyhole size={12} />
          {p.websiteUrl ? new URL(p.websiteUrl).hostname : p.name}
        </span>
        <small>{t("Demo data", "Data contoh")}</small>
        {close ? (
          <Dialog.Close aria-label={t("Close", "Tutup")}>
            <X />
          </Dialog.Close>
        ) : (
          <Dialog.Trigger
            aria-label={t("Expand preview", "Perbesar pratinjau")}
          >
            <Maximize2 />
          </Dialog.Trigger>
        )}
      </div>
      <div className="desk">
        <aside>
          <div>
            <Icon p={p} />
            {p.name}
          </div>
          {labels.map((label, i) => {
            const I = menus[p.id][i];
            return (
              <button
                key={label}
                aria-pressed={page === i}
                onClick={() => set(i)}
              >
                <I />
                {label}
              </button>
            );
          })}
          <select
            aria-label={t("Dashboard section", "Bagian dasbor")}
            value={page}
            onChange={(e) => set(+e.target.value)}
          >
            {labels.map((s, i) => (
              <option value={i} key={i}>
                {s}
              </option>
            ))}
          </select>
          <ChevronsUpDown />
        </aside>
        <div className="board">
          <h3>{labels[page]}</h3>
          {p.id === 2 ? (
            <Research page={page} l={l} />
          ) : (
            <Business l={l} page={page} pos={p.id === 1} />
          )}
        </div>
      </div>
    </div>
  );
}
export function Dashboard({ p, l }: Local & { p: Product }) {
  const [page, set] = useState(0);
  return (
    <Dialog.Root>
      <Panel page={page} set={set} p={p} l={l} />
      <Dialog.Portal>
        <Dialog.Overlay className="scrim" />
        <Dialog.Content aria-describedby={undefined} className="large">
          <Dialog.Title className="sr-only">{p.name}</Dialog.Title>
          <Panel page={page} set={set} p={p} l={l} close />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function Showcase({ l }: Local) {
  const [index, set] = useState(0),
    all = products(l),
    p = all[index],
    t = translator(l);
  return (
    <div className="showcase">
      <div className="tabs">
        {all.map((item, i) => (
          <button
            key={item.slug}
            style={{ "--accent": item.accentColor } as React.CSSProperties}
            onClick={() => set(i)}
            aria-pressed={index === i}
          >
            <span>0{i + 1}</span>
            <Icon p={item} />
            {item.name}
          </button>
        ))}
      </div>
      <Dashboard key={p.id} p={p} l={l} />
      <div className="caption">
        <span>{p.short}</span>
        <Link href={"/" + l + "/products/" + p.slug}>
          {t("Explore", "Jelajahi")} {p.name}
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
