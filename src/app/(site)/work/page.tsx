import type { Metadata } from "next";
import Projects from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected full stack projects — designed, built and shipped.",
};

export default function WorkPage() {
  return (
    <div className="pt-16">
      <Projects />
    </div>
  );
}
