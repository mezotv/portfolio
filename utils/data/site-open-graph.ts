import type { Metadata } from "next";
import { PERSON_IMAGE, PERSON_NAME } from "@/utils/data/person";

export const siteOpenGraph = {
  images: [{ alt: PERSON_NAME, height: 460, url: PERSON_IMAGE, width: 460 }],
  siteName: PERSON_NAME,
  type: "website",
} satisfies Metadata["openGraph"];
