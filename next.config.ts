import type { NextConfig } from "next";

// Set by the GitHub Pages workflow: "/ravenbase", or empty on a custom domain. Not set anywhere else.
const pagesPath = process.env.PAGES_BASE_PATH;

// GitHub Pages only serves files, so there the site is exported and images are served as they are.
const nextConfig: NextConfig = pagesPath === undefined ? {} : { output: "export", basePath: pagesPath, images: { unoptimized: true } };

export default nextConfig;
