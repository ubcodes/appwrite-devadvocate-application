/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Compress output
  compress: true,
  // Optimize production builds
  swcMinify: true,
}

module.exports = nextConfig

