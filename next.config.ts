import createMDX from "@next/mdx";
import type { NextConfig } from "next";

// GitHub Pages serves the site under /portfolio-react; in dev keep it at the root so http://localhost:3000 just works.
const basePath = process.env.NODE_ENV === "production" ? "/portfolio-react" : "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "mdx"],
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

// code blocks are highlighted at build time (Shiki), so posts ship no highlighter JS.
// Plugins are passed by name: Turbopack needs serialisable options.
export default createMDX({
  options: { rehypePlugins: [["rehype-pretty-code", { theme: "github-dark-dimmed", keepBackground: false }]] },
})(config);
