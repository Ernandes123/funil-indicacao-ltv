import path from "path";
import { fileURLToPath } from "url";

const raiz = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.resolve.alias["@"] = raiz;
    return config;
  },
};
export default nextConfig;
