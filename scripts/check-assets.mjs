import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createAssetResolver } from './resolve-assets.mjs';
const root = fileURLToPath(new URL('..', import.meta.url));
const publicDir = path.join(root,'public');
const baseline = process.argv.includes('--baseline');
const assets = createAssetResolver(publicDir);
const rows = fs.readFileSync(path.join(root,'docs/asset-map.csv'),'utf8').trim().split(/\r?\n/).slice(1);
function verifyImage(file) {
  const bytes = fs.readFileSync(file);
  const ext = path.extname(file).toLowerCase();
  const png = bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  const webp = bytes.subarray(0,4).toString('ascii') === 'RIFF' && bytes.subarray(8,12).toString('ascii') === 'WEBP';
  const jpg = bytes.subarray(0,3).equals(Buffer.from([255,216,255]));
  if (!(ext === '.png' ? png : ext === '.webp' ? webp : ['.jpg','.jpeg'].includes(ext) && jpg)) {
    throw Error(`Image header does not match extension: ${file}`);
  }
  return bytes;
}
let changed = 0;
for (const row of rows) {
  const [, , rel, size, hash] = row.split(',');
  const actual = assets.resolve(rel);
  const bytes = verifyImage(path.join(publicDir,actual));
  const differs = actual !== rel || bytes.length !== Number(size) ||
    crypto.createHash('sha256').update(bytes).digest('hex') !== hash;
  if (differs) {
    changed++;
    if (baseline) throw Error(`Asset differs from v0.15 baseline: ${rel} -> ${actual}`);
  }
}
// Check all supported image files, including new assets not in the original CSV.
function scan(dir) {
  for (const e of fs.readdirSync(dir,{withFileTypes:true})) {
    const f=path.join(dir,e.name);
    if(e.isDirectory()) scan(f);
    else if(e.isFile() && /\.(webp|jpe?g|png)$/i.test(e.name)) verifyImage(f);
  }
}
scan(path.join(publicDir,'assets'));
// Also check literal paths in the Vite entry and generated runtime/styles.
// Generation checks ensure these outputs match the selected image extension.
assets.rewrite(fs.readFileSync(path.join(root,'index.html'),'utf8'));
for (const file of fs.readdirSync(path.join(publicDir,'runtime')).filter(x=>x.endsWith('.js'))) {
  const r = spawnSync(process.execPath,['--check',path.join(publicDir,'runtime',file)],{stdio:'inherit'});
  if (r.status !== 0) process.exit(r.status || 1);
}
console.log(`OK: ${rows.length} baseline image slots resolved; ${changed} changed from v0.15; image signatures and classic JS syntax valid`);
