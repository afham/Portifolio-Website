import type { Project } from "@/models/interfaces/project.interface";

export const projects: Project[] = [
  {
    title: "TruGen.ai",
    description:
      "An AI agent management platform built for real-time, hyper-realistic conversational video experiences. Engineered ultra-low latency audio/video streaming interfaces using LiveKit and Deepgram, and designed high-density analytics dashboards leveraging AG Grid Enterprise and Recharts to visualize real-time agent telemetry and performance metrics.",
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
    color: "bg-[#1069D7]",
    videoSrc: "/videos/trugen-platform.mp4",
    website: "https://www.trugen.ai/",
  },
  {
    title: "PowerOps",
    description:
      "A comprehensive analytics and governance platform to analyze, version-control, compare, and self-audit Power BI reports. Built interactive dependency graph visualizers with React Flow and D3.js, canvas-based visual diff tools using Konva, and automated model-auditing dashboards powered by AG Grid Enterprise.",
    role: "Senior Frontend Developer",
    tags: [
      "NextJS",
      "TypeScript",
      "TailwindCSS",
      "AG Grid",
      "Zustand",
      "React-flow",
    ],
    color: "bg-[#1069D7]",
    videoSrc: "/videos/powerops.mp4",
    website: "https://www.powerops.app/",
  },
  {
    title: "Natifi.ai",
    description:
      "A high-scale, no-code drag-and-drop web app builder empowering SMEs and enterprise clients to rapidly construct custom web applications. Architected a multi-level canvas using React Flow, engineered a highly reusable design system component library, and optimized core rendering performance by ~50% through strategic memoization and state decoupling.",
    role: "Frontend Developer",
    tags: ["NextJS", "TypeScript", "TailwindCSS", "Redux", "React-flow"],
    color: "bg-[#1069D7]",
    videoSrc: "/videos/natifi.mp4",
    website: "https://www.natifi.ai/",
  },
  {
    title: "CargoTrack",
    description:
      "Engineered and optimized the web platform for a top Saudi Arabian relocation provider. Slashed First Contentful Paint (FCP) by ~56% (8.0s to 3.5s) using aggressive bundle optimization, dynamic imports, and Motion animations, while building Zod/Resend lead funnels and driving regional SEO growth.",
    role: "Senior Frontend Developer",
    tags: [
      "NextJS",
      "React",
      "TypeScript",
      "TailwindCSS",
      "Motion",
      "Zod",
      "Resend",
    ],
    color: "bg-[#1069D7]",
    videoSrc: "/videos/cargotrack.mp4",
    website: "https://www.cargotrack.co/",
    github: "https://github.com/afham/cargo-track-website",
  },
  {
    title: "YTubeSubtitles",
    description:
      "A high-throughput transcript extractor for YouTube videos built on Next.js 16 and React 19. Utilizes `ytdl-core` and `youtube-dl-exec` for multi-source parsing, Shadcn/Base UI for a modern component system, Upstash Redis for edge rate-limiting, and programmatic SEO for organic reach.",
    role: "Frontend Developer",
    tags: [
      "NextJS",
      "React",
      "TypeScript",
      "TailwindCSS",
      "Shadcn UI",
      "Base UI",
      "Upstash Redis",
      "ytdl",
    ],
    color: "bg-[#1069D7]",
    videoSrc: "/videos/ytubesubtitles.mp4",
    website: "https://www.ytubesubtitles.com/",
    github: "https://github.com/afham/YTubeSubtitles",
  },
];
