"use client";
import { useState } from "react";
import {
  Search,
  GitFork,
  FileText,
  Globe,
  BrainCircuit,
  BookOpen,
  Network,
} from "lucide-react";
import { translator } from "@/lib/site";
import { Label, Local } from "./Workflow";
export function Pipeline({ l }: Local) {
  const t = translator(l),
    [n, set] = useState(0);
  const stages = t(
    "Question|Research planner|Tavily + Exa|Firecrawl|Model reasoning|Citations|Report",
    "Pertanyaan|Perencana riset|Tavily + Exa|Firecrawl|Penalaran model|Sitasi|Laporan",
  ).split("|");
  const info = t(
    "Define the question and what a useful answer would cover.|Break the question into smaller, verifiable tasks.|Run web searches with Tavily alongside semantic searches with Exa.|Extract relevant passages from the selected pages.|Combine evidence with a language model and flag gaps.|Compare accounts and link claims back to their sources.|Organize findings and limitations into a report you can export.",
    "Tentukan pertanyaan dan batasan jawaban yang dibutuhkan.|Uraikan pertanyaan menjadi tugas kecil yang bisa diverifikasi.|Cari di web lewat Tavily dan lakukan pencarian semantik lewat Exa secara paralel.|Ambil bagian yang relevan dari halaman pilihan.|Gabungkan bukti dengan model bahasa dan tandai kekurangannya.|Bandingkan keterangan dan hubungkan klaim dengan sumbernya.|Susun temuan dan keterbatasan menjadi laporan yang dapat diekspor.",
  ).split("|");
  return (
    <div className="sample pipeline">
      <Label l={l} />
      {stages.map((s, i) => {
        const I = [
          Search,
          GitFork,
          Network,
          Globe,
          BrainCircuit,
          BookOpen,
          FileText,
        ][i];
        return (
          <div key={s}>
            {i > 0 && (
              <svg height="16" width="48" aria-hidden>
                <path
                  d={i === 2 || i === 3 ? "M24 0L14 8L24 16L34 8Z" : "M24 0V16"}
                  stroke="currentColor"
                  strokeDasharray="3 2"
                  fill="none"
                />
              </svg>
            )}
            <button aria-expanded={i === n} onClick={() => set(i)}>
              <I />
              {s}
            </button>
            {i === n && <p>{info[n]}</p>}
          </div>
        );
      })}
    </div>
  );
}
