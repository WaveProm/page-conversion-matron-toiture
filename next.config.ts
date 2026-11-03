import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  images: { qualities: [100] },
  experimental: { typedEnv: true },
};

export default nextConfig;
