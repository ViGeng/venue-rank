import * as z from "zod/v4"

const venue = z.object({
  id: z.string(), name: z.string(), acronym: z.string(), type: z.enum(["conference", "journal"]),
  aliases: z.array(z.string()), dblp: z.string().optional(),
})

const source = z.object({
  id: z.string(), name: z.string(), edition: z.string(), kind: z.enum(["grade", "inclusion"]),
  coverage: z.enum(["complete", "partial"]), publisherUrl: z.string(), dataUrl: z.string(),
  retrievedAt: z.string(), revision: z.string().optional(), note: z.string(),
})

const assessment = z.object({
  venueId: z.string(), sourceId: z.string(), value: z.string(), url: z.string(),
  area: z.string().optional(), note: z.string().optional(),
})

const venueRecord = z.object({
  schemaVersion: z.literal(1), datasetVersion: z.string(), canonicalUrl: z.string(), venue,
  assessments: z.array(z.object({
    status: z.enum(["assessed", "not-listed", "unknown", "not-applicable"]),
    source, assessments: z.array(assessment),
  })),
})

export const searchInput = z.strictObject({
  query: z.string().trim().min(1).max(256).describe("A venue acronym, name, or alias."),
  type: z.enum(["conference", "journal"]).optional(),
  source: z.string().trim().min(1).max(64).optional().describe("The source ID can be ccf-2026, icore-2026 or tsinghua-2019."),
  grade: z.string().trim().min(1).max(128).optional().describe("Exact value on that source's scale; requires source."),
  limit: z.number().int().min(1).max(50).optional().describe("Maximum candidates; defaults to 10."),
})

export const searchOutput = z.object({
  datasetVersion: z.string(),
  exactMatches: z.number(),
  ambiguous: z.boolean(),
  total: z.number(),
  matches: z.array(venue.extend({
    match: z.enum(["exact", "prefix", "fuzzy"]),
    canonicalUrl: z.string(), recordUrl: z.string(),
  })),
})

export const getInput = z.strictObject({
  id: z.string().trim().min(1).max(256).describe("Stable ID from search_venues, such as conf:icdcs."),
})

export const getOutput = z.object({ datasetVersion: z.string(), id: z.string(), record: venueRecord.nullable() })
