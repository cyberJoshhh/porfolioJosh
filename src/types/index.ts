/** A heading: plain words in uppercase sans, the accent in italic serif. */
export interface Title {
  before?: string;
  accent: string;
  after?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** Used in the URL: /projects/<id>. */
  id: string;
  title: string;
  /** What kind of project it is, e.g. "Corporate website". */
  category: string;
  /** One or two sentences: what it is. Shown on the card and as the page intro. */
  summary: string;
  /** The problem or challenge it addresses. */
  challenge: string;
  /** What was built in response. One paragraph per entry. */
  solution: string[];
  /** The author's confirmed role. Leave out until confirmed: the row is hidden. */
  role?: string;
  /** What the author did, point by point. Only confirmed contributions. */
  contributions?: string[];
  /** Technical points that are backed by the source code or the live product. */
  highlights: string[];
  /** The main tools used. */
  tools: string[];
  /** A screenshot in public/projects/. null shows a titled placeholder. */
  image: {
    src: string;
    alt: string;
  } | null;
  /** More real screenshots, shown on the project page. Never mock-ups. */
  gallery?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  /** Skip any link whose href is "#" at render time. */
  links: ProjectLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface Service {
  title: string;
  description: string;
}

export interface Highlight {
  title: string;
  description: string;
  /** Ids of the projects that show it. */
  projects: string[];
}

export interface ProcessStep {
  title: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ExperienceEntry {
  company: string;
  position: string;
  /** e.g. "2024 – Present" */
  dates: string;
  responsibilities: string[];
}

export interface EducationEntry {
  institution: string;
  /** Degree, course or certification name. */
  title: string;
  dates: string;
  note?: string;
}
