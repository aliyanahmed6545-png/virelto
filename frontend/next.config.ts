import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fewer build workers on a laptop, so the build does not run out of memory.
  experimental: process.env.VERCEL ? {} : { cpus: 2 },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
