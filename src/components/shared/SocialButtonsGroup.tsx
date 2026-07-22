import { Button } from "@heroui/button";
import { cn } from "@heroui/theme";
import { Tooltip } from "@heroui/tooltip";
import { DownloadIcon, MailIcon } from "lucide-react";
import Link from "next/link";
import { ComponentProps } from "react";
import GithubIcon from "../icons/GithubIcon";
import WhatsAppIcon from "../icons/WhatsAppIcon";

export function SocialButtonsGroup(props: ComponentProps<"div">) {
  return (
    <div {...props} className={cn("flex items-center gap-2", props.className)}>
      <Link href="https://github.com/afham" target="_blank">
        <Tooltip content="Github">
          <Button variant="bordered" isIconOnly className="bg-content2">
            <GithubIcon className="size-4" />
            <span className="sr-only">Github</span>
          </Button>
        </Tooltip>
      </Link>
      <Link href="mailto:afhammk8@gmail.com" target="_blank">
        <Tooltip content="Email">
          <Button variant="bordered" isIconOnly className="bg-content2">
            <MailIcon className="size-4" />
            <span className="sr-only">E-mail</span>
          </Button>
        </Tooltip>
      </Link>
      <Link href="https://wa.me/918157931468" target="_blank">
        <Tooltip content="WhatsApp">
          <Button variant="bordered" isIconOnly className="bg-content2">
            <WhatsAppIcon className="size-4" />
            <span className="sr-only">WhatsApp</span>
          </Button>
        </Tooltip>
      </Link>
      <Link href="/documents/cv.pdf" download="Afham_mk-resume-2026.pdf">
        <Tooltip content="Download Resume">
          <Button variant="bordered" isIconOnly className="bg-content2">
            <DownloadIcon className="size-4" />
            <span className="sr-only">Resume</span>
          </Button>
        </Tooltip>
      </Link>
    </div>
  );
}
