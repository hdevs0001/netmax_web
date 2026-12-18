// Keeps search rankings: the old /<slug>/ URL moves permanently to /courses/<slug>.
// Only list courses whose status is 'published'.
const publishedCourseSlugs = [
  'full-stack-web-developer-training-in-chandigarh',
  'python-training-in-chandigarh',
  'web-designing-course-chandigarh',
  'mern-and-mean-stack-course-in-chandigarh',
  'java-training-in-chandigarh',
  'php-training-in-chandigarh',
  'digital-marketing-course-chandigarh',
  'six-weeks-cloud-computing-industrial-training-chandigarh',
  'cloud-computing-training-in-chandigarh',
  'devops-certification-training-course-in-chandigarh',
  'ccna-training-chandigarh',
  'cyber-security-training-course-in-chandigarh',
  'linux-training-in-chandigarh',
  'machine-learning-artificial-intelligence-course-in-chandigarh',
  'data-science-training-in-chandigarh',
  'data-analytics-course-in-chandigarh',
  'business-analytics-course-in-chandigarh',
  'data-structure-course-chandigarh',
  'mysql-training-chandigarh',
  'c-cplus-training-in-chandigarh',
  '6-weeks-6-months-industrial-training-in-chandigarh',
  'generative-ai-course-chandigarh',
  'prompt-engineering-course-chandigarh',
]

/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig = {
  typescript: { ignoreBuildErrors: false },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'encrypted-tbn0.gstatic.com' },
      { protocol: 'https', hostname: 'netmaxtech.com', pathname: '/wp-content/uploads/**' },
    ],
  },
  async redirects() {
    return publishedCourseSlugs.map((slug) => ({
      source: `/${slug}`,
      destination: `/courses/${slug}`,
      permanent: true,
    }))
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
