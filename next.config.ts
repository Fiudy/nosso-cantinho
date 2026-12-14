import type { NextConfig } from 'next';
const nextConfig: NextConfig = { outputFileTracingIncludes: { '/api/nutrition/**': ['./data/taco-v4.sqlite'] }, images: { remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }] } };
export default nextConfig;
