import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@studioflow/core", "@studioflow/types", "@studioflow/prompts", "@studioflow/ui"]
};

export default nextConfig;
