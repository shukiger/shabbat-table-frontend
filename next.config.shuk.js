/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration for shuk.info deployment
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

  // Disable server-side features for static export

  // Redirects for shuk.info
  async redirects() {
    return [
      {
        source: '/',
        destination: '/demo',
        permanent: false,
      },
      {
        source: '/home',
        destination: '/demo',
        permanent: true,
      },
    ];
  },

  // Headers for shuk.info
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Demo-Mode',
            value: 'true',
          },
          {
            key: 'X-Site-Name',
            value: 'Shuk.info',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  // Asset prefix for shuk.info
  assetPrefix: process.env.NODE_ENV === 'production' ? 'https://shuk.info' : '',
};

module.exports = nextConfig;
