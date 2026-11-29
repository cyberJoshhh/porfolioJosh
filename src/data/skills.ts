import type { SkillCategory } from "@/types";

/*
 * Carried over from the previous site's skills list, with PayMongo moved out of
 * back-end into integrations. Added because the source code shows them in use:
 * Django (Teacher–Parent system), Chart.js (its dashboards), Brevo (its
 * password-reset email). Confirm with Joshua; remove anything he would not list.
 */
export const skills: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    items: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Chart.js"],
  },
  {
    id: "backend",
    title: "Backend Development",
    items: ["Node.js", "Express.js", "Python", "Django"],
  },
  {
    id: "database",
    title: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: "integrations",
    title: "Payment and Third-Party Integrations",
    items: ["PayMongo", "WifiDog", "Brevo"],
  },
  {
    id: "tools",
    title: "Development Tools",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
];
