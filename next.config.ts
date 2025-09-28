import type {NextConfig} from 'next';

const isGhPages = process.env.GH_PAGES === 'true';
const repoBasePath = '/SGPartner';

const nextConfig: NextConfig = {
  /* config options here */
  trailingSlash: true,
  output: 'export',
  basePath: isGhPages ? repoBasePath : '',
  assetPrefix: isGhPages ? repoBasePath + '/' : undefined,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  outputFileTracingExcludes: {
    '*': [
      './src/ai/**/*',
    ],
  },
};

export default nextConfig;
