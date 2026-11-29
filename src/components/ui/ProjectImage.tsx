import Image from "next/image";
import type { Project } from "@/types";
import { Asterisk } from "./Asterisk";

/** The project's screenshot, or a titled board when there is none yet. */
export function ProjectImage({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <div className="border-line bg-night relative aspect-[16/9] overflow-hidden border-b">
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        <div aria-hidden className="absolute inset-0 flex items-end justify-between gap-6 p-7">
          <p className="accent text-accent max-w-[14ch] text-3xl leading-[1.05] sm:text-4xl">
            {project.title}
          </p>
          <Asterisk className="text-accent/60 size-16 shrink-0" />
        </div>
      )}
    </div>
  );
}
