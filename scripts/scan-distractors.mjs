// Repère les distracteurs faibles (blank/mcq): longueur très différente de la bonne réponse.
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const DIR = fileURLToPath(new URL('../src/content/courses/', import.meta.url))
const rows = []
for (const f of readdirSync(DIR).filter((x) => x.endsWith('.json'))) {
  const c = JSON.parse(readFileSync(DIR + f, 'utf8'))
  for (const l of c.lessons) for (const q of l.questions) {
    const opts = q.options ?? q.choices
    if (!opts || (q.type !== 'blank' && q.type !== 'mcq')) continue
    const ok = opts[q.answerIndex]
    const bad = opts.filter((_, i) => i !== q.answerIndex)
    const L = (s) => s.length
    let score = 0
    if (q.type === 'blank') {
      for (const b of bad) {
        const r = L(b) / Math.max(L(ok), 1)
        if (r > 2.2 || r < 0.35) score += 1
      }
    } else {
      for (const b of bad) { const r = L(b) / Math.max(L(ok), 1); if (r < 0.3) score += 1 }
    }
    rows.push({ id: q.id, slug: c.slug, type: q.type, score, prompt: q.prompt, opts, a: q.answerIndex })
  }
}
const focus = /^ai-fluency|^teaching-ai|introduction-to-subagents/
rows.sort((x, y) => (focus.test(y.slug) - focus.test(x.slug)) || y.score - x.score)
if (process.argv[2] === "worst") for (const r of rows.filter((r) => r.score >= 2)) console.log(r.id, "|", r.prompt, "|", r.opts.map((o, i) => (i === r.a ? "*" : "") + o).join(" / "))
else if (process.argv[2] === "blank") for (const r of rows.filter((r) => r.type === 'blank' && focus.test(r.slug))) console.log(r.id, '|', r.prompt, '|', r.opts.map((o, i) => (i === r.a ? '*' : '') + o).join(' / '))
else console.log(rows.filter((r) => r.score >= 2).length, 'with score>=2 of', rows.length)
