import type { NextConfig } from "next";

// A plain static site: no server, so any free host can serve the "out" folder.
const config: NextConfig = { output: "export", reactStrictMode: true };
export default config;
