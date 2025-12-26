import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  
  // Optimize for production
  compress: true,
  
  // Environment variables that should be available on the client
  env: {
    NEXT_PUBLIC_OPENDART_API_KEY: process.env.NEXT_PUBLIC_OPENDART_API_KEY,
  },
};

export default nextConfig;
