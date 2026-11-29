import type { Project } from "@/types/portfolio";

// CareDoct work: describe the need and the outcome only, never how it is built.
export const projectsData: Project[] = [
  {
    id: "insurance-claims",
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
    title: "Documentation tools for partners",
    description:
      "Makes clinical documentation features, including consultation transcripts, medical coding and clinical summaries, available to partner organisations. One administration area is used to manage each partner's access and follow how much the features are used.",
    role: "I wrote the code for the partner service, including its administration area.",
    tech: [],
  },
];
