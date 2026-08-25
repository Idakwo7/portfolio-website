export type LauncherCard = {
  index: string;
  title: string;
  desc: string;
  href: string;
  accent: string;
};

// The homepage launcher tiles — each one navigates to a full standalone page.
export const launcherCards: LauncherCard[] = [
  {
    index: "01",
    title: "Work",
    desc: "Things I've designed, built and shipped.",
    href: "/work",
    accent: "#4cf0ff",
  },
  {
    index: "02",
    title: "About",
    desc: "Who I am and how I got here.",
    href: "/about",
    accent: "#9b6bff",
  },
  {
    index: "03",
    title: "Stack",
    desc: "The tools I reach for.",
    href: "/stack",
    accent: "#ff5fa2",
  },
  {
    index: "04",
    title: "Writing",
    desc: "Notes from the build.",
    href: "/blog",
    accent: "#4cf0ff",
  },
  {
    index: "05",
    title: "Contact",
    desc: "Let's make something.",
    href: "/contact",
    accent: "#9b6bff",
  },
];
