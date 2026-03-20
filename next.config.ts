import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/proxy/:path*",
        destination: "https://hire-test-dbil.onrender.com/:path*",
      },
    ];
  },
};

export default nextConfig;
