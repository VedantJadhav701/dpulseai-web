/**
 * Everything shown on /products (client-facing) and /developers (internal projects & POCs).
 *
 * To add a product: add an entry to the right group below.
 * To add a demo video: put the file in /public/videos and set `demo: "/videos/your-file.mp4"`
 * (optional `demoPoster` for its thumbnail). A "Watch demo" button then appears on the card.
 */
export type ProductStatus = "Deployed" | "Delivered" | "Participated" | "In development" | "POC";

export interface Product {
  name: string;
  line: string;
  status?: ProductStatus;
  /** Shown under the status, e.g. a client or programme */
  client?: string;
  badge?: string;
  /** Demo video path in /public (optional) */
  demo?: string;
  demoPoster?: string;
  /** External link — used for internal projects on /developers only */
  url?: string;
  /** e.g. ["Website", "Mobile app"] */
  platforms?: string[];
}

export interface ProductGroup {
  title: string;
  products: Product[];
  /** Render this group as the featured case study (see src/content/caseStudies.ts) instead of cards */
  caseStudy?: string;
}

export interface Pillar {
  id: "physical-ai" | "ai-solutions" | "government";
  number: string;
  title: string;
  summary: string;
  /** Short tags shown on the homepage pillar cards (not product names) */
  tags: string[];
  groups: ProductGroup[];
}

export const pillars: Pillar[] = [
  {
    id: "physical-ai",
    number: "01",
    title: "Physical AI",
    summary: "Complete robots — hardware and the AI brain that drives them.",
    tags: ["Agriculture", "Manufacturing", "Logistics", "On-device AI"],
    groups: [
      {
        title: "Robots & robotics brain",
        products: [
          { name: "Agricultural Robot", line: "Autonomous field robot for selective harvesting, weeding and crop monitoring.", status: "In development" },
          { name: "DPULSE Robotics Brain", line: "Vision-language-action models that let robots see, plan and act on-device.", status: "In development" },
          { name: "Work Chips", line: "Swappable skill modules that teach one robot many jobs.", status: "In development" },
        ],
      },
    ],
  },
  {
    id: "ai-solutions",
    number: "02",
    title: "AI Solutions",
    summary: "Generative and agentic AI built on your own data, for teams and organisations.",
    tags: ["Gen AI & Data Science", "Agentic AI", "RAG", "11 Indian languages"],
    groups: [
      {
        title: "Gen AI & Data Science",
        products: [
          { name: "Custom RAG Solutions", line: "Assistants that answer from an organisation's own documents and data, with sources.", status: "Delivered" },
          { name: "AI Analytical Bot", line: "Ask questions of your data in plain language and get answers, tables and charts.", status: "Delivered" },
          { name: "Medical Bot", line: "Healthcare AI assistant that helps people understand their health and supports healthcare staff, 24/7.", status: "Delivered" },
          { name: "Vidya", line: "AI tutor for Indian students — NCERT Maths & Science in 11 Indian languages, on our open Vidya-4B model.", badge: "Made for India", url: "https://vidya.dpulsai.com" },
        ],
      },
      {
        title: "Agentic AI",
        products: [
          { name: "Research Bot", line: "An AI agent that searches, reads and summarises research for your team." },
        ],
      },
    ],
  },
  {
    id: "government",
    number: "03",
    title: "Government",
    summary: "Digital systems and AI deployed for government, and national AI challenges we took part in.",
    tags: ["Deployed", "Delivered", "National AI challenges"],
    groups: [
      {
        title: "E-governance Applications — Zilla Parishad Chandrapur",
        caseStudy: "zp-chandrapur",
        products: [
          {
            name: "ERMS",
            client: "District-level government body, Maharashtra",
            line: "Employee Retirement Management System — retirement tracking, pay commission, group insurance and file movement.",
            status: "Deployed",
            platforms: ["Website"],
          },
          {
            name: "E-Estimate & Measurement Book",
            client: "District-level government body, Maharashtra",
            line: "Prepare, manage and track project estimates, measurement books and completion reports.",
            status: "Deployed",
            platforms: ["Website"],
          },
          {
            name: "FIMS",
            client: "District-level government body, Maharashtra",
            line: "Field Inspection Management System — field inspections with photo documentation.",
            status: "Deployed",
            platforms: ["Website", "Mobile app"],
          },
          {
            name: "PESA",
            client: "District-level government body, Maharashtra",
            line: "PESA 5% Fund Management System — track and manage how gram panchayats use PESA funds.",
            status: "Deployed",
            platforms: ["Website", "Mobile app"],
          },
        ],
      },
      {
        title: "Deployed & delivered",
        products: [
          { name: "WhatsApp Government Chatbot", line: "Citizen-facing chatbot integrated with WhatsApp to answer queries and share information.", status: "Delivered" },
        ],
      },
      {
        title: "National AI challenges",
        products: [
          { name: "Survey AI", client: "Ministry of Finance", line: "AI for faster, more accurate economic surveys — built for a Ministry of Finance challenge.", status: "Participated" },
          { name: "MoSPI AI Project", client: "Ministry of Statistics & Programme Implementation", line: "AI solution built for a MoSPI challenge on official statistics.", status: "Participated" },
        ],
      },
    ],
  },
];

/** Internal projects & proofs of concept — shown on /developers */
export const internalProjects: Product[] = [
  { name: "SLM Studio", line: "Turn your own data into a small language model that runs on your own computers.", status: "POC", url: "https://slm-studio.vercel.app/" },
  { name: "OpenDot-local", line: "Private, open-source AI coworkers that browse, read PDFs and run tasks on your laptop.", status: "POC", url: "https://opendot-local.vercel.app/" },
  { name: "AutoStack", line: "Production ML platform with drift detection, SHAP explainability and adaptive pipelines.", status: "POC", url: "https://autostack-ai.vercel.app/" },
  { name: "Demand AI", line: "Explainable demand forecasting across products and stores, from your sales data.", status: "POC", url: "https://demand-ai.vercel.app/" },
  { name: "Vidya", line: "Multilingual NCERT learning companion in 11 Indian languages.", status: "POC", url: "https://vidya.dpulsai.com", badge: "Made for India" },
];
