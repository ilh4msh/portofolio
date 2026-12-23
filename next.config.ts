import type { NextConfig } from "next";
import { projectId, dataset } from "./src/data/sanity";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: `/images/${projectId}/${dataset}/**`,
      },
    ],
  },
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
