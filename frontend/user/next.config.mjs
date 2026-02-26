// Libraries
import path from 'path';

const nextConfig = {
  reactStrictMode: false,

  sassOptions: {
    includePaths: [path.join(process.cwd(), 'styles')], // Use process.cwd()
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: process.env.NEXT_PUBLIC_IMAGE_BUCKET_URL,
        pathname: '/**',
      },

      // Content Delivery Networks (CDN)
      {
        protocol: 'https',
        hostname: 'cdn.fod247.com',
        pathname: '/assets/thumbnails/**',
      },
      {
        protocol: 'https',
        hostname: 'thumbs.fod247.io',
        pathname: '/thumbnails/**',
      },

      // Video & Image Hosting
      {
        protocol: 'https',
        hostname: 'cf-images.us-east-1.prod.boltdns.net',
        pathname: '/v1/**/**',
      },
      { protocol: 'https', hostname: 'i.ytimg.com', pathname: '/vi/**' },
      { protocol: 'https', hostname: 'vumbnail.com', pathname: '/**' },
      {
        protocol: 'https',
        hostname: 'flagcdn.com',
        pathname: '/w320/**',
      },
    ],
  },
};

export default nextConfig;
