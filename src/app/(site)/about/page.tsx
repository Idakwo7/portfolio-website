import type { Metadata } from "next";
import About from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am, how I work, and how I got here.",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <About />
    </div>
  );
}
