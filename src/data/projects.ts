import type { Project } from "@/types";

/*
 * Sources for every statement below:
 *  - Orange WiFi Captive Portal: the live site (orange-portal.net), RPR 1030's
 *    own site (which calls the product "Orange WiFi Captive Portal"), and the
 *    wording and stack from Joshua's previous portfolio.
 *  - Teacher–Parent Interaction System: the source code in the public
 *    repositories cyberJoshhh/NITES (final), DjangoChatting and OBDashCapstone
 *    (earlier versions), plus the previous portfolio.
 *  - RPR 1030 Corporation: the live site (rprprime.com). Joshua built the whole
 *    site (confirmed in the previous portfolio).
 *
 * TO CONFIRM WITH JOSHUA before relying on this page:
 *  1. Orange WiFi and Captive Portal were two cards before. They are one project:
 *     RPR's site and the repo README (xybersoft-it/captive-portal, "Orange WiFi:
 *     Managed Captive Portal & Payment System") use the same name.
 *  2. Orange WiFi contributions come from the repo's git history (Joshua's commits,
 *     Sept–Oct 2025: mostly the admin dashboard, server.js, the project and sponsor
 *     controllers, and the first-login page). The old "Back end and security" role
 *     is replaced by "Developer on a team project". It is a 700+ commit team
 *     repo, so Joshua should confirm the wording of each contribution.
 *  3. Payments: the repo README says GCash, QR Ph and cards through PayMongo
 *     (no Maya), so that is what the page says now.
 *  4. Teacher–Parent: the previous card said "full stack". Was it solo or a team
 *     capstone? Add the institution and year if he wants them shown.
 *  5. Source link for Teacher–Parent: the public repo (github.com/cyberJoshhh/NITES)
 *     contains a database password and Django secret key in settings.py. Rotate
 *     them and move them to environment variables before linking it here.
 *  6. A 1280x800 screenshot of the Teacher–Parent system (public/projects/).
 *  7. The two Orange WiFi portal screenshots were rendered from the repo's portal
 *     source (React build, no backend), because the hosted portal is not publicly
 *     reachable. They are real UI with no data. Replace them with screenshots of
 *     the live portal when convenient.
 */
export const projects: Project[] = [
  {
    id: "orange-wifi",
    title: "Orange WiFi Captive Portal",
    category: "Voucher WiFi system",
    summary:
      "A managed captive portal and payment system for RPR 1030 Corporation: customers buy a WiFi voucher online and connect with it.",
    challenge:
      "Selling WiFi access means taking payments, issuing credentials and switching people on. Done by hand, that doesn't work for a public hotspot.",
    solution: [
      "Customers join the WiFi and land on a captive portal where they enter a voucher code or buy one. They pick a plan and pay with GCash, QR Ph or a card through PayMongo. A webhook confirms the payment, and the voucher is generated and delivered automatically.",
      "Behind the portal, an admin dashboard manages sites and gateways, plans and pricing, vouchers and live sessions, with different permissions for administrators, partners and franchisees. Background jobs expire old vouchers and end idle sessions.",
    ],
    role: "Developer on a team project",
    contributions: [
      "Worked on the admin dashboard in the React portal.",
      "Worked on the Express server, including the project and sponsor (advertising) controllers and routes.",
      "Worked on the first-login portal page and the admin sign-in flow.",
    ],
    highlights: [
      "Payment confirmation arrives by PayMongo webhook, so a voucher is issued only after a payment is verified.",
      "JWT-based authentication with role-based access for administrators, partners and franchisees.",
      "Rate limiting, CSRF protection and request sanitizing on the API.",
      "WiFiDog gateway integration, with detection of mobile captive network assistants.",
      "Per-plan bandwidth limits, concurrent-device limits and scheduled cleanup of expired vouchers and idle sessions.",
    ],
    tools: ["React", "Ant Design", "Node.js", "Express", "MongoDB", "PayMongo", "WifiDog"],
    image: {
      src: "/projects/orange.jpg",
      alt: "The Orange WiFi homepage: the headline “The fastest voucher WiFi in the Philippines” beside a voucher card showing time left and connection speed.",
    },
    gallery: [
      {
        src: "/projects/orange-portal-purchase.png",
        alt: "The portal's “Buy WiFi Access” page: the Orange WiFi Portal logo, the headline “Stay Connected, Instantly”, and a form with plan selection, name, email address and mobile number.",
        caption:
          "Customer purchase page. Captured from the project's source without a live backend, so no plans are listed.",
      },
      {
        src: "/projects/orange-portal-admin.png",
        alt: "The admin portal sign-in screen: the Orange WiFi Portal logo beside a username and password form.",
        caption: "Admin sign-in for the management dashboard.",
      },
    ],
    links: [{ label: "Visit live site", href: "https://orange-portal.net/" }],
  },
  {
    id: "teacher-parent",
    title: "Teacher–Parent Interaction System",
    category: "Education system",
    summary:
      "A web platform where kindergarten teachers and parents track each child's development and stay in touch.",
    challenge:
      "Teachers kept parents informed with paper notebooks and group chats, and parents had little to go on between conferences.",
    solution: [
      "Teachers and parents each get their own dashboard. Both complete evaluation checklists for a child across seven developmental areas: cognitive, gross motor, fine motor, receptive language, expressive language, self-help and social-emotional. Scores are tracked as progress and compiled into a full student report.",
      "Teachers can post announcements and events, upload documents, and manage student accounts and school years. Teachers and parents message each other directly or in groups, with file attachments.",
    ],
    role: "Full-stack development",
    highlights: [
      "Role-based access: separate teacher and parent dashboards, password changes, and password reset by email.",
      "Relational data model in MySQL covering students, school years, evaluation forms, announcements, events and messages.",
      "Evaluation forms are built from configurable rows and columns instead of being hard-coded.",
      "Charts of student performance on the dashboards, drawn with Chart.js.",
      "Messaging with direct and group conversations, attachments and unread counts.",
    ],
    tools: ["Python", "Django", "MySQL", "Bootstrap", "JavaScript", "Chart.js"],
    image: null,
    // Source link left out until the credentials in the public repo are rotated
    // (see note 5 above). Repo: https://github.com/cyberJoshhh/NITES
    links: [],
  },
  {
    id: "rpr-1030",
    title: "RPR 1030 Corporation",
    category: "Corporate website",
    summary: "The company website of an ICT system integrator in Tacurong City, Sultan Kudarat.",
    challenge:
      "RPR 1030 needed one site to present its services, clients, partners and contact details, and to promote its new Orange WiFi service.",
    solution: [
      "A single-page company profile with anchored navigation: about, mission and vision, services, clients, partners, why choose RPR 1030, contact, and the privacy policy and terms for its guest WiFi.",
      "Services are grouped into five categories: auxiliary/ELV, solar-powered devices, AI solutions, cyber security and cloud services. A banner and a featured-product card link to Orange WiFi.",
    ],
    role: "Design and development of the whole site",
    highlights: [
      "Content structured so each service category and its sub-services read at a glance.",
      "Cross-links to the Orange WiFi portal from the top banner, a featured-product card and a service card.",
      "Privacy policy and terms for the guest WiFi published on the same page.",
    ],
    tools: ["HTML", "CSS", "JavaScript"],
    image: {
      src: "/projects/rprprime.jpg",
      alt: "The RPR 1030 Corporation homepage: the company name and the line “Leading ICT System Integrator, Pioneering Digital Transformation” beside the RPR 1030 logo.",
    },
    links: [{ label: "Visit live site", href: "https://rprprime.com/" }],
  },
];
