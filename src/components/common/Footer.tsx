import { Asterisk } from "@/components/ui/Asterisk";
import { CONTACT, FOOTER, LINKS, NAV_LINKS, SITE } from "@/constants/site";

const LINK_CLASS = "text-ash hover:text-accent transition-colors";

export function Footer() {
  // A profile link with no URL set is left out rather than shown broken.
  const profiles = [LINKS.github, LINKS.linkedin].filter((link) => link.href !== "");

  return (
    <footer className="border-line bg-night border-t py-12">
      <div className="max-w-page mx-auto flex flex-col gap-10 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xl font-semibold tracking-[0.06em] uppercase">
            <Asterisk filled className="text-accent size-6" />
            {SITE.name}
          </p>
          <p className="text-ash mt-3 max-w-[36ch]">{SITE.tagline}</p>
        </div>

        <nav aria-label={FOOTER.navHeading}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium tracking-[0.08em] uppercase">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={LINK_CLASS}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="max-w-page text-ash mx-auto mt-10 flex flex-col gap-4 px-5 text-sm sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name}. {FOOTER.copyright}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {profiles.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${CONTACT.email}`} className={LINK_CLASS}>
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
