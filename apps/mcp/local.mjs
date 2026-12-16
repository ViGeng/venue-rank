import { createServer } from "node:http"
import { toNodeHandler } from "@modelcontextprotocol/node"
import worker from "./src/index.ts"

const handle = toNodeHandler({ fetch: request => worker.fetch(request) })
createServer((req, res) => void handle(req, res)).listen(8787, "127.0.0.1", () => {
  console.log("Venue Rank MCP preview: http://127.0.0.1:8787/mcp")
})
