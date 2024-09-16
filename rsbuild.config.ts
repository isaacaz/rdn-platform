import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [pluginReact()],
  output: {
    assetPrefix: process.env.PUBLIC_BASE_URL,
  },
  source: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  html: {
    title: "Rueda de Negocios ",
    favicon: "./src/assets/favicon.ico",
  },
});
