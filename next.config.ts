import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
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
