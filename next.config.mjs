/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static export: plain files on Netlify's CDN, no server function, so
  // no compute credits. Images still go through the custom Cloudinary loader.
  // Anything needing a server (API routes, middleware, ISR, next/headers) will
  // fail the build here — that's the point.
  output: 'export',
  reactStrictMode: true,
  images: {
    loader: 'custom',
    loaderFile: './lib/cloudinary-loader.js',
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
