// Regenerates docs/claims/REGISTRY.md from src/data/claims.ts (MKT-11).
// Usage: node --experimental-strip-types scripts/claims-report.mjs
import { writeFileSync, mkdirSync } from 'node:fs'
const { CLAIMS, STATE_LABEL, STALE_AFTER_DAYS } = await import('../src/data/claims.ts')
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')
const areas = [...new Set(CLAIMS.map((c) => c.area))]
let md = `# Groundwork product claim registry\n\nGenerated from \`src/data/claims.ts\`. Do not edit by hand: edit the source, then run\n\`node --experimental-strip-types scripts/claims-report.mjs\`.\n\n`
md += `- **Available**: deployed and enabled in production; the site may say it works.\n- **Available with setup**: works only with the stated prerequisite, which must appear with the claim.\n- **In development**: may appear only with an explicit "In development" label.\n- **Not available yet**: never advertised as a feature.\n\nAnything not in this registry is **not advertised**. Entries older than ${STALE_AFTER_DAYS} days fail \`npm test\` until they are re-verified.\n\n`
for (const a of areas) {
  md += `## ${a[0].toUpperCase() + a.slice(1)}\n\n| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |\n|---|---|---|---|---|---|---|\n`
  for (const c of CLAIMS.filter((x) => x.area === a))
    md += `| ${esc(c.name)} | ${STATE_LABEL[c.state]} | ${esc(c.copy)} | ${esc(c.prerequisites)} | ${c.owner} | ${esc(c.evidence)} | ${c.verified} |\n`
  md += '\n'
}
mkdirSync('docs/claims', { recursive: true })
writeFileSync('docs/claims/REGISTRY.md', md)
console.log(`wrote docs/claims/REGISTRY.md (${CLAIMS.length} claims)`)
