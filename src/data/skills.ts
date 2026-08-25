export type SkillGroup = {
  title: string;
  caption: string;
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    caption: "Interfaces that stay fast under real data.",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Motion / GSAP", level: 82 },
    ],
  },
  {
    title: "Backend",
    caption: "APIs and data models built to survive scale.",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "PostgreSQL", level: 88 },
      { name: "Prisma / Drizzle", level: 85 },
      { name: "Go", level: 72 },
    ],
  },
  {
    title: "Infrastructure",
    caption: "Shipping, observing and keeping it alive.",
    skills: [
      { name: "Docker", level: 84 },
      { name: "CI/CD", level: 82 },
      { name: "AWS / Vercel", level: 80 },
      { name: "Redis", level: 78 },
    ],
  },
];

export const timeline = [
  {
    year: "2026",
    title: "Senior Full Stack Developer",
    org: "Freelance",
    body: "Leading end-to-end builds for startups — architecture, implementation and deployment.",
  },
  {
    year: "2024",
    title: "Full Stack Developer",
    org: "Product Team",
    body: "Owned the analytics surface of a multi-tenant SaaS from database schema to dashboard.",
  },
  {
    year: "2022",
    title: "Frontend Developer",
    org: "Agency",
    body: "Shipped client web apps in React, and grew into the backend side of every project.",
  },
  {
    year: "2021",
    title: "Started writing code",
    org: "Self-taught",
    body: "Began with HTML and CSS, fell into JavaScript, and never really came back out.",
  },
];
