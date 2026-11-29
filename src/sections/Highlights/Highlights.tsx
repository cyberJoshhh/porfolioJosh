import Link from "next/link";
import { Glow } from "@/components/ui/Decor";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HIGHLIGHTS } from "@/constants/site";
import { projects } from "@/data/projects";

export function Highlights() {
  const titleById = new Map(projects.map((project) => [project.id, project.title]));

  return (
    <section id="highlights" className="relative overflow-hidden py-24 sm:py-28">
      <Glow className="top-10 -left-40 size-[26rem]" />
      <div className="max-w-page relative mx-auto px-5 sm:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            eyebrow={HIGHLIGHTS.eyebrow}
            title={HIGHLIGHTS.title}
            className="lg:col-span-7"
          />
          <p className="text-ash max-w-[30rem] lg:col-span-5">{HIGHLIGHTS.intro}</p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.items.map((item) => (
            <li
              key={item.title}
              className="border-line bg-coal flex flex-col rounded-lg border p-7"
            >
              <h3 className="heading text-lg">{item.title}</h3>
              <p className="text-ash mt-3 text-[0.95rem]">{item.description}</p>
              <p className="mt-auto pt-5 text-sm">
                <span className="text-ash">{HIGHLIGHTS.seenIn}: </span>
                {item.projects.map((id, index) => (
                  <span key={id}>
                    {index > 0 ? ", " : null}
                    <Link
                      href={`/projects/${id}`}
                      className="text-accent font-medium underline-offset-4 hover:underline"
                    >
                      {titleById.get(id) ?? id}
                    </Link>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
