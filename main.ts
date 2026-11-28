// Doppio poster — the hand-in program (Node 22, standard library only).
//
// The entry is POST.json beside this file: the X post that carries the
// poster image. The program copies it to the output directory
// (MAKEFUN_OUTPUT_DIR, default /output) so the judge can read the post URL.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
copyFileSync(join(here, 'POST.json'), join(out, 'POST.json'));
