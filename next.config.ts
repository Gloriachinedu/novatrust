import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["firebasestorage.googleapis.com"],
  },
  serverActions: {
    allowedOrigins: ["localhost:3000"],
  },
};

export default nextConfig;
