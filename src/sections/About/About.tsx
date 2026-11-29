import { ButtonLink } from "@/components/ui/Button";
import { Glow, Sparkle } from "@/components/ui/Decor";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT } from "@/constants/site";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28">
      <Glow className="top-10 -left-40 size-[28rem]" />
      <Sparkle className="top-16 right-[6%] size-4" delay={0.6} />
      <Sparkle className="right-[44%] bottom-20 size-3" delay={2} />
      <div className="max-w-page relative mx-auto grid items-start gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading eyebrow={ABOUT.eyebrow} title={ABOUT.title} />

          <div className="text-ash mt-6 max-w-[38rem] space-y-4">
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <ButtonLink href="#work" className="mt-9">
            {ABOUT.cta}
          </ButtonLink>
        </div>

        <div className="lg:col-span-5">
          <h3 className="eyebrow">{ABOUT.focusHeading}</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {ABOUT.focus.map((item) => (
              <li key={item.title} className="border-line bg-coal rounded-lg border p-5">
                <p className="font-semibold">{item.title}</p>
                <p className="text-ash mt-1 text-[0.95rem]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
