import type { Project } from "@/types/portfolio";

// Employer work: describe the need and the outcome only, never how it is built.
// Client work: never identify the client.
export const projectsData: Project[] = [
  {
    id: "insurance-claims",
    label: "CareDoct",
    title: "Smoother insurance claims",
    problem:
      "Preparing claims by hand is repetitive, and a missing or mismatched document holds a claim up.",
    description:
      "Helps hospital teams prepare and submit insurance claims with less repetitive work. It highlights paperwork that is missing or does not match, so staff can fix it, and keeps them informed of each claim's progress.",
    role: "Team member. I built most of the main claim submission feature, which is in use at a private hospital.",
    tech: [],
  },
  {
    id: "clinical-paperwork",
    label: "CareDoct",
    title: "Less time on clinical paperwork",
    problem:
      "Writing up consultations takes time that clinicians need for other work.",
    description:
      "Helps clinicians turn patient consultations into notes, summaries and letters, which they can then edit into their final form.",
    role: "Team member. I worked on note taking, document editing, secure sign-in and medical coding.",
    tech: [],
  },
  {
    id: "patient-privacy",
    label: "CareDoct",
    title: "Protecting patient privacy",
    problem:
      "Simply covering sensitive details on a document does not always remove them.",
    description:
      "A tool that permanently removes selected sensitive details before a document is shared. Users review what will be removed, add anything that was missed, and check the result before sharing it.",
    role: "Sole developer.",
    tech: [],
  },
  {
    id: "partner-documentation",
    label: "CareDoct",
    title: "Documentation tools for partners",
    description:
      "Makes clinical documentation features, including consultation transcripts, medical coding and clinical summaries, available to partner organisations. One administration area is used to manage each partner's access and follow how much the features are used.",
    role: "I wrote the code for the partner service, including its administration area.",
    tech: [],
  },
  {
    id: "inventory-sales",
    label: "Client project",
    title: "Inventory and sales desktop app",
    description:
      "A Windows app for inventory, sales, purchasing and invoicing, being built to replace an older system. Every stock change is recorded, invoices are checked against customer credit before posting, and access depends on the user's role.",
    role: "Main developer, through RAG's Studio.",
    tech: ["C#", "WPF", "SQLite", "SQL Server"],
  },
  {
    id: "finn",
    label: "Personal project",
    title: "Finn, a personal fund manager",
    description:
      "Your very own hedge fund: that is where the roadmap leads. Today it keeps a read-only record of a portfolio and works out the cost of what is still held. Trade recommendations and order placement start only once those numbers can be trusted. A daily backup is checked automatically, and restoring it has been tested on real data.",
    role: "Sole developer.",
    tech: ["FastAPI", "SQLite", "React", "Docker"],
  },
  {
    id: "p2ych3",
    label: "Personal project",
    title: "P2ych3, a malicious link detector",
    description:
      "A browser extension that warns about malicious links in real time, using a deep learning model with 97% accuracy. Built in 2024.",
    tech: ["TensorFlow", "JavaScript"],
    repoUrl: "https://github.com/OMCSB/P2ych3-Malicious-URL-Detector",
  },
];

export const moreWorkData = [
  { title: "RAG's Studio website", url: "https://rags.studio" },
  { title: "Java car rental system", url: "https://github.com/OMCSB/Car_Rental_System" },
  { title: "C++ data structures coursework", url: "https://github.com/OMCSB/DSTR" },
  { title: "x86 assembly inventory system", url: "https://github.com/OMCSB/TASM-Inventory_Management_System" },
  { title: "Plant disease classifier", url: "https://github.com/OMCSB/plant-disease-identifier" },
];
