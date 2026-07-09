import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.29.168:3000",
    "192.168.29.168:3001",
    "192.168.29.168",
    "localhost:3000"
  ],
};

export default nextConfig;
