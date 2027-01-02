import type { Post } from "@usemarble/sdk/models";

export function renderPostMarkdown(post: Post): string {
  const authors = post.authors.map(({ name }) => name).join(" & ");
  const published = post.publishedAt.toISOString().slice(0, 10);

  return [
    `# ${post.title}`,
    `> ${post.description}`,
    `By ${authors}, published ${published}`,
    post.content,
  ].join("\n\n");
}
