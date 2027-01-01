import { createServer, type Server } from "node:http"
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client"
import { toNodeHandler } from "@modelcontextprotocol/node"
import { afterAll, beforeAll, expect, test } from "vitest"
import worker from "../src/index.ts"
import { getOutput, searchOutput } from "../src/schemas.ts"

let server: Server
let endpoint: URL

beforeAll(async () => {
  const handle = toNodeHandler({ fetch: request => worker.fetch(request) })
  server = createServer((request, response) => {
    const incoming = Object.assign(request, { method: request.method ?? "GET", url: request.url ?? "/" })
    void handle(incoming, response)
  })
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject)
    server.listen(0, "127.0.0.1", resolve)
  })
  const address = server.address()
  if (!address || typeof address === "string") throw new Error("Missing bound address")
  endpoint = new URL("http://127.0.0.1:" + address.port + "/mcp")
})

afterAll(async () => {
  if (server) await new Promise<void>(resolve => { server.close(() => resolve()); server.closeAllConnections() })
})

test.each([["auto", "modern"], ["legacy", "legacy"]] as const)("MCP %s lists tools and returns verifiable venue records", async (mode, expectedEra) => {
  const client = new Client({ name: "venue-rank-test", version: "0.1.0" }, { versionNegotiation: { mode } })
  try {
    await client.connect(new StreamableHTTPClientTransport(endpoint))
    expect(client.getProtocolEra()).toBe(expectedEra)
    const { tools } = await client.listTools()
    expect(tools.map(tool => tool.name).sort()).toEqual(["get_venue", "search_venues"])
    expect(tools.every(tool => tool.annotations?.readOnlyHint && tool.outputSchema)).toBe(true)

    for (const [query, ids] of [["ATC", ["conf:atc", "conf:usenix"]], ["FSE", ["conf:fse", "conf:sigsoft"]]] as const) {
      const both = await client.callTool({ name: "search_venues", arguments: { query, limit: 2 } })
      const candidates = searchOutput.parse(both.structuredContent)
      expect(candidates).toMatchObject({ ambiguous: true, exactMatches: 2 })
      expect(candidates.matches.map(match => match.id).sort()).toEqual([...ids].sort())
      expect(candidates.matches.every(match => match.match === "exact")).toBe(true)
      const truncated = await client.callTool({ name: "search_venues", arguments: { query, limit: 1 } })
      expect(truncated.structuredContent).toMatchObject({ ambiguous: true, exactMatches: 2 })
      expect(searchOutput.parse(truncated.structuredContent).matches).toHaveLength(1)
    }
    const detail = await client.callTool({ name: "get_venue", arguments: { id: "conf:icdcs" } })
    expect(detail.structuredContent).toMatchObject({
      id: "conf:icdcs", datasetVersion: "2027.01.01",
      record: { canonicalUrl: "https://wgeng.site/venue-rank/venues/conf/icdcs/", assessments: [
        { status: "assessed", source: { id: "ccf-2026", retrievedAt: "2026-11-10" }, assessments: [{ value: "B" }] },
        { status: "assessed", source: { id: "icore-2026", retrievedAt: "2026-11-10" }, assessments: [{ value: "A", url: "https://portal.core.edu.au/conf-ranks/1002/" }] },
        { status: "assessed", source: { id: "tsinghua-2019", retrievedAt: "2027-01-01" }, assessments: [{ value: "B", url: "https://numbda.cs.tsinghua.edu.cn/~yuwj/TH-CPL.pdf#page=2" }] },
      ] },
    })
    const unknownAssessment = await client.callTool({ name: "get_venue", arguments: { id: "conf:atc" } })
    expect(getOutput.parse(unknownAssessment.structuredContent).record).toMatchObject({ assessments: expect.arrayContaining([expect.objectContaining({ status: "unknown", assessments: [] })]) })
    const missingIdentity = await client.callTool({ name: "get_venue", arguments: { id: "ATC" } })
    expect(missingIdentity.structuredContent).toMatchObject({ id: "ATC", record: null })
    const filtered = await client.callTool({ name: "search_venues", arguments: { query: "ATC", source: "ccf-2026", grade: "A" } })
    expect(filtered.structuredContent).toMatchObject({ exactMatches: 1, ambiguous: false, matches: expect.arrayContaining([expect.objectContaining({ id: "conf:usenix" })]) })
    const invalidFilter = await client.callTool({ name: "search_venues", arguments: { query: "ATC", grade: "A" } })
    expect(invalidFilter.isError).toBe(true)
    const tsinghua = await client.callTool({ name: "search_venues", arguments: { query: "FSE", source: "tsinghua-2019", grade: "B" } })
    expect(tsinghua.structuredContent).toMatchObject({ exactMatches: 1, ambiguous: false, matches: expect.arrayContaining([expect.objectContaining({ id: "conf:fse" })]) })
  } finally { await client.close() }
}, 15_000)

test("HTTP adapter limits methods, paths, browser origins and body size", async () => {
  expect((await fetch(new URL("/other", endpoint))).status).toBe(404)
  expect((await fetch(endpoint)).status).toBe(405)
  expect((await fetch(endpoint, { method: "POST", headers: { Origin: "https://example.test" } })).status).toBe(403)
  const oversized = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: { padding: "a".repeat(18_000) } }),
  })
  expect(oversized.status).toBe(413)
})
