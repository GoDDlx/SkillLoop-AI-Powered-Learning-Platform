import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produce a self-contained server bundle at .next/standalone — required for
  // the multi-stage Docker image (see Dockerfile / docs/DOCKER.md).
  output: "standalone",
  // Keep builds strict so TypeScript errors fail the build (better for a graded project).
  typescript: { ignoreBuildErrors: false },
  eslint: { ignoreDuringBuilds: false },
  images: {
    // Cloudinary (Phase 5+) will serve remote course images.
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  poweredByHeader: false,
};

export default nextConfig;
