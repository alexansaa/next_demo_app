import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone',
  basePath: '/site',
  trailingSlash: true
};

export default nextConfig;
