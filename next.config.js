/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    
  },

  distDir: 'build',
  output: 'standalone',
}

/* module.exports = {
  
} */
module.exports = nextConfig
