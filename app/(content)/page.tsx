import { About } from "@/components/sections/about";
import { EventJsonLd } from "@/components/seo/event-json-ld";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/constants";
import { events } from "@/utils/data/events";
import { profilePage, website } from "@/utils/data/person";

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
