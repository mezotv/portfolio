import type { Metadata } from "next";
import { BlogPostItem } from "@/components/sections/blog-post-item";
import { getBlogPosts, getExternalPosts } from "@/lib/marble/queries";
import { pages } from "@/utils/data/pages";

export const metadata: Metadata = {
  description: pages.blog.description,
  title: pages.blog.title,
};

async function BlogPostList() {
  const [posts, externalPosts] = await Promise.all([
    getBlogPosts(),
    getExternalPosts(),
  ]);

  return (
    <>
      <div className="flex flex-col gap-8">
        {posts.length === 0 ? (
          <p className="text-muted-foreground">No blog posts yet.</p>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <BlogPostItem key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>

      {externalPosts.length > 0 && (
        <div className="flex flex-col gap-8">
          <div className="space-y-2">
            <h2 className="font-bold text-2xl">External</h2>
            <p className="text-muted-foreground">
              External posts mentioning me or created with my help.
            </p>
          </div>

          <div className="space-y-8">
            {externalPosts.map((post) => (
              <BlogPostItem key={post.id} post={post} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default function BlogPage() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-12">
      <div className="flex flex-col gap-8">
        <div className="space-y-2">
          <h1 className="font-bold text-2xl">Blog</h1>
          <p className="text-muted-foreground">{pages.blog.description}</p>
        </div>

        <BlogPostList />
      </div>
    </div>
  );
}
