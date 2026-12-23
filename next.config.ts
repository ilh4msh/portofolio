import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/robot-sumo",
        destination: "/experience#experience-5",
        permanent: false,
      },
      {
        source: "/projects/pelaporan-pemira",
        destination: "/experience#experience-6",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
