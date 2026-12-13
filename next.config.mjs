/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // plain static files, so GitHub Pages can host the site
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
