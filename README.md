# Joshua Diploma — Portfolio

A developer portfolio for Joshua Diploma: who he is, the technologies he works
with, what he has built and what his part was, and how to contact him. One
home page plus a case-study page for each project (`/projects/<id>`).

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · no backend.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Before every push:

```bash
npm run typecheck
npm run lint
npm run build
```

## Edit the content

All words live in data files. Components don't need touching for copy changes.

| File                     | Holds                                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `src/constants/site.ts`  | Name, URL, SEO, contact details, profile links, nav, hero, about, services, highlights, approach, FAQ, contact form text |
| `src/data/projects.ts`   | Projects: category, summary, challenge, solution, role, highlights, tools, screenshot, links                             |
| `src/data/skills.ts`     | The Skills section, in five groups                                                                                       |
| `src/data/experience.ts` | Professional experience (empty until confirmed)                                                                          |
| `src/data/education.ts`  | Education and certifications (empty until confirmed)                                                                     |

Anything marked `DRAFT` was written on Joshua's behalf and needs his sign-off.
Lines marked `TODO` or "TO CONFIRM" are facts only Joshua can supply.

### Still to add

- **LinkedIn:** set `LINKS.linkedin.href` in `site.ts`. Until then it is hidden.
- **Experience and education:** fill `experience.ts` / `education.ts`. The
  Background section appears on the home page once either has an entry.
- **Screenshot** of the Teacher–Parent system: save to `public/projects/`, then set
  `image` in `projects.ts`. Until then its card shows a titled board.
- **Teacher–Parent source link:** add it to `links` in `projects.ts` after the
  credentials in that public repo are rotated (see the note at the top of the file).
- **Phone (optional):** `CONTACT.phone` / `CONTACT.phoneHref` in `site.ts`.

## Contact form

The form posts to [Web3Forms](https://web3forms.com), which emails the message
on. Get a free access key with Joshua's inbox, then either paste it into
`CONTACT.web3formsKey` in `site.ts` or set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in
Vercel (see `.env.example`). Until a key is set, the form opens the visitor's
email app instead, so it never breaks.

## Deploy

Vercel detects Next.js from `vercel.json`. No environment variables are required.

## Design

See `DESIGN.md`.
