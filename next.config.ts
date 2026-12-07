import type { NextConfig } from "next";
import path from "path";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const nextConfig: NextConfig = {
  output: "export", // 정적 export
  basePath,
  trailingSlash: true,

  /* config options here */
  allowedDevOrigins: ["192.168.45.55", "127.0.0.1"],
  experimental: {
    agentFeedback: true,
  },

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
