export const siteUrl = "https://wgeng.site/venue-rank/"

function slug(value: string): string {
  // Escape every other character with a delimited code point. DBLP IDs can
  // contain slashes, e.g. conf:uss/hotsec; never turn those into path segments.
  return Array.from(value, c => /^[a-z0-9-]$/.test(c) ? c : "~" + c.codePointAt(0)!.toString(16) + "~").join("")
}

export function venuePath(id: string): string {
  const split = id.indexOf(":")
  if (split <= 0 || split === id.length - 1) throw new Error("Venue ID must contain a namespace and key: " + id)
  return ["venues", slug(id.slice(0, split)), slug(id.slice(split + 1)), ""].join("/")
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!)
}
