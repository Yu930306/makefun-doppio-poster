// Doppio poster — the hand-in program (Node 22, standard library only).
//
// The entry is POST.json beside this file: the X post that carries the
// poster image. The program copies it to the output directory
// (MAKEFUN_OUTPUT_DIR, default /output) so the judge can read the post URL.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
const dest = join(out, 'POST.json');
copyFileSync(join(here, 'POST.json'), dest);
// Verify the hand-in is a real X post URL before the judge reads it.
const { url } = JSON.parse(readFileSync(dest, 'utf8'));
if (typeof url !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
  throw new Error(`POST.json has no valid X post URL: ${url}`);
}
console.log(`Doppio poster post: ${url}`);
