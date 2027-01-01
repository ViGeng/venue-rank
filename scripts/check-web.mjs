import assert from "node:assert/strict"
import { readFile, access, readdir } from "node:fs/promises"
import { join, relative } from "node:path"
import { fileURLToPath } from "node:url"
import { bundledDataset, getDefaultCatalog } from "venue-rank"

const root = new URL("../apps/web/dist/", import.meta.url)
const html = await readFile(new URL("index.html", root), "utf8")
const sitemap = await readFile(new URL("sitemap.xml", root), "utf8")
assert.match(html, /<title>Venue Rank[^<]*CCF[^<]*Tsinghua/)
assert.match(html, /<link rel="canonical" href="https:\/\/wgeng\.site\/venue-rank\/"/)
assert.match(html, /<h1[^>]*>Computer science conference and journal rankings<\/h1>/)
const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1] ?? ""
assert.match(header, /<a\b[^>]*\shref="https:\/\/github\.com\/ViGeng\/venue-rank"[^>]*>GitHub\b/, "The header must link to the GitHub repository.")
assert.match(html, /<th scope="col">Tsinghua <span>2019<\/span><\/th>/)
assert.match(html, /<noscript><p class="shell">[^<]*Tsinghua TH-CPL/)
assert.doesNotMatch(html, /Tsinghua[^<]*are not included/)
const rows = html.match(/<tr><td class="venue-cell">.*?<\/tr>/g) ?? []
for (const row of rows) assert.equal((row.match(/class="assessment-cell"/g) ?? []).length, 3)
const aaai = rows.find(row => row.includes("AAAI Conference on Artificial Intelligence"))
assert(aaai, "The initial page is missing AAAI.")
assert.match(aaai, /aria-label="Tsinghua: A">A<\/span>/)
assert.equal(rows.length, 24)
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
assert.equal(new Set(ids).size, ids.length, "The initial page contains duplicate IDs.")
assert(!html.includes("<!--app-html-->"), "The catalog was not prerendered.")
const structured = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1]
assert(structured, "The structured metadata is missing.")
assert.equal(JSON.parse(structured)["@graph"][0].url, "https://wgeng.site/venue-rank/")
assert.match(sitemap, /<loc>https:\/\/wgeng\.site\/venue-rank\/<\/loc>/)
assert(!sitemap.includes("?" + "q="), "Search combinations must not be listed in the sitemap.")
for (const match of html.matchAll(/(?:src|href)="(\.\/assets\/[^"?#]+)"/g)) await access(new URL(match[1], root))
await access(new URL("social-icon.png", root))
console.log("The production HTML includes the catalog, canonical metadata, structured data, and sitemap with valid asset paths.")

const built = JSON.parse(await readFile(new URL("venues/index.json", root), "utf8"))
assert.equal(built.schemaVersion, 1)
assert.equal(built.datasetVersion, bundledDataset.version)
assert.deepEqual(built.sources, bundledDataset.sources)
assert.equal(built.venues.length, bundledDataset.venues.length)
assert.equal(new Set(built.venues.map(venue => venue.id)).size, bundledDataset.venues.length)
assert.equal(new Set(built.venues.map(venue => venue.canonicalUrl)).size, bundledDataset.venues.length)
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
const origin = "https://wgeng.site/venue-rank/"
assert.deepEqual(locs, [origin, origin + "agent-guide/", ...built.venues.map(venue => venue.canonicalUrl)])
const catalog = getDefaultCatalog()
let bytes = Buffer.byteLength(html) + Buffer.byteLength(sitemap) + Buffer.byteLength(JSON.stringify(built))
const fixture = new Map()
const expected = new Set(["index.html", "agent-guide/index.html", "venues/index.json", "sitemap.xml", "llms.txt", "record.css", "favicon.svg", "social-icon.png"])
for (const entry of built.venues) {
  assert.match(entry.canonicalUrl, /^https:\/\/wgeng\.site\/venue-rank\/venues\/[a-z0-9~-]+\/[a-z0-9~-]+\/$/)
  assert.equal(entry.recordUrl, entry.canonicalUrl + "index.json")
  const dir = entry.canonicalUrl.slice(origin.length)
  expected.add(dir + "index.html")
  expected.add(dir + "index.json")
  const [recordHtml, recordJson] = await Promise.all([
    readFile(new URL(dir + "index.html", root), "utf8"),
    readFile(new URL(dir + "index.json", root), "utf8"),
  ])
  bytes += Buffer.byteLength(recordHtml) + Buffer.byteLength(recordJson)
  assert(recordHtml.includes('<link rel="canonical" href="' + entry.canonicalUrl + '">'))
  assert(recordHtml.includes('href="index.json"'))
  assert(!recordHtml.includes("<script"), "Permanent venue pages must render without JS.")
  assert.deepEqual(JSON.parse(recordJson).venue, catalog.getVenue(entry.id))
  const record = JSON.parse(recordJson)
  assert.equal(record.canonicalUrl, entry.canonicalUrl)
  assert.equal(record.datasetVersion, bundledDataset.version)
  assert.equal(record.schemaVersion, 1)
  assert.deepEqual(record.assessments.map(result => [result.source.id, result.source.retrievedAt, result.status, result.assessments]),
    catalog.getAssessments(entry.id).map(result => [result.source.id, result.source.retrievedAt, result.status, result.assessments]))
  if (["conf:atc", "conf:usenix", "conf:icdcs", "conf:uss/hotsec", "journals:ijis"].includes(entry.id)) fixture.set(entry.id, { record, html: recordHtml })
}
assert.notEqual(fixture.get("conf:atc").record.canonicalUrl, fixture.get("conf:usenix").record.canonicalUrl)
assert.equal(fixture.get("conf:atc").record.assessments.find(a => a.source.id === "ccf-2026").status, "unknown")
assert.match(fixture.get("conf:atc").html, /Not verified/)
assert.match(fixture.get("conf:icdcs").html, /International Conference on Distributed Computing Systems/)
const ijis = fixture.get("journals:ijis").html
assert.match(ijis, /Tsinghua · 2019<\/h2>\s*<p><strong>B<\/strong>/)
assert.match(ijis, /TH-CPL\.pdf#page=11"/)
assert.match(ijis, /TH-CPL\.pdf#page=13"/)
assert.match(fixture.get("conf:uss/hotsec").record.canonicalUrl, /uss~2f~hotsec/)
assert(bytes < 8 * 1024 * 1024, "Generated static venue content exceeds 8 MiB.")
assert.match(html, /href="\.\/venues\/index\.json"/)
assert.match(html, /<a class="venue-button" href="\.\/venues\/[a-z0-9~-]+\/[a-z0-9~-]+\/">/)
const guide = await readFile(new URL("agent-guide/index.html", root), "utf8")
const llms = await readFile(new URL("llms.txt", root), "utf8")
assert.match(guide, /href="\.\.\/venues\/index\.json"/)
assert.match(llms, /https:\/\/wgeng\.site\/venue-rank\/agent-guide\//)
const published = await readdir(root, { recursive: true, withFileTypes: true })
const distPath = fileURLToPath(root)
for (const file of published.filter(file => file.isFile())) {
  const name = relative(distPath, join(file.parentPath, file.name)).replaceAll("\\", "/")
  assert(expected.has(name) || /^assets\/index-[\w-]+\.(?:css|js)$/.test(name), `Unexpected public asset: ${name}`)
}
console.log(`Validated ${built.venues.length} permanent HTML/JSON record pairs and public links; generated catalog: ${(bytes / 1024 ** 2).toFixed(2)} MiB.`)
