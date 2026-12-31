import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['*.e2b.app'],
  devIndicators: false,
  images: { qualities: [75, 100] },
  poweredByHeader: false,
};
export default nextConfig;
