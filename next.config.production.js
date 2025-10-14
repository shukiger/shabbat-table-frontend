/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  
  // Environment variables for shuk.info
  env: {
    NEXT_PUBLIC_APP_URL: 'https://shuk.info',
    NEXT_PUBLIC_API_URL: 'https://shuk.info/api',
    NEXT_PUBLIC_DEMO_MODE: 'true',
    NEXT_PUBLIC_SITE_NAME: 'Shuk.info',
  },

  // Disable linting during build for deployment
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Disable TypeScript checking during build
  typescript: {
    ignoreBuildErrors: true,
  },

  // Asset prefix for shuk.info
  assetPrefix: process.env.NODE_ENV === 'production' ? 'https://shuk.info' : '',
};

module.exports = nextConfig;
