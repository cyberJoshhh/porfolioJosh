import { SectionHeading } from "@/components/ui/SectionHeading";
import { BACKGROUND } from "@/constants/site";
import { education } from "@/data/education";
import { experience } from "@/data/experience";

/**
 * Experience and education. Renders nothing until src/data/experience.ts or
 * src/data/education.ts has confirmed entries, so the page never shows an empty
 * or invented timeline.
 */
export function Background() {
  if (experience.length === 0 && education.length === 0) return null;

  return (
    <section
      id="background"
      className="border-line relative overflow-hidden border-t py-24 sm:py-28"
    >
      <div className="max-w-page relative mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow={BACKGROUND.eyebrow} title={BACKGROUND.title} />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {experience.length > 0 ? (
            <div>
              <h3 className="eyebrow">{BACKGROUND.experienceHeading}</h3>
              <ol className="border-line mt-6 space-y-8 border-l pl-6">
                {experience.map((entry) => (
                  <li key={`${entry.company}-${entry.dates}`}>
                    <p className="text-ash text-sm">{entry.dates}</p>
                    <h4 className="mt-1 text-lg font-semibold">{entry.position}</h4>
                    <p className="text-accent">{entry.company}</p>
                    <ul className="text-ash mt-3 list-disc space-y-1 pl-5 text-[0.95rem]">
                      {entry.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {education.length > 0 ? (
            <div>
              <h3 className="eyebrow">{BACKGROUND.educationHeading}</h3>
              <ol className="border-line mt-6 space-y-8 border-l pl-6">
                {education.map((entry) => (
                  <li key={`${entry.institution}-${entry.title}`}>
                    <p className="text-ash text-sm">{entry.dates}</p>
                    <h4 className="mt-1 text-lg font-semibold">{entry.title}</h4>
                    <p className="text-accent">{entry.institution}</p>
                    {entry.note ? (
                      <p className="text-ash mt-2 text-[0.95rem]">{entry.note}</p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
