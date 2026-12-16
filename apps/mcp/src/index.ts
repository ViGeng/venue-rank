import {
  createMcpHandler,
  hostHeaderValidationResponse,
  localhostAllowedHostnames,
  localhostAllowedOrigins,
  McpServer,
  originValidationResponse,
} from "@modelcontextprotocol/server"
import { getDefaultCatalog, normalizeVenueQuery } from "venue-rank"
import { siteUrl, venuePath } from "../../web/src/paths.ts"
import { venueRecord } from "../../web/src/records.ts"
import { getInput, getOutput, searchInput, searchOutput } from "./schemas.ts"

const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }

function jsonResult<T extends Record<string, unknown>>(value: T) {
  return { structuredContent: value, content: [{ type: "text" as const, text: JSON.stringify(value) }] }
}

function toolError(text: string) {
  return { isError: true as const, content: [{ type: "text" as const, text }] }
}

function makeServer() {
  const server = new McpServer({ name: "venue-rank", version: "0.1.0" })
  const catalog = getDefaultCatalog()
  const datasetVersion = catalog.dataset.version

  server.registerTool("search_venues", {
    description: "Search the read-only venue catalog by acronym, name, or alias. Returns candidate identities, not a single guessed answer. Use get_venue with a verified ID; ATC and FSE can each mean distinct venues.",
    inputSchema: searchInput,
    outputSchema: searchOutput,
    annotations,
  }, ({ query, type, source, grade, limit = 10 }) => {
    if (!normalizeVenueQuery(query)) return toolError("Use a venue name or acronym containing letters or numbers.")
    if (grade && !source) return toolError("A grade filter requires a source ID.")
    const sourceInfo = catalog.dataset.sources.find(s => s.id === source)
    if (source && !sourceInfo) return toolError("Unknown source. Use one of: " + catalog.dataset.sources.map(s => s.id).join(", "))
    if (grade && !sourceInfo?.labels.includes(grade)) return toolError("The grade is not in this source's assessment scale.")
    const results = catalog.search(query, {
      limit: catalog.dataset.venues.length,
      ...(type ? { type } : {}),
      ...(source ? { sourceId: source } : {}),
      ...(grade ? { value: grade } : {}),
    })
    const exactMatches = results.filter(result => result.match === "exact").length
    const matches = results.slice(0, limit).flatMap(({ venue, match }) => {
      if (match === "browse") return []
      const canonicalUrl = siteUrl + venuePath(venue.id)
      return [{ ...venue, match, canonicalUrl, recordUrl: canonicalUrl + "index.json" }]
    })
    return jsonResult({ datasetVersion, ambiguous: exactMatches > 1, exactMatches, total: results.length, matches })
  })

  server.registerTool("get_venue", {
    description: "Retrieve one venue by stable ID, with each source's original assessment, edition, retrieval date, and source URL. Null means the ID was not found. An unknown assessment is not Unranked.",
    inputSchema: getInput,
    outputSchema: getOutput,
    annotations,
  }, ({ id }) => {
    const venue = catalog.getVenue(id)
    return jsonResult({ datasetVersion, id, record: venue ? venueRecord(catalog, venue) : null })
  })
  return server
}

const mcp = createMcpHandler(makeServer, {
  legacy: "stateless",
  responseMode: "json",
  maxRequestBodySize: 16 * 1024,
})

type Env = { MCP_ALLOWED_HOSTS?: string; MCP_ALLOWED_ORIGINS?: string }

const csv = (value: string | undefined) => value?.split(",").map(entry => entry.trim()).filter(Boolean) ?? []

export default {
  async fetch(request: Request, env: Env = {}): Promise<Response> {
    if (new URL(request.url).pathname !== "/mcp") return new Response("Not found", { status: 404 })
    const hosts = env.MCP_ALLOWED_HOSTS === undefined ? localhostAllowedHostnames() : csv(env.MCP_ALLOWED_HOSTS)
    const origins = env.MCP_ALLOWED_HOSTS === undefined && env.MCP_ALLOWED_ORIGINS === undefined ? localhostAllowedOrigins() : csv(env.MCP_ALLOWED_ORIGINS)
    const rejected = hostHeaderValidationResponse(request, hosts) ?? originValidationResponse(request, origins)
    return rejected ?? mcp.fetch(request)
  },
}
