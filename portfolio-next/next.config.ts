import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't leak framework identity in response headers.
  poweredByHeader: false,
  // Explicit rather than relying on the (currently true) Next.js default —
  // catches unsafe lifecycle usage and duplicate rendering side effects.
  reactStrictMode: true,
};

export default nextConfig;
