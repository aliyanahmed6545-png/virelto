import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fewer build workers on a laptop, so the build does not run out of memory.
  experimental: process.env.VERCEL ? {} : { cpus: 2 },
  images: {
    // Uploaded pictures. Only from our own Cloudinary account, once its name is known.
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: `/${process.env.CLOUDINARY_CLOUD_NAME || "*"}/image/upload/**` },
    ],
  },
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
