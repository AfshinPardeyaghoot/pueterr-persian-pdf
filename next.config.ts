import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  reactStrictMode: true,
// For Docker / standalone deployments:
  output: process.env.STANDALONE ? "standalone" : undefined,
};
export default nextConfig;