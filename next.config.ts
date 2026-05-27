import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/diagnostico", destination: "https://app.gvintell.com/diagnostico" }
    ];
  },
  async redirects() {
    return [
      {
        source: "/app",
        destination: "https://app.gvintell.com/app/crm",
        permanent: false,
      },
      {
        source: "/app/:path*",
        destination: "https://app.gvintell.com/:path*",
        permanent: false,
      },
      {
        source: "/login",
        destination: "https://app.gvintell.com/app/crm",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
