/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_SANITY_PROJECT_ID: "zodsj17c",
    NEXT_PUBLIC_SANITY_DATASET: "production",
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
  experimental: {
    // Image uploads go through server actions. The default limit is 1 MB.
    serverActions: { bodySizeLimit: "4mb" },
  },
};

module.exports = nextConfig;
