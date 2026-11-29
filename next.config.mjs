/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_ACTIONS === 'true';

const nextConfig = {
  reactStrictMode: true,
  ...(isGithubPages ? { output: 'export', basePath: '/anoop_portfolio' } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
