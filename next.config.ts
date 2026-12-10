import type { NextConfig } from "next";
 
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "arsen-2005.github.io",
        pathname: "/cdn/**"
      }
    ]
  },
  agentRules: false,
  experimental: {
    agentFeedback: false,
    agentUpgrade: false
  },
  output: "export",
  trailingSlash: true,
};
 
export default nextConfig;