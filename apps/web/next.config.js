/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client'],
  },
  transpilePackages: ['@cursor-pm/core', '@cursor-pm/db', '@cursor-pm/agents'],
}

module.exports = nextConfig
