/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@coffee-break/three', '@coffee-break/game-state', '@coffee-break/audio', '@coffee-break/ui'],
}

module.exports = nextConfig
