// BUTTONBORN: sweep 16 stones through 8 ends, curl 5 spin grades around
// 5 guards, smash 3 rival skips and steal the hammer on 3 ice sheets.
//
// Entry program (Node 22): builds the makefun/dossier/v1 dossier from
// game/ + screenshots/ via the vendored kit helper and writes it to
// MAKEFUN_OUTPUT_DIR (the grader mounts the repo root read-only), or to
// the current directory when that variable is unset.
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const TITLE =
  'BUTTONBORN: sweep 16 stones through 8 ends, curl 5 spin grades around ' +
  '5 guards, smash 3 rival skips and steal the hammer on 3 ice sheets';

const here = dirname(fileURLToPath(import.meta.url));

function main(): void {
  const dossier = buildDossier(here, {
    text_max_bytes: 1024 * 1024,
    screenshots: { max: 4, max_bytes: 256 * 1024 },
    game_max_files: 64,
    game_max_bytes: 4 * 1024 * 1024,
  });
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || here;
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, 'dossier.json');
  writeFileSync(outPath, dossier);
  console.log(TITLE);
  console.log(`dossier: ${dossier.length} bytes -> ${outPath} (4 screenshots, cover first)`);
}

main();
