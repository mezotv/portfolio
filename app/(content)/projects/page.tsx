import type { Metadata } from "next";
import { Projects } from "@/components/sections/projects";
import { pages } from "@/utils/data/pages";

export const metadata: Metadata = {
  description: pages.projects.description,
  title: pages.projects.title,
};

export default function ProjectsPage() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-12">
      <Projects />
    </div>
  );
}
