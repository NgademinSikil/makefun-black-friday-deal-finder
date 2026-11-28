// DealScout entry for black-friday-deal-finder-01 (Node 22, standard library only).
// The site is the plain static files under app/ (index.html, styles.css, app.js,
// data.js); the screenshots are real renders under screenshots/. This program
// hands them in: it copies app/ and screenshots/ beside this file into the
// output directory and writes /output/dossier.json with the vendored make.fun
// library (vendor/makefun-frontend.ts, copied from the kit unchanged).
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Output-integrity guard: refuse to write a hand-in whose site or screenshots
// did not actually land in the output, or whose dossier came back empty.
const indexPath = join(out, 'app', 'index.html');
if (!existsSync(indexPath) || statSync(indexPath).size === 0) {
  throw new Error('hand-in aborted: app/index.html is missing from the output');
}
if (!existsSync(join(out, 'screenshots'))) {
  throw new Error('hand-in aborted: screenshots/ is missing from the output');
}
const dossier = buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 });
if (!dossier || dossier.length === 0) {
  throw new Error('hand-in aborted: dossier came back empty');
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the others refuse
// an entry the scorer would refuse (more than 4 screenshots or one over 256 KiB;
// more than 993 files and directories in app/ or 16 MiB of app files).
writeFileSync(join(out, 'dossier.json'), dossier);
