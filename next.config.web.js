/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove static export for better web compatibility
  // output: 'export', // Commented out for web deployment
  
  // Enable proper routing
  trailingSlash: false,
  
  // Optimize images for web
  images: {
    unoptimized: false, // Enable image optimization for web
    domains: ['localhost', 'shuk.info'],
  },
  
  // Environment variables for shuk.info
  env: {
    NEXT_PUBLIC_APP_URL: 'https://shuk.info',
    NEXT_PUBLIC_API_URL: 'https://api.shuk.info/api', // Point to actual API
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

  // Webpack configuration for better web compatibility
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },

  // Remove asset prefix for proper web deployment
  // assetPrefix: '', // Removed for web deployment
};

module.exports = nextConfig;
