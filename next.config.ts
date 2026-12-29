import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin Turbopack workspace root to this project directory
  turbopack: {
    root: process.cwd(),
  },
  // Allow images from any https source (for future next/image usage)
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  // Compress output
  compress: true,
};

export default nextConfig;
