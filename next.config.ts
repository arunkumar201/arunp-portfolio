import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  // Old routes from the previous site keep working and keep their search ranking.
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/showcase", destination: "/work", permanent: true },
      { source: "/os", destination: "/work", permanent: true },
      { source: "/skills", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
