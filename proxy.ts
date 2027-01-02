import { createDualmarkMiddleware } from "@dualmark/nextjs";
import { SITE_URL } from "@/lib/constants";

export default createDualmarkMiddleware({
  middleware: {
    skipPaths: ["/api", "/r", "/llms.txt", "/robots.txt", "/sitemap.xml"],
  },
  siteUrl: SITE_URL,
});

export const config = {
  matcher: [
    {
      missing: [{ key: "next-router-prefetch", type: "header" }],
      source: "/((?!_next/|favicon.ico|md/).*)",
    },
  ],
};
