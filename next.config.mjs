/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/get-started',
        destination: 'https://app.ajumaflow.com/auth/signup',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
