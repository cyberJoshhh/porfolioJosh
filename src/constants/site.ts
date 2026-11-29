import type { FaqItem, Highlight, NavLink, ProcessStep, Service, Title } from "@/types";

/**
 * All page copy lives in this file so wording can be edited in one place.
 * Anything marked DRAFT is wording written on Joshua's behalf: confirm it is
 * true to how he actually works before publishing.
 */

export const SITE = {
  name: "Joshua Diploma",
  role: "Full-stack developer",
  tagline: "Web applications, back-end systems and payment integrations.",
  description:
    "Joshua Diploma is a full-stack developer who builds web applications, back-end systems and payment integrations. His projects include a voucher WiFi captive portal and a teacher–parent system for kindergarten classes.",
  // The deployed address. It feeds the canonical tag, sitemap, robots.txt and structured data.
  url: "https://porfolio-josh-jykj.vercel.app",
} as const;

// Search and social metadata, drawn from wording that is already on the site.
export const SEO = {
  // Kept under 60 characters so search results don't truncate it.
  title: "Joshua Diploma | Full-Stack Developer",
  keywords: [
    "Joshua Diploma",
    "full stack developer",
    "web developer",
    "back-end developer",
    "captive portal",
    "payment integration",
    "PayMongo",
    "Django",
    "React",
    "Node.js",
    "portfolio",
  ],
} as const;

export const CONTACT = {
  email: "josh.waa000@gmail.com",
  // Leave both empty to hide the phone line in the contact section.
  phone: "",
  phoneHref: "",
  ctaLabel: "Get in touch",
  // Web3Forms access key for the contact form. Get one free at https://web3forms.com
  // using the inbox that should receive messages. It is public by design (it is
  // sent from the visitor's browser). While it is empty, the form opens the
  // visitor's email app instead, so the site still works.
  // NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in Vercel overrides this value.
  web3formsKey: "",
} as const;

// Profile links. An empty href hides the link everywhere it is used.
// TODO (Joshua): add the LinkedIn profile URL here. It is not set because no
// verified URL exists in the project.
export const LINKS = {
  github: { label: "GitHub", href: "https://github.com/cyberJoshhh" },
  linkedin: { label: "LinkedIn", href: "" },
} as const;

// Absolute paths, so the same links work from the project pages too.
export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#work" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const ROLES = ["Full-Stack Developer"] as const;

export const HERO = {
  greeting: "Hi, I'm Joshua Diploma",
  title: {
    before: "I build digital experiences and systems that solve",
    accent: "real-world problems",
  } satisfies Title,
  intro:
    "I'm a full-stack developer focused on modern web applications, reliable back-end systems, and practical solutions that make everyday processes simpler.",
  primaryCta: "View projects",
  secondaryCta: "Get in touch",
  // The words that circle around the badge.
  badge: "Full-stack developer ✳ Joshua Diploma ✳ ",
} as const;

// DRAFT: the approach and interests are written on Joshua's behalf from the
// previous About text and his projects. Confirm they sound like him.
export const ABOUT = {
  eyebrow: "About",
  title: { before: "A developer who likes", accent: "practical software" } satisfies Title,
  paragraphs: [
    "I work on both sides of an application: React interfaces on the front, and Node.js or Django back ends, databases and integrations behind them.",
    "I enjoy replacing a manual process with something people can use without instructions, such as a payment that activates WiFi access on its own, or dashboards that give teachers and parents the same picture of a child's progress.",
    "When a problem is unclear, I start with the workflow: who uses the system and what they need to do. I shape the data and the API around that, then build the screens on top.",
  ],
  focusHeading: "Where I focus",
  focus: [
    {
      title: "Back end and data",
      body: "APIs, authentication, and databases in MongoDB and MySQL.",
    },
    {
      title: "Payments and integrations",
      body: "PayMongo payments, WifiDog, and email delivery through Brevo.",
    },
    {
      title: "Dashboards and reporting",
      body: "Role-based dashboards with charts, evaluation forms and student reports.",
    },
    {
      title: "Front end",
      body: "Responsive interfaces in React, Tailwind CSS and Bootstrap.",
    },
  ],
  cta: "View projects",
  photoAlt: "Joshua Diploma, smiling, in a black blazer and a white shirt.",
} as const;

export const SERVICES = {
  eyebrow: "What I do",
  title: { before: "Areas of", accent: "development" } satisfies Title,
  items: [
    {
      title: "Web Development",
      description:
        "Responsive websites in HTML, CSS and JavaScript, such as the RPR 1030 Corporation company site.",
    },
    {
      title: "Full-Stack Development",
      description:
        "Complete applications from database to interface, such as the Teacher–Parent system built with Django and MySQL.",
    },
    {
      title: "Back-End Development",
      description:
        "REST APIs, authentication, and payment integration with Node.js, Express and PayMongo.",
    },
    {
      title: "Front-End Development",
      description:
        "React interfaces styled with Tailwind CSS or Bootstrap, built from design files into responsive screens.",
    },
  ] satisfies Service[],
} as const;

export const SKILLS = {
  eyebrow: "Skills",
  title: { before: "Technologies I", accent: "work with" } satisfies Title,
  intro: "The languages, frameworks and tools I use, grouped by where they sit in a project.",
  cta: "View projects",
} as const;

export const WORK = {
  eyebrow: "Projects",
  title: { before: "Selected", accent: "projects" } satisfies Title,
  intro: "Three projects, each with the problem it addressed, what was built and what my part was.",
  caseStudy: "Read case study",
  roleLabel: "My role",
} as const;

