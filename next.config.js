/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'edmondaporter.com',
      },
    ],
  },

  trailingSlash: false,
  output: 'export',
  basePath: '',
  assetPrefix: '',
}

module.exports = nextConfig
