import { assetPath } from "@/lib/assets";

// Content updates: edit the objects in this file to customize the portfolio.
// Project images live in /public/projects and can be replaced without touching components.

export const profile = {
  name: "Zihao Qi",
  role: "Computer Science PhD Student / Software Engineer",
  headline: "Zihao Qi builds AI-enabled systems with rigorous software foundations.",
  intro:
    "Researcher and builder working across LLM applications, cloud-backed products, distributed systems, and formal reasoning. I turn mathematical depth into reliable software.",
  availability:
    "Open to software engineering, AI/ML engineering, and research engineering opportunities.",
};

export const navigation = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    title: "Echo Coach",
    year: "2026",
    type: "AI Product",
    summary:
      "A multimodal interview coach that transcribes spoken answers, rewrites responses, generates TTS feedback, and produces recap artifacts.",
    stack: ["TypeScript", "Google Cloud Run", "Firestore", "Gemini"],
    image: assetPath("/projects/atlas-workspace.svg"),
    href: "#contact",
  },
  {
    title: "Distributed File System",
    year: "2025",
    type: "Systems",
    summary:
      "A fault-tolerant file system with coordinator, data nodes, client CLI, and primary-backup replication for availability and durability.",
    stack: ["Python", "Distributed Systems", "Replication"],
    image: assetPath("/projects/lumen-metrics.svg"),
    href: "#contact",
  },
  {
    title: "Lean Proof Generation",
    year: "2024",
    type: "LLM Research",
    summary:
      "A Commander-Prover multi-agent system that separates proof planning from code generation and uses compiler feedback for self-correction.",
    stack: ["Lean 4", "LLMs", "Formal Methods"],
    image: assetPath("/projects/northstar-studio.svg"),
    href: "#contact",
  },
];

export const experience = [
  {
    role: "Teaching Assistant, Introduction to Machine Learning",
    company: "Iowa State University",
    period: "Jan 2026 - Present",
    detail:
      "Supporting 124 students through tutorials, grading, and technical feedback on machine learning assignments.",
  },
  {
    role: "Research Assistant",
    company: "Iowa State University",
    period: "Jan 2025 - Present",
    detail:
      "Designing algorithms and data structures for CP-nets and preference-based decision systems.",
  },
  {
    role: "Postdoctoral Researcher",
    company: "Fudan University",
    period: "Jul 2021 - Jun 2023",
    detail:
      "Led independent research in symbolic computation and algebraic structures, resulting in peer-reviewed publications.",
  },
];

export const contacts = [
  {
    label: "Email",
    value: "zihaoqi@iastate.edu",
    href: "mailto:zihaoqi@iastate.edu",
    icon: "mail",
  },
  {
    label: "GitHub",
    value: "github.com/Zihao-Qi",
    href: "https://github.com/Zihao-Qi",
    icon: "github",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/zihao-qi-ba436a227",
    href: "https://www.linkedin.com/in/zihao-qi-ba436a227/",
    icon: "linkedin",
  },
];
