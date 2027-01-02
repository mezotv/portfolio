import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { EventJsonLd } from "@/components/seo/event-json-ld";
import { JsonLd } from "@/components/seo/json-ld";
import { HOME_URL, SITE_URL } from "@/lib/constants";
import { events } from "@/utils/data/events";
import { profilePage, website } from "@/utils/data/person";
import { siteOpenGraph } from "@/utils/data/site-open-graph";

export const metadata: Metadata = {
  alternates: { canonical: HOME_URL },
  metadataBase: null,
  openGraph: { ...siteOpenGraph, url: HOME_URL },
};

export default async function Page() {
  return (
    <>
      <JsonLd data={profilePage} />
      <JsonLd data={website} />
      <EventJsonLd baseUrl={SITE_URL} events={events} />
      <About />
    </>
  );
}
