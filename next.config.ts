import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/resume.pdf", destination: "/#resumes", permanent: false },
    ];
  },
};

export default nextConfig;
