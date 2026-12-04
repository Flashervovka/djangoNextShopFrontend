import type { NextConfig } from 'next';

const MEDIA_URL = process.env.MEDIA_URL ?? 'http://localhost:8000';

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async rewrites() {
    return [
      {
        source: '/media/:path*',
        destination: `${MEDIA_URL}/media/:path*`,
      },
    ];
  },
};

export default nextConfig;
