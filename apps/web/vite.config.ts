import { readFileSync } from "node:fs"
import { defineConfig } from "vite"
import { getDefaultCatalog } from "venue-rank"
import { renderStaticShell } from "./src/shell.ts"
import { renderSeoHead } from "./src/site.ts"
import { publicCatalog } from "./src/public-catalog.ts"

export default defineConfig({
  base: "./",
  plugins: [{
    name: "static-catalog",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const mark = readFileSync(new URL("./src/brand-mark.svg", import.meta.url), "utf8")
        return html.replace("<!--seo-head-->", renderSeoHead()).replace("<!--app-html-->", renderStaticShell(mark, getDefaultCatalog()))
      },
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(publicCatalog(getDefaultCatalog()))) {
        this.emitFile({ type: "asset", fileName, source })
      }
    },
  }],
})
