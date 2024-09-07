import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [pluginReact()],
  output: {
    assetPrefix: "/expo/plataforma/",
  },
  source: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
