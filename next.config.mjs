/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    API_BASE_URI: process.env.STRAPI_URI || "https://cms.lawango.org",
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.lawango.org",
      },
      {
        protocol: "https",
        hostname: "admin.live.sevenverse.in", // <-- Added this to fix the error
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://cms.lawango.org/api/:path*",
      },
    ];
  },
};

export default nextConfig;