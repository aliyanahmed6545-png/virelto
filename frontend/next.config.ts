import path from "node:path";
import type { NextConfig } from "next";

/** The only places the pages may load things from or send things to. The browser blocks everything else. */
const contentPolicy = [
  "default-src 'self'",
  // Next.js puts small scripts and styles inside the page itself.
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://res.cloudinary.com",
  "font-src 'self'",
  // Uploads go from the admin's browser straight to Cloudinary.
  `connect-src 'self' ${process.env.CLOUDINARY_API_URL || "https://api.cloudinary.com"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  // The developer tools need more freedom, so this one is only for the finished website.
  ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: contentPolicy }] : []),
  // No other website can show our pages inside its own page.
  { key: "X-Frame-Options", value: "DENY" },
  // The browser must not guess the type of a file.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other websites learn only our domain, not the page the visitor was on.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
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
