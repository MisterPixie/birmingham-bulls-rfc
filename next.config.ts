import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static-friendly App Router pages; Image Optimization stays on for Vercel.
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
