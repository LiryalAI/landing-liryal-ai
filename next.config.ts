import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Liryal AI es solo salud: las antiguas páginas de servicios llevan al inicio.
  async redirects() {
    return [
      { source: "/servicios/:path*", destination: "/", permanent: true },
      { source: "/productos/ai-adoption-platform", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
