import {fileURLToPath} from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import type {Plugin} from "vite";
import {defineConfig} from "vitest/config";

// The page that loads remote.js knows only its address, so remote.js has to know its stylesheet's. That name has a
// hash in it, which isn't known until everything is bundled. remote.js is never cached for long, so it can change
// without its own name changing.
function stylesheetName(): Plugin {
  return {
    name: "stylesheet-name",
    apply: "build",
    enforce: "post", // after Vite has written the stylesheet
    generateBundle(_options, bundle) {
      const stylesheets = Object.keys(bundle).filter((name) => name.endsWith(".css"));
      const remote = bundle["remote.js"];
      if (stylesheets.length !== 1 || remote?.type !== "chunk" || !remote.code.includes("__STYLESHEET__")) {
        this.error(`expected remote.js to load one stylesheet, but found ${stylesheets.length}`);
      }
      remote.code = remote.code.replace("__STYLESHEET__", stylesheets[0]);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), stylesheetName()],
  // Relative, so that a build works from any folder.
  base: "./",
  resolve: {alias: {"@": fileURLToPath(new URL("./src", import.meta.url))}},
  build: {
    cssCodeSplit: false,
    modulePreload: false,
    rolldownOptions: {
      input: "src/remote.tsx",
      preserveEntrySignatures: "strict",
      output: {
        entryFileNames: "remote.js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
        // Out of remote.js, which browsers check for a new version on every visit.
        codeSplitting: {groups: [{name: "react", test: /node_modules\/(react|react-dom|scheduler)\//}]},
      },
    },
  },
  test: {environment: "jsdom"},
});
