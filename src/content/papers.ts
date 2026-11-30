/** Published research. Newest first. To add a paper, add an entry at the top. */
export interface Paper {
  title: string;
  authors: string;
  date: string; // YYYY-MM-DD
  area: string;
  summary: string;
  doi: string;
}

export const papers: Paper[] = [
  {
    title: "PhysicalMamba: State Space Models for Physical Planning and Robotic Task Execution",
    authors: "Vedant Jadhav, Shraddha Jadhav",
    date: "2026-06-23",
    area: "Physical AI",
    summary: "A compact state-space model as an efficient alternative to Transformers for robot planning on limited compute.",
    doi: "10.5281/zenodo.20807261",
  },
  {
    title: "RecursiveMAS: A Recursive Multi-Agent Latent Coordination Framework for Embodied Task Optimization",
    authors: "Vedant Jadhav, Shraddha Jadhav",
    date: "2026-05-09",
    area: "Multi-agent RL",
    summary: "Agents that coordinate through a shared latent memory and refine their decisions recursively.",
    doi: "10.5281/zenodo.20097645",
  },
  {
    title: "Robust Surrogate Modeling for Black–Scholes Option Pricing and Greeks",
    authors: "Vedant Jadhav",
    date: "2026-05-05",
    area: "ML for finance",
    summary: "A benchmark of Gaussian processes and alternatives for fast, robust option pricing and Greeks.",
    doi: "10.5281/zenodo.20041153",
  },
  {
    title: "When Small Samples Mislead: Uncovering Performance Collapse in Financial Language Models",
    authors: "Vedant Jadhav",
    date: "2026-05-01",
    area: "LLM evaluation",
    summary: "Shows how small test sets hide failures in financial language models, and how to evaluate them properly.",
    doi: "10.5281/zenodo.19945937",
  },
  {
    title: "Finance-Aware Knowledge Distillation on Consumer Hardware",
    authors: "Vedant Jadhav",
    date: "2026-05-01",
    area: "Efficient LLMs",
    summary: "Reliable financial reasoning from a distilled model that trains on a 4 GB GPU.",
    doi: "10.5281/zenodo.19943872",
  },
];

export const formatPaperDate = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });
