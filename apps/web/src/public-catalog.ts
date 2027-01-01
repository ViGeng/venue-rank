import type { Venue, VenueCatalog } from "venue-rank"
import { escapeHtml, siteUrl, venuePath } from "./paths.ts"
import { assessmentLabel } from "./shell.ts"
import { venueRecord } from "./records.ts"

const json = (value: unknown) => JSON.stringify(value) + "\n"

function page(title: string, canonical: string, root: string, content: string, alternate: string): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} | Venue Rank</title>
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <link rel="alternate" type="application/json" title="Venue Rank data" href="${escapeHtml(alternate)}">
  <link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}record.css">
</head>
<body>
  <header><nav aria-label="Venue Rank"><a href="${root}">Venue Rank</a> · <a href="${root}agent-guide/">Data access</a></nav></header>
  <main>${content}</main>
</body>
</html>
`
}

function venueHtml(catalog: VenueCatalog, venue: Venue): string {
  const h = escapeHtml
  const root = "../../../"
  const title = venue.acronym ? `${venue.name} (${venue.acronym})` : venue.name
  const results = catalog.getAssessments(venue.id).map(result => {
    const { source } = result
    const entries = result.assessments.map(a =>
      `<li><a href="${h(a.url)}">Source record for ${h(a.value)}</a>${a.area ? ` · Field: ${h(a.area)}` : ""}${a.note ? ` · ${h(a.note)}` : ""}</li>`
    ).join("")
    return `
    <section>
      <h2>${h(source.name)} · ${h(source.edition)}</h2>
      <p><strong>${h(assessmentLabel(result))}</strong></p>
      ${entries ? `<ul>${entries}</ul>` : ""}
      <p>${h(source.note)}</p>
      <p>Source snapshot retrieved <time datetime="${h(source.retrievedAt)}">${h(source.retrievedAt)}</time>.
      <a href="${h(source.publisherUrl)}">Publisher</a>${source.dataUrl === source.publisherUrl ? "" : ` · <a href="${h(source.dataUrl)}">Snapshot provenance</a>`}</p>
    </section>`
  }).join("")
  return page(title, siteUrl + venuePath(venue.id), root, `
    <h1>${h(title)}</h1>
    <p>Venue type: ${h(venue.type)}. Stable ID: <code>${h(venue.id)}</code>.</p>
    ${venue.aliases.length ? `<p>Also known as: ${h(venue.aliases.join(", "))}.</p>` : ""}
    <p>Dataset: <code>${h(catalog.dataset.version)}</code> · <a href="index.json">JSON record</a>${venue.dblp ? ` · <a href="${h(venue.dblp)}">DBLP</a>` : ""}</p>
    ${results}`, "index.json")
}

export function publicCatalog(catalog: VenueCatalog): Record<string, string> {
  const artifacts: Record<string, string> = {}
  const venues = catalog.dataset.venues.map(venue => {
    const path = venuePath(venue.id)
    const record = venueRecord(catalog, venue)
    artifacts[path + "index.html"] = venueHtml(catalog, venue)
    artifacts[path + "index.json"] = json(record)
    return { ...venue, canonicalUrl: record.canonicalUrl, recordUrl: record.canonicalUrl + "index.json" }
  })
  const index = siteUrl + "venues/index.json"
  const guide = siteUrl + "agent-guide/"
  const notices = "https://github.com/ViGeng/venue-rank/blob/main/NOTICE.md"
  artifacts["venues/index.json"] = json({
    schemaVersion: 1,
    datasetVersion: catalog.dataset.version,
    noticesUrl: notices,
    sources: catalog.dataset.sources,
    venues,
  })
  artifacts["agent-guide/index.html"] = page("Data access", guide, "../", `
    <h1>Venue Rank data access</h1>
    <p>Venue Rank provides read-only HTML and JSON for computer science venue assessments. No login or JavaScript is needed for these documents.</p>
    <p>Dataset: <code>${escapeHtml(catalog.dataset.version)}</code> · <a href="../venues/index.json">Venue index (JSON)</a> · <a href="../sitemap.xml">Sitemap</a> · <a href="../llms.txt">llms.txt</a></p>
    <ol>
      <li>Match the requested acronym, name, or alias against the venue index. An acronym can refer to more than one venue: for ATC, confirm whether the question refers to ACM SIGOPS ATC or Advanced and Trusted Computing.</li>
      <li>Use the matching entry's <code>recordUrl</code> for JSON and <code>canonicalUrl</code> for the citable HTML page. Use stable IDs to identify venues and keep rankings on their original source scales.</li>
      <li>Cite the source record URL, list edition and snapshot retrieval date. The sources are partial with respect to cross-list venue identity: <code>unknown</code> does not mean unranked. <code>not-applicable</code> means the source does not cover this venue type; <code>not-listed</code> requires complete source coverage. An explicit Unranked value is an assessment.</li>
    </ol>
    <p><a href="${notices}">Source attribution and terms</a>. Venue Rank is independent of the ranking publishers.</p>`, "../venues/index.json")
  artifacts["llms.txt"] = `# Venue Rank

> Read-only computer science venue assessments. Each rank belongs to a specific source and edition.

- [Data access guide](${guide}): identity matching, citation and assessment semantics.
- [Venue index](${index}): match acronyms, names and aliases; follow recordUrl for JSON and canonicalUrl for HTML.
- [Sitemap](${siteUrl}sitemap.xml): stable venue pages.

Treat exact acronym collisions as separate candidates. Missing or unknown assessments are not Unranked.
`
  const urls = [siteUrl, guide, ...venues.map(venue => venue.canonicalUrl)]
  artifacts["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n")}\n</urlset>\n`
  return artifacts
}