// Labels on the individual project pages (src/app/projects/[id]).
export const PROJECT_PAGE = {
  back: "All projects",
  challenge: "The challenge",
  solution: "The solution",
  role: "My role",
  contributions: "What I did",
  highlights: "Technical highlights",
  screenshots: "Screenshots",
  builtWith: "Built with",
  next: "Next project",
  ctaTitle: { before: "Want to talk about", accent: "a project?" } satisfies Title,
  cta: "Get in touch",
} as const;

// Each highlight is backed by the source code or the live product of the
// projects it names. Nothing here is a claim without a project behind it.
export const HIGHLIGHTS = {
  eyebrow: "Technical highlights",
  title: { before: "What I've", accent: "built into them" } satisfies Title,
  intro: "The engineering behind the projects, and where each piece shows up.",
  seenIn: "Seen in",
  items: [
    {
      title: "Authentication and authorization",
      description:
        "Role-based access for teachers and parents, password changes, and password reset by email.",
      projects: ["teacher-parent"],
    },
    {
      title: "Payment gateway integration",
      description:
        "Online payments through PayMongo, where a verified webhook confirms the payment and issues the voucher automatically.",
      projects: ["orange-wifi"],
    },
    {
      title: "Database design",
      description:
        "A relational model in MySQL for students, school years, evaluation forms, announcements, events and messages.",
      projects: ["teacher-parent"],
    },
    {
      title: "Dashboards and reporting",
      description:
        "Teacher and parent dashboards with performance charts, evaluation checklists and a full student report.",
      projects: ["teacher-parent"],
    },
    {
      title: "REST APIs and system integrations",
      description:
        "Express APIs behind the captive portal's payment flow and admin dashboard, working with PayMongo and the WifiDog gateway.",
      projects: ["orange-wifi"],
    },
    {
      title: "Messaging",
      description:
        "Direct and group messages with file attachments and unread counts between teachers and parents.",
      projects: ["teacher-parent"],
    },
  ] satisfies Highlight[],
} as const;

// Shown only when src/data/experience.ts or src/data/education.ts has entries.
export const BACKGROUND = {
  eyebrow: "Background",
  title: { before: "Experience &", accent: "education" } satisfies Title,
  experienceHeading: "Professional experience",
  educationHeading: "Education and certifications",
} as const;

// DRAFT: the four stages and their wording follow the brief; edit to match how
// Joshua actually works.
export const PROCESS = {
  eyebrow: "Approach",
  title: { before: "How I", accent: "work" } satisfies Title,
  steps: [
    {
      title: "Understand",
      body: "I start with the requirements: who will use the system, what they need to do, and what problem it has to solve.",
    },
    {
      title: "Plan",
      body: "I settle the architecture and the technologies, and outline the implementation before building it.",
    },
    {
      title: "Develop",
      body: "I build the features, connect the front end to the back end, and test as I go.",
    },
    {
      title: "Deliver",
      body: "I deploy, check it works in its real environment, refine what needs it, and maintain it where the project calls for that.",
    },
  ] satisfies ProcessStep[],
} as const;

// DRAFT: the answers on availability and working in existing code are
// statements on Joshua's behalf. Confirm them.
export const FAQ = {
  eyebrow: "FAQ",
  title: { before: "Common", accent: "questions" } satisfies Title,
  items: [
    {
      question: "What types of applications do you develop?",
      answer:
        "Web applications and the systems behind them: role-based dashboards, messaging and reporting tools, payment flows, captive portals and company websites. The projects above show examples.",
    },
    {
      question: "What technologies do you work with?",
      answer:
        "React, JavaScript, Tailwind CSS and Bootstrap on the front end. Node.js, Express, Python and Django on the back end. MongoDB and MySQL for data, and PayMongo for payments. The full list is under Skills.",
    },
    {
      question: "Do you handle both frontend and backend development?",
      answer:
        "Yes. I built the Teacher–Parent system across the full stack. On the Orange WiFi Captive Portal, a team project, I worked on the admin dashboard and the back-end API.",
    },
    {
      question: "Can you contribute to an existing project?",
      answer:
        "Yes. I use Git and GitHub and have worked in repositories shared with other developers. Send me the repository and what needs doing.",
    },
    {
      question: "Are you open to freelance work and collaborations?",
      answer:
        "Yes. If you have a project, an idea or a collaboration in mind, send me a message and we can talk through it.",
    },
  ] satisfies FaqItem[],
} as const;

export const CONTACT_SECTION = {
  eyebrow: "Contact",
  title: { before: "Get in", accent: "touch" } satisfies Title,
  formTitle: "Send a message",
  emailLabel: "Email",
  phoneLabel: "Call or text",
  linksLabel: "Elsewhere",
  intro:
    "Have a project in mind, an interesting idea, or an opportunity to collaborate? I'd be happy to hear from you.",
  fields: {
    name: "Name",
    namePlaceholder: "Your full name",
    email: "Email address",
    emailPlaceholder: "you@example.com",
    organization: "Company or organization",
    organizationHint: "Optional",
    message: "Message",
    messagePlaceholder:
      "Tell me about the project or opportunity: what it is, what you need, and any timeline.",
  },
  // Shown when no Web3Forms key is set: the form opens the visitor's email app.
  submit: "Compose email",
  submitHint: "This opens your email app with your message ready to send.",
  // Shown when the form sends the message itself.
  send: "Send message",
  sending: "Sending...",
  sendHint:
    "Your message goes straight to Joshua's inbox, passed on by the form service Web3Forms.",
  success: "Thank you. Your message is on its way to Joshua.",
  error: "That didn't go through. Please try again, or use your email app instead.",
  fallbackCta: "Open my email app instead",
  mailOpened: "Your email app should have opened. Press send there to finish.",
  subject: "Message from your portfolio",
} as const;

export const FOOTER = {
  navHeading: "On this page",
  copyright: "All rights reserved.",
} as const;
