import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project. Without this, Next/Turbopack
  // detects the stray lockfile in the home directory and infers the wrong
  // root, scanning far more of the filesystem than needed.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
