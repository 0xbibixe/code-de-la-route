// Audit de qualité du contenu (biais de réponses). Usage: node scripts/audit-content.mjs [--only slug1,slug2] [--json]
// Échoue (exit 1) si un cours dépasse un seuil. Seuils: voir THRESHOLDS.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DIR = fileURLToPath(new URL('../src/content/courses/', import.meta.url))
const THRESHOLDS = {
  minMcqForChecks: 8, // en dessous, les statistiques n'ont pas de sens
  maxCorrectLongestShare: 0.4, // part des mcq où la bonne réponse est la plus longue
  maxPositionShare: 0.4, // part max d'une même position de bonne réponse
  minTrueShare: 0.3, // vrai/faux: part de "vrai" entre 30% et 70%
  maxTrueShare: 0.7,
  minTfForChecks: 6,
  maxLongestRatio: 1.6, // bonne réponse > 1.6x la plus longue mauvaise = indice trop visible
  maxLongestRatioShare: 0.15,
}

const args = process.argv.slice(2)
const onlyIdx = args.indexOf('--only')
const only = onlyIdx >= 0 ? new Set((args[onlyIdx + 1] ?? '').split(',').map((s) => s.trim())) : null
const asJson = args.includes('--json')

// Dossier absent ou vide : rien à auditer, pas une erreur.
const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.json')) : []
const report = []
let failed = false

for (const file of files) {
  const course = JSON.parse(readFileSync(join(DIR, file), 'utf8'))
  if (only && !only.has(course.slug)) continue
  let mcq = 0
  let longest = 0
  let tooObvious = 0
  const pos = {}
  let tfTrue = 0
  let tf = 0
  let multiAllTicked = 0
  let lessonsUnderFive = 0
  for (const lesson of course.lessons) {
    if (lesson.questions.length < 5) lessonsUnderFive++
    for (const q of lesson.questions) {
      if (q.type === 'mcq') {
        mcq++
        const lens = q.choices.map((c) => c.length)
        const correct = lens[q.answerIndex]
        const bestWrong = Math.max(...lens.filter((_, i) => i !== q.answerIndex))
        if (correct >= Math.max(...lens) && correct > bestWrong) longest++
        if (correct / Math.max(bestWrong, 1) > THRESHOLDS.maxLongestRatio) tooObvious++
        pos[q.answerIndex] = (pos[q.answerIndex] ?? 0) + 1
      } else if (q.type === 'multi') {
        // Cocher toutes les cases ne doit jamais être la réponse : trop facile à deviner.
        if (q.answerIndexes.length === q.choices.length) multiAllTicked++
      } else if (q.type === 'truefalse') {
        tf++
        if (q.answer) tfTrue++
      }
    }
  }
  const problems = []
  if (lessonsUnderFive) problems.push(`${lessonsUnderFive} leçon(s) < 5 questions`)
  if (multiAllTicked) problems.push(`${multiAllTicked} question(s) multi où toutes les cases sont bonnes`)
  if (mcq >= THRESHOLDS.minMcqForChecks) {
    const longestShare = longest / mcq
    if (longestShare > THRESHOLDS.maxCorrectLongestShare)
      problems.push(`bonne réponse la plus longue: ${Math.round(longestShare * 100)}% (max ${THRESHOLDS.maxCorrectLongestShare * 100}%)`)
    const maxPos = Math.max(...Object.values(pos)) / mcq
    if (maxPos > THRESHOLDS.maxPositionShare)
      problems.push(`position dominante: ${Math.round(maxPos * 100)}% (max ${THRESHOLDS.maxPositionShare * 100}%)`)
    if (tooObvious / mcq > THRESHOLDS.maxLongestRatioShare)
      problems.push(`${Math.round((tooObvious / mcq) * 100)}% des mcq ont une bonne réponse >${THRESHOLDS.maxLongestRatio}x la plus longue mauvaise`)
  }
  if (tf >= THRESHOLDS.minTfForChecks) {
    const t = tfTrue / tf
    if (t < THRESHOLDS.minTrueShare || t > THRESHOLDS.maxTrueShare) problems.push(`vrai/faux déséquilibré: ${Math.round(t * 100)}% vrai`)
  }
  if (problems.length) failed = true
  report.push({ slug: course.slug, mcq, correctLongestPct: mcq ? Math.round((longest / mcq) * 100) : 0, tf, tfTruePct: tf ? Math.round((tfTrue / tf) * 100) : 0, problems })
}

if (asJson) console.log(JSON.stringify(report, null, 2))
else {
  if (report.length === 0) console.log('Aucun thème à auditer (dossier courses vide).')
  for (const r of report)
    console.log(`${r.problems.length ? 'KO' : 'ok'}  ${r.slug}  mcq=${r.mcq} longest=${r.correctLongestPct}% tf=${r.tf} vrai=${r.tfTruePct}%${r.problems.length ? '  -> ' + r.problems.join(' ; ') : ''}`)
  console.log(failed ? '\nAUDIT ÉCHOUÉ' : '\nAudit OK')
}
process.exit(failed ? 1 : 0)
