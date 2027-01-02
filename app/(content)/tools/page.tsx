import type { Metadata } from "next";
import { Tools } from "@/components/sections/tools";
import { pages } from "@/utils/data/pages";

export const metadata: Metadata = {
  description: pages.tools.description,
  title: pages.tools.title,
};

export default function ToolsPage() {
  return <Tools />;
}
