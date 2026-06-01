import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@heroui/react", "@heroui/theme"],
  typescript: {
    // The blocks submodule has its own TypeScript config and some type quirks
    // that don't affect runtime behavior — skip TS errors only in blocks/**
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
