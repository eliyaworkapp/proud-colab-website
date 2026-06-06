import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // This optimizes the build for production
  // Ensure the app works behind a reverse proxy
  trailingSlash: false,
  // Optimize for production
  compress: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "placehold.co" }],
  },
};

export default nextConfig;
