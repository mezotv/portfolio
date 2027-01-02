import { NotFoundError } from "@usemarble/sdk/models/errors";
import { agentside, fromHtml } from "@usenotra/agentside";
import docs from "@/content/docs/meta.json";
import { SITE_URL } from "@/lib/constants";
import { marble } from "@/lib/marble/client";
import { renderPostMarkdown } from "@/utils/post-markdown";

const page = fromHtml();

const docsRoutes = Object.fromEntries(
  docs.pages
    .filter((slug) => slug !== "index")
    .map((slug) => [`/ui/${slug}`, page])
);

async function getPostTwin(slug: string): Promise<string | null> {
  try {
    const { post } = await marble.posts.get({
      format: "markdown",
      identifier: slug,
    });

    return post.category.slug === "external" ? null : renderPostMarkdown(post);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return null;
    }
    throw error;
  }
}

export const twins = agentside({
  routes: {
    "/": page,
    "/blog": page,
    "/blog/[slug]": ({ params }) => getPostTwin(params.slug),
    "/events": page,
    "/experience": page,
    "/projects": page,
    "/tools": page,
    "/travel-map": page,
    "/ui": page,
    ...docsRoutes,
  },
  siteUrl: SITE_URL,
});
