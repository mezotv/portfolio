import { withDualmark } from "@dualmark/nextjs";
import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";
import { SITE_URL } from "./lib/constants";

const withMDX = createMDX();

const nextConfig: NextConfig = {
  cacheComponents: true,
  env: {
    BUILD_TIME: new Date().toISOString(),
  },
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
  images: {
    remotePatterns: [
      {
        hostname: "**",
        protocol: "https",
      },
    ],
  },
  partialPrefetching: true,
  reactCompiler: true,
  redirects: () => [
    {
      destination: "/",
      permanent: true,
      source: "/index",
    },
  ],
  turbopack: {
    root: process.cwd(),
  },
};

export default withMDX(
  withDualmark(nextConfig, {
    siteUrl: SITE_URL,
  })
);
