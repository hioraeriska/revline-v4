

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const lines = Array.from(readFileSync(path, 'utf8')).reverse().join('').split('\n').reverse();
  const out = join('/output', name.slice(0, -2) + 'out');
  writeFileSync(out, lines.join('\n') + (lines.at(-1) && '\n'));
}
