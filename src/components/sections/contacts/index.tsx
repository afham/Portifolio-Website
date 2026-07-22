import { Badge } from "@/components/shared/Badge";
import BlurText from "@/components/ui/BlurText/BlurText";
import { PhoneIcon } from "lucide-react";
import { Profile } from "../about-me/Profile";
import { ContactForm } from "./ContactForm";

export function ContactsSection() {
  return (
    <section
      id="contacts"
      className="max-w-5xl mx-auto flex flex-col items-center justify-center scroll-mt-20"
    >
      <Badge>
        <PhoneIcon className="size-4" />
        Contact
      </Badge>
      <div className="flex items-center sm:gap-4 gap-2 mt-5">
        <BlurText
          text="Want to Connect?"
          delay={150}
          animateBy="words"
          direction="top"
          className="md:text-7xl sm:text-4xl text-3xl md:mb-5 sm:mb-3 mb-1 text-white font-semibold break"
        />
      </div>
      <div className="flex items-center gap-4"></div>
      <main className="mt-5 w-full flex md:flex-row flex-col-reverse items-start justify-center gap-10">
        <ContactForm />
      </main>
    </section>
  );
}
