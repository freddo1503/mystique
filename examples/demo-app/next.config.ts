import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@mystique/core', '@mystique/web', '@mystique/ai'],
};

export default nextConfig;
