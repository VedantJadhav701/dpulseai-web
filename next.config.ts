import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "ui-avatars.com" },
    ],
  },
  async redirects() {
    // Old long-form pages were folded into /products, /research and /company.
    return [
      { source: "/engine", destination: "/products#physical-ai", permanent: true },
      { source: "/physical-ai", destination: "/products#physical-ai", permanent: true },
      { source: "/agriculture", destination: "/products#physical-ai", permanent: true },
      { source: "/platform/:path*", destination: "/products#physical-ai", permanent: true },
      { source: "/enterprise-ai", destination: "/products#ai-solutions", permanent: true },
      { source: "/projects/:path*", destination: "/products#government", permanent: true },
      { source: "/partners", destination: "/company", permanent: true },
      { source: "/about", destination: "/company", permanent: true },
      { source: "/careers", destination: "/company#careers", permanent: true },
      { source: "/research/:path+", destination: "/research", permanent: true },
    ];
  },
};

export default nextConfig;
