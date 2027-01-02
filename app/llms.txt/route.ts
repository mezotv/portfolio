import { llmsTxt } from "@usenotra/agentside/build";
import { SITE_URL } from "@/lib/constants";
import { getBlogPosts, getExternalPosts } from "@/lib/marble/queries";
import { source } from "@/lib/source";
import { pages } from "@/utils/data/pages";
import { PERSON_DESCRIPTION, PERSON_NAME } from "@/utils/data/person";

const CACHE_CONTROL = "public, max-age=3600";

export async function GET() {
  const [posts, externalPosts] = await Promise.all([
    getBlogPosts(),
    getExternalPosts(),
  ]);

  const entries = [
    { description: PERSON_DESCRIPTION, path: "/", title: PERSON_NAME },
    ...Object.values(pages),
    ...source.getPages().map(({ data, url }) => ({
      description: data.description ?? "",
      path: url,
      title: data.title,
    })),
    ...posts.map(({ description, slug, title }) => ({
      description,
      path: `/blog/${slug}`,
      title,
    })),
  ].map((entry) => ({ ...entry, markdown: "" }));

  const external = externalPosts.flatMap(({ description, fields, title }) =>
    typeof fields.original_url === "string" && fields.original_url.length > 0
      ? [{ description, title, url: fields.original_url }]
      : []
  );

  const body = llmsTxt(entries, {
    description: PERSON_DESCRIPTION,
    links: { External: external },
    sections: { "/blog": "Blog", "/ui": "dominik-ui" },
    siteUrl: SITE_URL,
    title: PERSON_NAME,
  });

  return new Response(body, {
    headers: {
      "Cache-Control": CACHE_CONTROL,
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
