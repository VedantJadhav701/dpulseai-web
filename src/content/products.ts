/**
 * Everything shown on /products and the homepage.
 * To add a product: add an entry to the right group below. `url` is optional (opens in a new tab).
 */
export type ProductStatus = "Live" | "In development" | "Delivered";

export interface Product {
  name: string;
  line: string;
  status: ProductStatus;
  url?: string;
  badge?: string;
}

export interface ProductGroup {
  title: string;
  products: Product[];
}

export interface Pillar {
  id: "physical-ai" | "ai-solutions" | "government";
  number: string;
  title: string;
  summary: string;
  groups: ProductGroup[];
}

export const pillars: Pillar[] = [
  {
    id: "physical-ai",
    number: "01",
    title: "Physical AI",
    summary: "Complete robots — hardware and the AI brain that drives them.",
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
    summary: "Generative, agentic and machine-learning products for teams and organisations.",
    groups: [
      {
        title: "Gen AI & Data Science",
        products: [
          { name: "SLM Studio", line: "Turn your own data into a small language model that runs on your own computers.", status: "Live", url: "https://slm-studio.vercel.app/" },
          { name: "Vidya", line: "Multilingual NCERT learning companion for Indian students, in 11 Indian languages.", status: "Live", url: "https://vidya-edu.vercel.app/", badge: "Made for India" },
        ],
      },
      {
        title: "Agentic AI",
        products: [
          { name: "OpenDot-local", line: "Private, open-source AI coworkers that browse, read PDFs and run tasks on your laptop.", status: "Live", url: "https://opendot-local.vercel.app/" },
        ],
      },
      {
        title: "ML / DL Solutions",
        products: [
          { name: "AutoStack", line: "Production ML platform with drift detection, SHAP explainability and adaptive pipelines.", status: "Live", url: "https://autostack-ai.vercel.app/" },
          { name: "Demand AI", line: "Explainable demand forecasting across products and stores, from your sales data.", status: "Live", url: "https://demand-ai.vercel.app/" },
        ],
      },
    ],
  },
  {
    id: "government",
    number: "03",
    title: "Government",
    summary: "Digital systems delivered for public-sector departments.",
    groups: [
      {
        title: "Delivered projects",
        products: [
          { name: "Healthcare Bot", line: "Medical AI assistant that helps citizens understand their health and supports healthcare staff, 24/7.", status: "Delivered" },
          { name: "ERMS", line: "Employee Retirement Management System — tenure, eligibility, pension and gratuity in one place.", status: "Delivered" },
          { name: "E-Estimate System", line: "Digital measurement book and estimate ledger with automated calculations and validation.", status: "Delivered" },
        ],
      },
    ],
  },
];
