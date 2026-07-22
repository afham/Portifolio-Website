import { GemIcon } from "lucide-react";
import { AnimatedUnderline } from "@/components/shared/AnimatedUnderline";
import { Badge } from "@/components/shared/Badge";
import BlurText from "@/components/ui/BlurText/BlurText";
import FadeContent from "@/components/ui/FadeContent/FadeContent";
import { Profile } from "./Profile";

export function AboutMeSection() {
  return (
    <section
      id="about-me"
      className="max-w-5xl mx-auto flex flex-col items-center justify-center scroll-mt-20"
    >
      <Badge>
        <GemIcon className="size-4" />
        About me
      </Badge>
      <div className="flex items-center gap-4 mt-5">
        <BlurText
          text="Who am I?"
          delay={150}
          animateBy="words"
          direction="top"
          className="sm:text-7xl text-4xl sm:mb-5 mb-3 text-white font-semibold break"
        />
      </div>

      <main className="flex flex-col items-center justify-center w-full mt-10">
        <div className="flex flex-col w-full relative z-10">
          <Profile />
          <FadeContent className="p-[1px] bg-gradient-to-r from-white/10 via-white/50 to-white/10 rounded-xl rounded-t-none">
            <div className="flex flex-col gap-2 bg-black/80 backdrop-blur-sm rounded-xl rounded-t-none px-4 py-10">
              <p className="text-white/50 text-sm text-justify sm:text-left">
                I'm a Frontend Developer with 5.5+ years of experience building
                scalable web applications, enterprise software, and real-time
                conversational AI platforms.
              </p>
              <p className="text-white/50 text-sm text-justify sm:text-left">
                Experienced in architecting React and Next.js applications from
                scratch, developing low-latency communication interfaces, and
                creating complex data visualization dashboards.
              </p>
              <p className="text-white/50 text-sm text-justify sm:text-left">
                Strong background in TypeScript, state management, performance
                optimization, and collaborating directly with stakeholders to
                deliver production-ready features.
              </p>
            </div>
          </FadeContent>
        </div>
      </main>
    </section>
  );
}
