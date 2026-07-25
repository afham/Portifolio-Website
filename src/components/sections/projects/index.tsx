import { BriefcaseIcon } from "lucide-react";
import { Badge } from "@/components/shared/Badge";
import BlurText from "@/components/ui/BlurText/BlurText";
import { projects } from "@/data/projects.data";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="max-w-5xl mx-auto flex flex-col items-center justify-center scroll-mt-20"
    >
      <Badge>
        <BriefcaseIcon className="size-4" />
        Projects
      </Badge>
      <div className="flex items-center gap-4 mt-5">
        <BlurText
          text="Featured Projects."
          delay={150}
          animateBy="words"
          direction="top"
          className="sm:text-7xl justify-center text-4xl sm:mb-5 mb-3 text-white font-semibold break"
        />
      </div>

      <main className="grid md:grid-cols-2 grid-cols-1 md:justify-items-start justify-items-center w-full gap-20 mt-10">
        {projects.map((project, index) => (
          <ProjectCard project={project} key={project.title} index={index} />
        ))}
        {/* {projects.length % 2 !== 0 && (
          <YourProjectCard index={projects.length} />
        )} */}
      </main>
    </section>
  );
}
