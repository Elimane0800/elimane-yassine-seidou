// Citations consolidées au 31 décembre 2026 à partir des listes fournies par Elimane.
// HalluGraph : 11 OpenAlex + 5 Scholar - 4 doublons (Workflow Signal Protocol,
// Optimization of the RAG workflow, TCK-QA et Semantic Conflict Detection).
// ReGA : Information Integrity (Scholar) et SkillForge (OpenAlex, référence vérifiée).
// Une œuvre est comptée une seule fois, selon son année de première publication.
const publications = [
  { title: 'Reassessing the Role of Prompt Engineering', year: 2025, citations: {} },
  { title: 'HalluGraph', year: 2025, citations: { 2025: 1, 2026: 11 } },
  { title: 'ReGA', year: 2026, citations: { 2026: 2 } },
  { title: 'BPACC', year: 2026, citations: {} },
  { title: 'Intent-Driven Recommendation of CEI Orchestration Frameworks', year: 2026, citations: {} },
  { title: 'What SLA Can I Commit To?', year: 2026, citations: {} },
]

const citationCounts = publications.map(publication =>
  Object.values(publication.citations).reduce((sum, count) => sum + count, 0),
).sort((a, b) => b - a)

export const researchMetrics = {
  publications: publications.length,
  citations: citationCounts.reduce((sum, count) => sum + count, 0),
  hIndex: citationCounts.filter((count, index) => count >= index + 1).length,
  i10Index: citationCounts.filter(count => count >= 10).length,
  years: [2025, 2026].map(year => ({
    year,
    publications: publications.filter(publication => publication.year === year).length,
    citations: publications.reduce((sum, publication) => sum + (publication.citations[year] ?? 0), 0),
  })),
}
