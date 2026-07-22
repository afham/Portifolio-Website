import { Badge } from "@/components/shared/Badge";
import BlurText from "@/components/ui/BlurText/BlurText";
import LogoLoop from "@/components/ui/LogoLoop/LogoLoop";
import { DotGridBanner } from "@/components/ui/Prism/DotGridBanner";
import TextType from "@/components/ui/TextType/TextType";
import { techs } from "@/data/techs.data";
import { Button } from "@heroui/button";
import { DownloadIcon, GripIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-50">
      <div className="w-full h-[600px] absolute top-0 left-0 lg:block hidden">
        {/* <Prism
                    suspendWhenOffscreen
                    animationType="rotate"
                    timeScale={0.5}
                    height={3}
                    baseWidth={5.5}
                    scale={3.6}
                    hueShift={0}
                    colorFrequency={1}
                    noise={0}
                    glow={1}
                /> */}
        <DotGridBanner
          dotColor="#383838"
          className="h-[37rem] flex items-center justify-center"
        ></DotGridBanner>
      </div>
      <div className="w-full h-[600px] top-0 left-0 lg:hidden block absolute">
        {/* <Image
          className="object-cover w-full h-[75%]"
          src="/images/bg.png"
          alt="Hero"
          width={1000}
          height={1000}
        /> */}
        <DotGridBanner
          dotColor="#383838"
          className="h-[37rem] flex items-center justify-center "
        ></DotGridBanner>
      </div>
      <main className="relative z-10 mt-10 space-y-10">
        <Badge>Welcome to my Website !</Badge>
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center gap-4">
            <BlurText
              text="Hello, Iam"
              delay={150}
              animateBy="words"
              direction="top"
              className="sm:text-6xl md:text-7xl text-3xl sm:mb-5 mb-3 text-white font-semibold break"
            />
            <BlurText
              text="Afham M.K"
              delay={150}
              animateBy="words"
              direction="top"
              className="sm:text-6xl md:text-7xl text-3xl sm:mb-5 mb-3 text-[#194BFD] font-bold break"
            />
            {/* <BlurText
              text="Afham M.K"
              delay={150}
              animateBy="words"
              direction="top"
              className="sm:text-6xl md:text-7xl text-3xl text-white font-(family-name:--font-great-vibes) font-light tracking-wide"
            /> */}
          </div>
          <BlurText
            text="Frontend Developer"
            delay={150}
            animateBy="words"
            direction="bottom"
            className="sm:text-4xl md:text-5xl text-xl text-white font-semibold"
          />
          <div className="relative flex items-center justify-center mt-5">
            <TextType
              initialDelay={600}
              text={
                "Passionate about turning complex ideas into fast, elegant, and production-ready web applications."
              }
              typingSpeed={30}
              pauseDuration={1500}
              showCursor={false}
              textColors={["#d8d8d8"]}
              className="relative z-10 sm:text-base text-sm text-white/50 text-center px-6 w-fit mx-auto flex items-center gap-2 font-light"
            />
            <div className="bg-black/50 w-full h-full blur-lg absolute top-0 left-0 z-0" />
          </div>
        </div>
        <div className="flex items-center justify-center gap-5">
          <Link href="#contacts">
            <Button
              className="text-sm sm:text-base bg-white text-black"
              size="lg"
              variant="flat"
              color="primary"
            >
              Get in touch
            </Button>
          </Link>
          <Link href="#about-me">
            <Button
              className="bg-white/10 border-white/20 text-white  text-sm sm:text-base"
              size="lg"
              variant="flat"
            >
              About me
            </Button>
          </Link>
          <Link href="/documents/cv.pdf" download="Afham_mk-resume-2026.pdf">
            <Button
              className="text-sm sm:text-base bg-[#194BFD] gap-1 text-white"
              size="lg"
              variant="flat"
              color="primary"
              endContent={<DownloadIcon size={20} />}
            >
              My Resume
            </Button>
          </Link>
        </div>
      </main>
      <div className="h-[8rem] max-w-5xl mx-auto relative overflow-hidden mt-20">
        <LogoLoop
          logos={techs}
          speed={60}
          direction="left"
          logoHeight={30}
          gap={40}
          pauseOnHover
          fadeOut
          fadeOutColor="#000000"
          ariaLabel="Technology partners"
        />
      </div>
    </section>
  );
}
