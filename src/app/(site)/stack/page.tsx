import type { Metadata } from "next";
import Skills from "@/components/sections/Skills";

export const metadata: Metadata = {
  title: "Stack",
  description: "The tools I reach for across the frontend, backend and infra.",
};

export default function StackPage() {
  return (
    <div className="pt-16">
      <Skills />
    </div>
  );
}
