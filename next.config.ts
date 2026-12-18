import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

const withMDX = createMDX({
  // Compile plain .md files too, so case studies can live in content/projects/*.md
  extension: /\.(md|mdx)$/,
  options: {
    // Plugin names as strings so they work with Turbopack
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
