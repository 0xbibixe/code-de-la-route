import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { buildIdLock, diffIdLock, ID_LOCK_FILE, readContentCourses } from './idLock';

/**
 * Regenerates src/content/idLock.json. Run it only after checking that every listed change is
 * intended: an id whose meaning changed keeps the learner's old review history for that id.
 */
function main(): void {
  const file = join(process.cwd(), ID_LOCK_FILE);
  const next = buildIdLock(readContentCourses());
  const previous = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Record<string, string>) : {};
  const changes = diffIdLock(previous, next);
  writeFileSync(file, `${JSON.stringify(next, null, 2)}\n`);
  for (const c of changes) console.log(`  - ${c}`);
  console.log(`${ID_LOCK_FILE} : ${Object.keys(next).length} ids, ${changes.length} changement(s).`);
}

main();
