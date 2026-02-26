// Libraries
import path from 'path';

const nextConfig = {
  reactStrictMode: true,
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
    ],
  },
};

export default nextConfig;
