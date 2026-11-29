import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Asterisk } from "@/components/ui/Asterisk";
import { buttonStyles } from "@/components/ui/Button";
import { Glow } from "@/components/ui/Decor";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WORK } from "@/constants/site";
import { projects } from "@/data/projects";

export function Work() {
  return (
    <section id="work" className="bg-coal relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden
        className="bg-dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_25%,#000_75%,transparent)]"
      />
      <Glow className="top-1/3 -right-32 size-[26rem]" />
      <Asterisk className="text-accent/70 pointer-events-none absolute top-24 -left-14 hidden size-40 lg:block" />

      <div className="max-w-page relative mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow={WORK.eyebrow} title={WORK.title} align="center" />
        <p className="text-ash mx-auto mt-5 max-w-[34rem] text-center">{WORK.intro}</p>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const liveLink = project.links.find((link) => link.href !== "#");

            return (
              <li
                key={project.id}
                className="border-line bg-smoke flex flex-col overflow-hidden rounded-lg border"
              >
                <ProjectImage
                  project={project}
                  sizes="(min-width: 1024px) 24rem, (min-width: 768px) 50vw, 100vw"
                />

                <article className="flex flex-1 flex-col p-6">
                  <p className="text-accent text-xs font-semibold tracking-[0.08em] uppercase">
                    {project.category}
                  </p>
                  <h3 className="heading mt-2 text-xl">{project.title}</h3>
                  <p className="text-ash mt-3 text-[0.95rem]">{project.summary}</p>

                  {project.role ? (
                    <p className="mt-4 text-[0.95rem]">
                      <span className="text-ash">{WORK.roleLabel}: </span>
                      {project.role}
                    </p>
                  ) : null}

                  <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <li
                        key={tool}
                        className="bg-night rounded-md px-2.5 py-1 text-sm font-medium"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>

                  {/* The case-study button sits at the same height on every card. */}
                  <div className="mt-auto pt-6">
                    <Link
                      href={`/projects/${project.id}`}
                      aria-label={`${WORK.caseStudy}: ${project.title}`}
                      className={buttonStyles({ className: "w-full px-5" })}
                    >
                      {WORK.caseStudy}
                    </Link>
                    <div className="mt-4 min-h-7 text-center">
                      {liveLink ? (
                        <a
                          href={liveLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent inline-flex items-center gap-1.5 text-sm font-semibold tracking-[0.06em] uppercase underline-offset-4 hover:underline"
                        >
                          {liveLink.label}
                          <ArrowUpRight aria-hidden className="size-4" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
