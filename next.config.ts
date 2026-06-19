import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "https://localhost:7227/api",
    API_INTERNAL_URL: process.env.API_INTERNAL_URL || "https://localhost:7227/api",
  },
};

export default nextConfig;
