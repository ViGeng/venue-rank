import type { Venue, VenueCatalog } from "venue-rank"
import { siteUrl, venuePath } from "./paths.ts"

export function venueRecord(catalog: VenueCatalog, venue: Venue) {
  return {
    schemaVersion: 1,
    datasetVersion: catalog.dataset.version,
    canonicalUrl: siteUrl + venuePath(venue.id),
    venue,
    assessments: catalog.getAssessments(venue.id).map(result => {
      const { id, name, edition, kind, coverage, publisherUrl, dataUrl, retrievedAt, revision, note } = result.source
      return { status: result.status, source: { id, name, edition, kind, coverage, publisherUrl, dataUrl, retrievedAt, revision, note }, assessments: result.assessments }
    }),
  }
}
