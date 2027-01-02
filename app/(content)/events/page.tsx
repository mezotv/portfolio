import type { Metadata } from "next";
import { Events } from "@/components/sections/events";
import { getEventsWithStatus } from "@/lib/events";
import { pages } from "@/utils/data/pages";

export const metadata: Metadata = {
  description: pages.events.description,
  title: pages.events.title,
};

export default async function EventsPage() {
  const events = await getEventsWithStatus();

  return <Events events={events} />;
}
