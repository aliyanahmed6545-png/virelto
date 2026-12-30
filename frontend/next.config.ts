import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fewer build workers on a laptop, so the build does not run out of memory.
  experimental: process.env.VERCEL ? {} : { cpus: 2 },
  // backend/ has no node_modules of its own, so mongoose is packed into the build.
  transpilePackages: ["mongoose"],
  turbopack: {
    // The main project folder, so the website can also use the code in backend/.
    root: path.join(__dirname, ".."),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
