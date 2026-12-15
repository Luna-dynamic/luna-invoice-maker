/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  serverExternalPackages: ["mongoose"],
  experimental: { serverComponentsExternalPackages: ["mongoose"] },
};
export default nextConfig;
