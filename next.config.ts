import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Обход бага Turbopack с кириллицей в пути проекта
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
