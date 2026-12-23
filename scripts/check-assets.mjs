import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const rows = fs.readFileSync(path.join(root,'docs/asset-map.csv'),'utf8').trim().split(/\r?\n/).slice(1);
for (const row of rows) {
  const [, , rel, size, hash] = row.split(',');
  const bytes = fs.readFileSync(path.join(root,'public',rel));
  if (bytes.length !== Number(size) || crypto.createHash('sha256').update(bytes).digest('hex') !== hash) throw Error(`Asset differs from v0.15 baseline: ${rel}`);
}
for (const file of fs.readdirSync(path.join(root,'public/runtime')).filter(x=>x.endsWith('.js'))) {
  const r = spawnSync(process.execPath,['--check',path.join(root,'public/runtime',file)],{stdio:'inherit'});
  if (r.status !== 0) process.exit(r.status || 1);
}
console.log(`OK: ${rows.length} baseline images and classic JS syntax`);
