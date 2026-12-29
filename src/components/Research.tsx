"use client";
import { useEffect, useState } from "react";
import { Search, Play, Pause, RotateCcw, Download, Check } from "lucide-react";
import { translator } from "@/lib/site";
import { Local } from "./Workflow";
export function Research({ l, page }: Local & { page: number }) {
  const t = translator(l);
  const demo = t(
    "Compare the latest AI coding agents for software development.",
    "Bandingkan agen pemrograman AI terbaru untuk pengembangan perangkat lunak.",
  );
  const [model, choose] = useState("Claude"),
    [search, provider] = useState("Tavily + Exa"),
    [mode, selectMode] = useState(0);
  const [started, mark] = useState(false),
    [query, edit] = useState(demo),
    [step, set] = useState(0),
    [running, start] = useState(false),
    [sources, show] = useState(false),
    [full, expand] = useState(false);
  const stages = t(
    "Understanding the question|Planning research tasks|Generating search queries|Searching sources|Extracting relevant information|Comparing sources|Synthesizing findings|Generating a structured report",
    "Memahami pertanyaan|Merencanakan riset|Menyusun kata kunci|Mencari sumber|Mengambil informasi relevan|Membandingkan sumber|Merangkum temuan|Menyusun laporan terstruktur",
  ).split("|");
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(
      () => {
        set(step + 1);
        if (step === 7) start(false);
      },
      mode ? 350 : 750,
    );
    return () => clearTimeout(id);
  }, [running, step, mode]);
  function reset() {
    mark(false);
    start(false);
    set(0);
    show(false);
    expand(false);
    edit(demo);
  }
  const cards = [
    t(
      "Sample note A — An editor agent offers changes for review as you work.",
      "Catatan contoh A — Agen editor menawarkan perubahan untuk ditinjau saat bekerja.",
    ),
    t(
      "Sample note B — A background agent works in an isolated checkout and returns a patch.",
      "Catatan contoh B — Agen latar bekerja di salinan terpisah dan mengembalikan berkas perubahan.",
    ),
  ];
  const summary = t(
    "For hands-on editing, compare how agents explain changes [1]. For delegated tasks, check isolation and review controls [2].",
    "Untuk penyuntingan langsung, bandingkan cara agen menjelaskan perubahan [1]. Untuk tugas yang didelegasikan, periksa isolasi dan kontrol peninjauan [2].",
  );
  const extra = t(
    "Test both workflows on the same issue. Inspect the proposed changes, run the project tests and note where a person needs to intervene. These examples cannot establish a performance ranking.",
    "Uji kedua alur pada masalah yang sama. Periksa perubahan, jalankan pengujian proyek, dan catat kapan bantuan manusia diperlukan. Contoh ini tidak menentukan peringkat kinerja.",
  );
  const title = t(
    "Sample report · Coding agents",
    "Laporan contoh · Agen pemrograman",
  );
  const download =
    "# " +
    title +
    "\n\n" +
    demo +
    "\n\n" +
    summary +
    "\n\n" +
    extra +
    "\n\n" +
    cards.map((c, i) => "[" + (i + 1) + "] " + c).join("\n\n");
  const sourceList = (
    <div className="sources">
      {cards.map((c, i) => (
        <p key={c}>
          [{i + 1}] {c}
        </p>
      ))}
    </div>
  );
  const opts = [
    ["Claude", "OpenAI", "Gemini", "DeepSeek"],
    ["Tavily + Exa", "Tavily", "Exa"],
    t("Deep research|Quick scan", "Riset mendalam|Tinjauan singkat").split("|"),
  ];
  const settings = (
    <div className="choices">
      {opts.map((o, i) => (
        <select
          key={i}
          aria-label={
            t(
              "Model|Search provider|Research mode",
              "Model|Penyedia pencarian|Mode riset",
            ).split("|")[i]
          }
          value={[model, search, opts[2][mode]][i]}
          onChange={(e) => {
            if (i === 0) choose(e.target.value);
            else if (i === 1) provider(e.target.value);
            else selectMode(e.target.selectedIndex);
          }}
          disabled={started}
        >
          {o.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      ))}
    </div>
  );
  if (page === 3) return sourceList;
  if (page === 4) return settings;
  if (page === 1 || page === 2)
    return (
      <div className="tile">
        <b>
          {page === 1
            ? demo
            : t(
                "Software engineering · 1 example",
                "Rekayasa perangkat lunak · 1 contoh",
              )}
        </b>
        <p>{summary}</p>
        {sourceList}
      </div>
    );
  return (
    <div className="research">
      <p>
        {t(
          "Simulation only. The sample report is fixed, regardless of query or settings.",
          "Hanya simulasi. Isi laporan contoh tetap sama untuk setiap pertanyaan dan pengaturan.",
        )}
      </p>
      <label>
        <Search size={18} />
        <textarea
          aria-label={t("Research question", "Pertanyaan riset")}
          value={query}
          onChange={(e) => edit(e.target.value)}
          disabled={started}
          maxLength={300}
        />
      </label>
      {settings}
      <div className="actions">
        <button
          className="btn fill"
          disabled={!query.trim() || step === 8}
          onClick={() => {
            mark(true);
            start(!running);
          }}
        >
          {running ? <Pause /> : <Play />}
          {running
            ? t("Pause", "Jeda")
            : step === 8
              ? t("Complete", "Selesai")
              : started
                ? t("Resume", "Lanjutkan")
                : t("Start demo", "Mulai demo")}
        </button>
        <button className="btn" onClick={reset}>
          <RotateCcw />
          {t("Reset", "Ulangi")}
        </button>
        <button
          className="btn"
          aria-expanded={sources}
          onClick={() => show(!sources)}
        >
          {t("View sources", "Lihat sumber")}
        </button>
      </div>
      {sources && sourceList}
      <progress max="8" value={step} />
      <ol>
        {stages.map((s, i) => (
          <li key={s} data-live={step === i && running} data-done={step > i}>
            {step > i ? <Check size={15} /> : i + 1} {s}
            {i === 3 ? " · " + search : i === 6 ? " · " + model : ""}
          </li>
        ))}
      </ol>
      <div aria-live="polite">
        {step === 8 && (
          <article className="tile">
            <h3>{title}</h3>
            <p>{summary}</p>
            {full && (
              <>
                <p>{extra}</p>
                {sourceList}
              </>
            )}
            <div className="actions">
              <button className="btn" onClick={() => expand(!full)}>
                {full
                  ? t("Collapse", "Ringkas")
                  : t("Expand report", "Perluas laporan")}
              </button>
              <a
                className="btn"
                download="fala-ai.md"
                href={
                  "data:text/markdown;charset=utf-8," +
                  encodeURIComponent(download)
                }
              >
                <Download />
                {t("Export sample Markdown", "Ekspor contoh Markdown")}
              </a>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
