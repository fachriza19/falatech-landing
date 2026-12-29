"use client";
import { useId, useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { translator } from "@/lib/site";
import { rp, due } from "@/lib/data";
import { Local, stockStates } from "./Workflow";
const series = [
  [10, 14, 13, 21, 18, 24, 26, 24, 31, 30, 32, 39],
  [14, 15, 20, 16, 17, 25, 19, 21, 28, 24, 29, 33],
  [12, 18, 15, 24, 19, 24, 16, 23, 20, 27, 23, 29],
  [9, 12, 11, 14, 18, 15, 24, 22, 32, 28, 33, 40],
];
export function Spark({ i }: { i: number }) {
  const id = useId(),
    d = series[i]
      .map((n, j) => (j ? "L" : "M") + j * 7 + " " + (43 - n))
      .join(" ");
  return (
    <svg aria-hidden viewBox="0 0 78 44" className="spark">
      <defs>
        <linearGradient x1="0" y1="0" x2="0" y2="1" id={id}>
          <stop stopColor="currentColor" stopOpacity=".26" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={d + "V44H0Z"} fill={"url(#" + id + ")"} />
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function Period({
  l,
  week,
  change,
}: Local & { week: boolean; change: (b: boolean) => void }) {
  const t = translator(l);
  return (
    <label className="period">
      <CalendarDays size={15} />
      <select
        aria-label={t("Chart period", "Periode grafik")}
        value={Number(week)}
        onChange={(e) => change(!!Number(e.target.value))}
      >
        <option value="0">{t("Last 30 days", "30 hari terakhir")}</option>
        <option value="1">{t("Last 7 days", "7 hari terakhir")}</option>
      </select>
      <ChevronDown size={13} />
    </label>
  );
}
export function Charts({
  l,
  pos,
  week,
}: Local & { pos: boolean; week: boolean }) {
  const t = translator(l),
    id = useId(),
    [focus, set] = useState<number>();
  const data = (
    pos
      ? [
          1, 1.1, 0.95, 2, 1.8, 1.3, 1.7, 1.5, 1.6, 2.4, 1.5, 1, 2, 2.5, 1.5,
          1.45, 1, 1.5, 2, 2.5, 1, 1.4, 1.6, 1.5, 1, 2, 1.4, 1.6, 2.1, 2.85,
        ]
      : [
          34, 38, 42, 41, 50, 49, 51, 63, 60, 59, 64, 74, 72, 75, 71, 69, 80,
          83, 79, 82, 80, 87, 90, 88, 84, 91, 99, 93, 88, 86,
        ]
  ).slice(week ? -7 : 0);
  const x = (i: number) => (i * 460) / (data.length - 1),
    y = (i: number) => 142 - data[i] * (pos ? 45 : 1.3);
  const d = data.map((_, i) => (i ? "L" : "M") + x(i) + " " + y(i)).join(" ");
  const amounts = pos ? [48750000 - due, due] : [86, 42, 120],
    labels = pos
      ? t("Paid|Outstanding", "Lunas|Tertunggak").split("|")
      : stockStates(l);
  const value = (i: number) => (pos ? rp(data[i] * 1e6) : data[i]);
  const date = (i: number) =>
    String(31 - data.length + i) +
    " " +
    (pos ? t("Dec", "Des") : t("May", "Mei"));
  return (
    <div className="charts">
      <div className="tile">
        <b>
          {pos
            ? t("Revenue", "Pendapatan")
            : t("Livestock availability", "Ketersediaan ternak")}
        </b>
        <output>
          {focus !== undefined && focus < data.length
            ? date(focus) + " · " + value(focus)
            : null}
        </output>
        <svg
          className="chart"
          role="img"
          aria-label={data.map((_, i) => date(i) + " " + value(i)).join(", ")}
          viewBox="0 0 500 172"
          onMouseLeave={() => set(undefined)}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <text x="0" y={146 - i * 32.5}>
                {pos
                  ? (i * 0.72).toLocaleString(l) + (l === "id" ? "jt" : "M")
                  : i * 25}
              </text>
              <path
                d={"M34 " + (142 - i * 32.5) + "h460"}
                stroke="var(--border)"
                strokeDasharray="4 4"
              />
            </g>
          ))}
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="var(--accent)" stopOpacity=".25" />
              <stop offset="1" stopOpacity="0" stopColor="var(--accent)" />
            </linearGradient>
          </defs>
          <g transform="translate(34)">
            <path d={d + "V142H0Z"} fill={"url(#" + id + ")"} />
            <path
              className="trace"
              d={d}
              stroke="var(--accent)"
              strokeWidth="2.5"
              fill="none"
              strokeLinejoin="round"
              pathLength="1"
            />
            {data.map((v, i) => (
              <g key={i}>
                {i % (week ? 1 : 5) === 0 && (
                  <text y="164" x={x(i)} textAnchor="middle">
                    {date(i)}
                  </text>
                )}
                {focus === i && (
                  <circle cx={x(i)} cy={y(i)} r="5" fill="var(--accent)" />
                )}
                <rect
                  fill="transparent"
                  width={460 / (data.length - 1)}
                  height="150"
                  x={x(i) - 230 / (data.length - 1)}
                  onPointerEnter={() => set(i)}
                />
              </g>
            ))}
          </g>
        </svg>
      </div>
      <div className="tile">
        <b>
          {pos
            ? t("Payment breakdown", "Rincian pembayaran")
            : t("Inventory distribution", "Komposisi persediaan")}
        </b>
        <div className="distribution">
          <div
            className="ring"
            style={{
              background: pos
                ? "conic-gradient(var(--accent) 83.08%,#edac47 0)"
                : "conic-gradient(#199867 34.68%,#edac47 0 51.61%,#5084fa 0)",
            }}
          >
            <span>{pos ? "83%" : "248"}</span>
          </div>
          <div>
            {labels.map((v, i) => (
              <div key={v}>
                <i
                  style={{
                    background: [
                      pos ? "var(--accent)" : "#199867",
                      "#edac47",
                      "#5084fa",
                    ][i],
                  }}
                />
                {v} <b>{pos ? rp(amounts[i]) : amounts[i]}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
