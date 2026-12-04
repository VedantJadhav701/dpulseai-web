import React from "react";
import { ArrowUpRight } from "lucide-react";

/*
 * Vidya-4B benchmark results, copied from https://vidya.dpulsai.com/#benchmark
 * Accuracy (%), zero-shot, averaged across languages. Keep in sync with that page.
 */
const MODELS = ["Vidya-4B", "Sarvam-1", "Param-1", "Qwen3.5-4B", "Gemma 3 4B", "Llama 3.2 3B"] as const;
const MODEL_SIZE: Record<(typeof MODELS)[number], string> = {
  "Vidya-4B": "ours",
  "Sarvam-1": "2B",
  "Param-1": "2.9B",
  "Qwen3.5-4B": "4B",
  "Gemma 3 4B": "4B",
  "Llama 3.2 3B": "3B",
};

const BENCHMARKS: { name: string; desc: string; scores: (number | null)[] }[] = [
  { name: "GSM8K-Indic", desc: "Maths word problems", scores: [82.0, null, 7.9, 77.4, 67.9, 41.9] },
  { name: "Belebele", desc: "Reading comprehension", scores: [74.6, 54.1, 29.5, 67.6, 61.4, 47.9] },
  { name: "MILU", desc: "Indian knowledge, exam-style", scores: [52.6, 42.5, 29.0, 49.4, 44.0, 36.7] },
  { name: "MMLU-Indic", desc: "57 school & college subjects", scores: [50.2, 42.9, 28.8, 47.2, 42.2, 36.5] },
  { name: "ARC-Indic", desc: "School science reasoning", scores: [39.1, 38.7, 28.4, 37.0, 36.2, 30.0] },
  { name: "IndicParam", desc: "Low-resource Indic languages", scores: [33.7, 28.8, 25.1, 29.2, 29.5, 27.1] },
];

const LANGUAGES: [string, number][] = [
  ["Hindi", 83.2],
  ["Gujarati", 82.9],
  ["Telugu", 82.7],
  ["Tamil", 82.2],
  ["Marathi", 82.0],
  ["Bengali", 81.8],
  ["Kannada", 81.4],
  ["Malayalam", 80.4],
  ["Punjabi", 80.0],
];

const OURS = "#1f4fd1";
const OTHER = "#8a97ad";

/** Best score among the other models, with its name. */
function bestOther(scores: (number | null)[]) {
  let best = { model: "", score: -1 };
  scores.slice(1).forEach((s, i) => {
    if (s !== null && s > best.score) best = { model: MODELS[i + 1], score: s };
  });
  return best;
}

function Bar({ value, color, label, title }: { value: number; color: string; label: string; title: string }) {
  return (
    <div className="group/bar flex items-center gap-3" title={title}>
      <span className="w-28 shrink-0 text-xs text-[#51607a] truncate">{label}</span>
      <div className="relative flex-1 h-2.5 rounded-full bg-[#eef2f8]">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-opacity group-hover/bar:opacity-80"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
      <span className="w-11 text-right text-sm tabular-nums font-medium text-[#071330]">{value.toFixed(1)}</span>
    </div>
  );
}

