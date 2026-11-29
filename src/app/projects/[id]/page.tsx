import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/common/Footer";
import { Navbar } from "@/components/common/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { Glow } from "@/components/ui/Decor";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { Asterisk } from "@/components/ui/Asterisk";
import { TitleText } from "@/components/ui/SectionHeading";
import { PROJECT_PAGE, SITE } from "@/constants/site";
import { projects } from "@/data/projects";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Only the listed projects exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `${SITE.url}/projects/${project.id}` },
    openGraph: { title: `${project.title} | ${SITE.name}`, description: project.summary },
  };
}

const LABEL = "text-accent text-xs font-semibold tracking-[0.08em] uppercase";

export default async function ProjectPage({ params }: PageProps) {
  const { id } = await params;
  const index = projects.findIndex((item) => item.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const links = project.links.filter((link) => link.href !== "#");

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
          <Glow className="-top-40 right-[-12%] size-[30rem]" />
          <div className="max-w-page relative mx-auto px-5 sm:px-8">
            <Link
              href="/#work"
              className="text-ash hover:text-accent inline-flex items-center gap-2 text-sm font-medium tracking-[0.06em] uppercase transition-colors"
            >
              <ArrowLeft aria-hidden className="size-4" />
              {PROJECT_PAGE.back}
            </Link>

            <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
              <div className={project.image ? "lg:col-span-7" : "lg:col-span-9"}>
                <p className="eyebrow">
                  <Asterisk filled className="size-3" />
                  {project.category}
                </p>
                <h1 className="heading mt-4 text-[clamp(2rem,4.6vw,3.4rem)]">{project.title}</h1>
                <p className="text-ash mt-6 max-w-[38rem] text-lg">{project.summary}</p>

                {links.length > 0 ? (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {links.map((link, i) => (
                      <ButtonLink
                        key={link.label}
                        href={link.href}
                        variant={i === 0 ? "accent" : "ghost"}
                      >
                        {link.label}
                      </ButtonLink>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* No screenshot, no panel: the title is already the heading beside it. */}
              {project.image ? (
                <div className="border-line overflow-hidden rounded-lg border lg:col-span-5">
                  <ProjectImage project={project} sizes="(min-width: 1024px) 28rem, 100vw" />
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="bg-coal py-16 sm:py-20">
          <div className="max-w-page mx-auto grid gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <h2 className={LABEL}>{PROJECT_PAGE.challenge}</h2>
                <p className="text-ash mt-3 max-w-[40rem]">{project.challenge}</p>
              </div>

              <div>
                <h2 className={LABEL}>{PROJECT_PAGE.solution}</h2>
                <div className="text-ash mt-3 max-w-[40rem] space-y-4">
                  {project.solution.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div>
                <h2 className={LABEL}>{PROJECT_PAGE.highlights}</h2>
                <ul className="mt-4 max-w-[40rem] space-y-3">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        aria-hidden
                        className="text-accent mt-1 size-4 shrink-0"
                        strokeWidth={3}
                      />
                      <span className="text-ash">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.gallery?.length ? (
                <div>
                  <h2 className={LABEL}>{PROJECT_PAGE.screenshots}</h2>
                  <ul className="mt-4 space-y-6">
                    {project.gallery.map((shot) => (
                      <li key={shot.src}>
                        <figure>
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            width={1280}
                            height={800}
                            sizes="(min-width: 1024px) 40rem, 100vw"
                            className="border-line h-auto w-full rounded-lg border"
                          />
                          <figcaption className="text-ash mt-3 text-sm">{shot.caption}</figcaption>
                        </figure>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <aside className="space-y-8 lg:col-span-5">
              {project.role || project.contributions?.length ? (
                <div className="border-line bg-smoke rounded-lg border p-6">
                  <h2 className={LABEL}>{PROJECT_PAGE.role}</h2>
                  {project.role ? <p className="mt-3 text-lg font-medium">{project.role}</p> : null}
                  {project.contributions?.length ? (
                    <>
                      <h3 className="mt-5 text-sm font-semibold">{PROJECT_PAGE.contributions}</h3>
                      <ul className="text-ash mt-2 list-disc space-y-1.5 pl-5 text-[0.95rem]">
                        {project.contributions.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>
              ) : null}

              <div className="border-line bg-smoke rounded-lg border p-6">
                <h2 className={LABEL}>{PROJECT_PAGE.builtWith}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <li key={tool} className="bg-night rounded-md px-3 py-1.5 text-sm font-medium">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-page mx-auto flex flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">{PROJECT_PAGE.next}</p>
              <Link
                href={`/projects/${next.id}`}
                className="heading hover:text-accent mt-3 block text-2xl transition-colors"
              >
                {next.title}
              </Link>
            </div>
            <div>
              <p className="heading text-2xl">
                <TitleText title={PROJECT_PAGE.ctaTitle} />
              </p>
              <ButtonLink href="/#contact" className="mt-4">
                {PROJECT_PAGE.cta}
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
