/** @type {import('next').NextConfig} */
const nextConfig = {
  // Avoid SWC binary (use Babel when .babelrc is present; disable SWC minify to prevent load)
  swcMinify: false,
}

module.exports = nextConfig