export function VidyaBenchmarks() {
  return (
    <div className="mt-6 rounded-2xl bg-white shadow-[inset_0_0_0_1px_#e3e8f2,0_20px_50px_-30px_rgba(7,19,48,0.2)] overflow-hidden">
      <div className="p-6 sm:p-10 border-b border-[#e3e8f2] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="label">Vidya-4B · Benchmarks</p>
          <h3 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.035em] text-[#071330]">
            Measured on public benchmarks.
          </h3>
          <p className="mt-3 text-[#51607a] leading-relaxed">
            Six public benchmarks, 256,630 questions across 10 Indian languages and English — compared with Indian and open
            models of up to 4B parameters, same zero-shot setup, same hardware.
          </p>
        </div>
        <a
          href="https://vidya.dpulsai.com/#benchmark"
          target="_blank"
          rel="noopener"
          className="btn btn-outline self-start md:self-auto !text-sm"
        >
          Full results <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid lg:grid-cols-[0.9fr_1.4fr]">
        {/* Headline + accuracy by language */}
        <div className="p-6 sm:p-10 lg:border-r border-[#e3e8f2]">
          <div className="text-6xl sm:text-7xl font-medium tracking-[-0.04em] text-[#071330]">
            82.0<span className="text-[#1f4fd1]">%</span>
          </div>
          <p className="mt-1 text-[#071330] font-medium">on GSM8K-Indic maths</p>
          <p className="text-sm text-[#51607a]">13,190 problems · 10 languages</p>

          <p className="mt-8 mb-3 text-[11px] uppercase tracking-[0.18em] text-[#51607a]">Maths accuracy by language</p>
          <div className="space-y-2">
            {LANGUAGES.map(([lang, v]) => (
              <Bar key={lang} value={v} color={OURS} label={lang} title={`${lang}: ${v.toFixed(1)}% on GSM8K-Indic`} />
            ))}
          </div>
        </div>

        {/* Vidya vs the best similar-size model, per benchmark */}
        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#51607a]">Vidya-4B vs the best similar-size model</p>
            <div className="flex items-center gap-4 text-xs text-[#51607a]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-2.5 rounded-sm" style={{ background: OURS }} /> Vidya-4B
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-2.5 rounded-sm" style={{ background: OTHER }} /> Best other (≤4B)
              </span>
            </div>
          </div>
          <ul className="space-y-5">
            {BENCHMARKS.map((b) => {
              const other = bestOther(b.scores);
              const ours = b.scores[0] as number;
              return (
                <li key={b.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-[#071330]">{b.name}</span>
                    <span className="text-xs text-[#51607a] text-right">{b.desc}</span>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <Bar value={ours} color={OURS} label="Vidya-4B" title={`Vidya-4B: ${ours.toFixed(1)}% on ${b.name}`} />
                    <Bar
                      value={other.score}
                      color={OTHER}
                      label={other.model}
                      title={`${other.model}: ${other.score.toFixed(1)}% on ${b.name}`}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Table view: every model, every benchmark */}
      <details className="group border-t border-[#e3e8f2]">
        <summary className="cursor-pointer list-none px-6 sm:px-10 py-4 text-sm font-semibold text-[#1f4fd1] hover:bg-[#f5f7fc] flex items-center justify-between">
          See all models and scores
          <span className="text-[#51607a] transition-transform group-open:rotate-180">⌄</span>
        </summary>
        <div className="px-6 sm:px-10 pb-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-left text-[#51607a]">
                <th className="py-2 pr-4 font-medium">Benchmark</th>
                {MODELS.map((m, i) => (
                  <th key={m} className={`py-2 px-2 font-medium text-right ${i === 0 ? "text-[#1f4fd1]" : ""}`}>
                    {m}
                    <span className="block text-[11px] font-normal text-[#8a97ad]">{MODEL_SIZE[m]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3e8f2]">
              {BENCHMARKS.map((b) => (
                <tr key={b.name}>
                  <td className="py-2.5 pr-4">
                    <span className="font-medium text-[#071330]">{b.name}</span>
                    <span className="block text-xs text-[#51607a]">{b.desc}</span>
                  </td>
                  {b.scores.map((s, i) => (
                    <td
                      key={MODELS[i]}
                      className={`py-2.5 px-2 text-right tabular-nums ${i === 0 ? "font-semibold text-[#1f4fd1] bg-[#f5f7fc]" : "text-[#071330]"}`}
                    >
                      {s === null ? "—" : s.toFixed(1)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-xs text-[#51607a] leading-relaxed">
            Accuracy (%), zero-shot, averaged across languages. Vidya-4B is built on Gemma 4 E4B and fine-tuned for step-by-step
            tutoring. Sarvam-1 is a base model, so it is not scored on maths. Param-1 covers English and Hindi only. Source:{" "}
            <a href="https://vidya.dpulsai.com/#benchmark" target="_blank" rel="noopener" className="underline">
              vidya.dpulsai.com
            </a>
            .
          </p>
        </div>
      </details>
    </div>
  );
}
