/**
 * Featured government case studies shown on /products (Government → Deployed & delivered).
 * Text is written from the deployment's user guide WITHOUT any names, IDs or employee data
 * (the guide itself is confidential and must not be published).
 */
export interface CaseStudy {
  id: string;
  label: string;
  title: string;
  summary: string;
  /** Recognition shown as a prominent badge */
  award?: string;
  highlights: string[];
  workflowTitle: string;
  workflow: { title: string; text: string }[];
  gallery: { src: string; caption: string }[];
}

export const caseStudies: Record<string, CaseStudy> = {
  "zp-chandrapur": {
    id: "zp-chandrapur",
    label: "Deployed · Zilla Parishad Chandrapur",
    title: "E-governance applications for a district government",
    summary:
      "Developed to digitise e-governance at Zilla Parishad Chandrapur: one secure platform where staff sign in once and open the applications their role allows — four applications for employee retirement, engineering estimates, field inspections and PESA funds, two of them with companion mobile apps. Built and deployed by DPULSE AI, with on-site training for staff.",
    award: "Secured 2nd rank in the Nagpur region for the development and implementation of these e-governance applications",
    highlights: [
      "2nd rank · Nagpur region",
      "4 applications on one platform",
      "2 with mobile apps (FIMS, PESA)",
      "Role-based access for clerks & officers",
      "Marathi & English",
      "On-site staff training",
    ],
    workflowTitle: "How ERMS works",
    workflow: [
      {
        title: "Secure sign-in",
        text: "Staff sign in with their registered official email. Each user sees only the applications and records their role allows.",
      },
      {
        title: "Employee dashboard",
        text: "District-wide employee records in two views — general and education departments — with search, filters and clickable summary cards.",
      },
      {
        title: "Automatic retirement dates",
        text: "Retirement dates are calculated automatically from date of birth and cadre rules, down to the last-day-of-month edge cases.",
      },
      {
        title: "Retirement tracker",
        text: "Shows everyone retiring in the next two years, with month-wise, department-wise and clerk-wise views, plus pay commission and group insurance status.",
      },
      {
        title: "Progress, step by step",
        text: "Clerks update each retirement checklist item; the dashboard reflects progress instantly and moves completed cases to “Done”.",
      },
      {
        title: "File tracking",
        text: "Files are assigned to an officer, then forwarded or returned — with a complete movement history and comments at every step.",
      },
    ],
    gallery: [
      { src: "/images/zp-training/training-1.jpg", caption: "Hands-on training for Zilla Parishad Chandrapur staff" },
      { src: "/images/zp-training/training-2.jpg", caption: "Live walkthrough of the integrated apps platform" },
      { src: "/images/zp-training/training-3.jpg", caption: "Clerks and officers from across the district" },
      { src: "/images/zp-training/training-4.jpg", caption: "Retirement tracking, file movement and reports — explained step by step" },
      { src: "/images/zp-training/training-5.jpg", caption: "Every department trained before go-live" },
      { src: "/images/zp-training/training-6.jpg", caption: "Questions answered on the spot" },
    ],
  },
};
