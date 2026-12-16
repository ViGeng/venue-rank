# Venue Rank MCP preview

This optional, read-only MCP adapter is not deployed by this repository. GitHub Pages continues to serve the static data. There is deliberately no public server URL, deployment workflow, credential requirement, or database here.

The fetch-native default export at `src/index.ts` serves only `POST /mcp` calls through the [official TypeScript SDK v2](https://github.com/modelcontextprotocol/typescript-sdk), using [Streamable HTTP](https://modelcontextprotocol.io/specification/latest/basic/transports). It supports MCP 2026-07-28 and the SDK's stateless compatibility mode for 2025-era Streamable HTTP clients. It has no persistent sessions, origins or hosts are allowlisted, and no outbound fetches or externally changeable state are exposed. A hostname must be deliberately enabled before placing the adapter behind a public web runtime. Browser cross-origin calls are not enabled.

- `search_venues`: returns candidate IDs, names, aliases, and permanent source links. Filter by type, source, and grade. `ambiguous` and `exactMatches` count exact candidates before truncation, so limiting results never silently disambiguates a namesake.
- `get_venue`: retrieves a stable ID from search, such as `conf:icdcs`. The result includes list editions, retrieval dates, source links, and distinct assessment statuses. It reuses the site's JSON record shape.

From the repository root, `npm ci --ignore-scripts && npm run check` builds the core library and exercises both protocol modes against a real loopback HTTP listener with the official MCP client. The tests do not contact a hosted service. For local manual use, `npm run build -w venue-rank && npm run mcp:dev` starts the adapter on `http://127.0.0.1:8787/mcp`.

This handler has the fetch interface used by Cloudflare Workers and similar runtimes. If deploying later, explicitly configure the public hostname(s) via `MCP_ALLOWED_HOSTS` (comma-separated hostnames) before accepting traffic. `MCP_ALLOWED_ORIGINS` optionally narrows accepted Origin headers; ordinary non-browser MCP clients need none. Configure rate limits at the hosting edge and check the same two tools after deployment. Only then add the verified service URL to the site guide.
