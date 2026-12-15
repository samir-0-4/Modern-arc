import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const pagesBasePath =
  process.env.NEXT_PUBLIC_BASE_PATH?.trim() || (isGitHubPages ? "/Modern-arc" : "");

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isGitHubPages ? { output: "export" as const } : {}),
  ...(pagesBasePath ? { basePath: pagesBasePath } : {}),
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    ...(isGitHubPages ? { unoptimized: true } : {}),
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [64, 128, 256, 384, 512],
  },
  ...(!isGitHubPages
    ? {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
