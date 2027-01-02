import type { Metadata } from "next";
import { Experience } from "@/components/sections/experience";
import { pages } from "@/utils/data/pages";

export const metadata: Metadata = {
  description: pages.experience.description,
  title: pages.experience.title,
};

export default function ExperiencePage() {
  return <Experience />;
}
