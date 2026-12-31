import type { Post } from "@usemarble/sdk/models";
import { SITE_URL } from "@/lib/constants";
import { PERSON_NAME, personReference } from "@/utils/data/person";

export function getBlogPosting(post: Post): object {
  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    author: post.authors.map(({ name }) =>
      name === PERSON_NAME ? personReference : { "@type": "Person", name }
    ),
    dateModified: post.updatedAt.toISOString(),
    datePublished: post.publishedAt.toISOString(),
    description: post.description,
    headline: post.title,
    mainEntityOfPage: url,
    url,
  };
}
