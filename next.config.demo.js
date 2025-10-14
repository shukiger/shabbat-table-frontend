/** @type {import('next').NextConfig} */
const nextConfig = {
  // Demo configuration for quick deployment
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  
  // Environment variables for demo
  env: {
    NEXT_PUBLIC_APP_URL: 'https://shuk-demo.vercel.app',
    NEXT_PUBLIC_API_URL: 'https://shuk-demo.vercel.app/api',
    NEXT_PUBLIC_DEMO_MODE: 'true',
  },

  // Disable server-side features for static export
  experimental: {
    appDir: true,
  },

  // Redirects for demo
  async redirects() {
    return [
      {
        source: '/',
        destination: '/demo',
        permanent: false,
      },
    ];
  },

  // Headers for demo
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Demo-Mode',
            value: 'true',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
