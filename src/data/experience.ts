import type { ExperienceItem } from "@/types/portfolio";

// Employer work: describe the outcome only, never how it is built.
export const experienceData: ExperienceItem[] = [
  {
    id: "caredoct",
    role: "Full-stack Software Engineer",
    company: "CareDoct",
    period: "Jan 2025 to present",
    summary:
      "Since 2025 I have been building software that helps healthcare teams spend less time on administration and handle patient information with care.",
    points: [],
  },
  {
    id: "rags-studio",
    role: "Freelance Software Developer",
    company: "RAG's Studio",
    period: "2025 to present",
    summary: "Websites, desktop and web applications for clients.",
    points: [],
  },
  {
    id: "optimization-my",
    role: "Shopify Developer",
    company: "Optimization.my",
    period: "Oct to Dec 2024",
    points: [
      "Built a price-rounding Shopify POS app deployed on Linode clusters using PM2.",
      "Improved a GTO reporting system used by Malaysian malls, fixed major bugs and improved data accuracy.",
      "Conducted full-cycle debugging, support, and deployment across multiple Shopify properties.",
    ],
  },
  {
    id: "moneylion",
    role: "Quality Assurance Core Intern",
    company: "MoneyLion Sdn. Bhd.",
    period: "Jul to Nov 2023",
    points: [
      "Automated CI/CD workflows with GitHub Actions, reducing manual QA by 50%.",
      "Built a Slack-integrated monitoring system via Embrace, surfacing real-time insights from 500k+ datapoints.",
      "Conducted end-to-end manual testing cycles to improve production stability with a defect rate below 5%.",
    ],
  },
];

export const educationData = {
  degree: "BSc Computer Science (Cybersecurity)",
  school: "Asia Pacific University",
  period: "2021 to 2024",
};
