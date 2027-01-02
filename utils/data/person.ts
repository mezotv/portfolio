import { HOME_URL, SITE_CREATED_AT, SITE_URL } from "@/lib/constants";

export const PERSON_ID = `${HOME_URL}#person`;

export const PERSON_NAME = "Dominik Koch";

export const PERSON_DESCRIPTION =
  "Dominik Koch is a software engineer based in Germany and the founder and CEO of Notra, an AI search visibility tool.";

export const PERSON_IMAGE = `${SITE_URL}/images/me.webp`;

const personAddress = {
  "@type": "PostalAddress",
  addressCountry: "DE",
};

const personTopics = [
  {
    "@type": "Thing",
    name: "Generative Engine Optimization (GEO)",
    sameAs: "https://www.wikidata.org/wiki/Q134083964",
  },
  {
    "@type": "Thing",
    name: "Answer Engine Optimization (AEO)",
    sameAs: "https://www.wikidata.org/wiki/Q97171941",
  },
  {
    "@type": "Thing",
    name: "Software engineering",
    sameAs: "https://www.wikidata.org/wiki/Q80993",
  },
  {
    "@type": "Thing",
    name: "Search engine optimization",
    sameAs: "https://www.wikidata.org/wiki/Q180711",
  },
  {
    "@type": "Thing",
    name: "Open source software",
    sameAs: "https://www.wikidata.org/wiki/Q1130645",
  },
];

export const personReference = {
  "@id": PERSON_ID,
  "@type": "Person",
  name: PERSON_NAME,
  url: HOME_URL,
};

export const profilePage = {
  "@context": "https://schema.org",
  "@id": `${HOME_URL}#profile`,
  "@type": "ProfilePage",
  dateCreated: SITE_CREATED_AT,
  dateModified: process.env.BUILD_TIME,
  mainEntity: {
    ...personReference,
    address: personAddress,
    alternateName: "mezotv",
    description: PERSON_DESCRIPTION,
    homeLocation: { "@type": "Place", address: personAddress },
    image: PERSON_IMAGE,
    jobTitle: "Founder & CEO",
    knowsAbout: personTopics,
    nationality: { "@type": "Country", name: "Germany" },
    sameAs: [
      "https://www.wikidata.org/wiki/Q143439211",
      "https://github.com/mezotv",
      "https://x.com/dominikkoch",
      "https://www.linkedin.com/in/dominikkoch",
      "https://cal.com/dominikkoch",
      "https://www.crunchbase.com/person/dominik-koch",
      "https://www.igdb.com/companies/dominik-koch",
      "https://play.google.com/store/apps/developer?id=Dominik+Koch",
      "https://apps.apple.com/us/developer/dominik-koch/id6788346574",
      "https://brickver.com/@dominik",
      "https://www.usenotra.com/blog/author/dominik",
      "https://medium.com/@dominikkoch21",
      "https://upstash.com/blog/better-auth-with-redis",
    ],
    worksFor: {
      "@id": "https://www.usenotra.com/#organization",
      "@type": "Organization",
      name: "Notra",
      sameAs: [
        "https://www.wikidata.org/wiki/Q143169832",
        "https://github.com/usenotra",
        "https://www.linkedin.com/company/usenotra",
        "https://www.crunchbase.com/organization/usenotra",
      ],
      url: "https://www.usenotra.com",
    },
  },
  url: HOME_URL,
};

export const website = {
  "@context": "https://schema.org",
  "@id": `${HOME_URL}#website`,
  "@type": "WebSite",
  author: personReference,
  name: PERSON_NAME,
  url: HOME_URL,
};
