import type { NextConfig } from "next";
import path from "path";

const repoName = "dear_hajin";
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export", // 정적 export
  basePath: isGithubPages ? `/${repoName}` : "",
  trailingSlash: true,

  /* config options here */
  allowedDevOrigins: ["192.168.45.55", "127.0.0.1"],
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents: true,
  // partialPrefetching: true,
  images: {
    unoptimized: true,
  },
  sassOptions: {
    includePaths: [path.join(process.cwd(), "style")],
    additionalData: `
      @use "@/style/common/mixin.scss" as *;
      @use "@/style/common/font.scss" as *;
    `,
  },
};

export default nextConfig;
