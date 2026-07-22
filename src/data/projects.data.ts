import type { Project } from "@/models/interfaces/project.interface";

export const projects: Project[] = [
  {
    title: "TruGen.ai",
    description:
      "Architected and developed TruGen.ai - An AI agent management for building real-time, conversational AI video agents. using React, Next.js, and TypeScript. Built real-time audio/video interfaces using LiveKit and Deepgram for low-latency AI conversations. Designed analytics dashboards using AG Grid Enterprise, Recharts, and Chart.js to visualize agent performance and operational metrics. Architected and developed",
    role: "Senior Frontend Developer",
    tags: [
      "NextJS",
      "React",
      "TypeScript",
      "HeroUI",
      "TailwindCSS",
      "LiveKit",
      "Zustand",
    ],
    color: "bg-[#06135d]",
    videoSrc: "/videos/trugen-platform.mp4",
    website: "https://www.trugen.ai/",
  },
  {
    title: "PowerOps",
    description:
      "Architected and developed PowerOps - A platform to Analyze, Compare, Version Control and Self-Audit Power BI Reports. Developed interactive dependency visualization tools using React Flow and D3.js for Power BI report analysis. Built visual comparison tools using React Diff Viewer and Konva to identify report differences. Implemented automated auditing dashboards to evaluate Power BI models using AG Grid Enterprise and Chart.js.",
    role: "Senior Frontend Developer",
    tags: [
      "NextJS",
      "TypeScript",
      "TailwindCSS",
      "AG Grid",
      "Zustand",
      "React-flow",
    ],
    videoSrc: "/videos/powerops.mp4",
    color: "bg-[#1069D7]",
    website: "https://www.powerops.app/",
  },
  {
    title: "Natifi.ai",
    description:
      "Architected and developed Natify.ai - A high-scale, no-code drag-and-drop platform enabling SMEs and enterprises to deploy custom Web solutions. Developed a drag-and-drop no-code application builder using react-beautiful-dnd and React Flow. Refactored core frontend architecture, improving rendering performance by approximately 50% through memoization and optimization techniques. Worked closely with designers to convert complex wireframes into reusable React component libraries.",
    role: "Frontend Developer",
    tags: ["NextJS", "TypeScript", "TailwindCSS", "Redux", "React-flow"],
    videoSrc: "/videos/natifi.mp4",
    color: "bg-[#1069D7]",
    website: "https://www.natifi.ai/",
  },
];
