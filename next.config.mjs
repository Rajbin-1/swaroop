/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  devIndicators: false,
  allowedDevOrigins: [
    'ais-dev-3kp7rwnzpc6u73qxsk4hdd-694022808986.asia-southeast1.run.app',
    'ais-pre-3kp7rwnzpc6u73qxsk4hdd-694022808986.asia-southeast1.run.app',
    '*.asia-southeast1.run.app',
    '*.run.app',
  ],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
}

export default nextConfig
