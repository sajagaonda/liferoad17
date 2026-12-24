// Resolve a logical image path to a real file at generation/build time.
// The original extension wins when both old and new files exist.
import fs from 'node:fs';
import path from 'node:path';

const extensions = ['.webp', '.jpg', '.jpeg', '.png'];
const imagePath = /((?:\.\.\/|\.\/|\/)?assets\/)([A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*)(\.(?:webp|jpe?g|png))(?=$|[^A-Za-z0-9_.\/-])/gi;

export function createAssetResolver(publicDir, { warn = console.warn } = {}) {
  const directories = new Map();
  const warned = new Set();
  function resolve(relative) {
    const match = /^assets\/([A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*)(\.(?:webp|jpe?g|png))$/i.exec(relative);
    if (!match) throw new Error(`Unsupported image path: ${relative}`);
    const [, stemPath, originalExt] = match;
    const directory = path.posix.dirname(stemPath);
    const stem = path.posix.basename(stemPath);
    const fullDir = path.join(publicDir, 'assets', directory);
    if (!directories.has(fullDir)) {
      directories.set(fullDir, fs.existsSync(fullDir)
        ? fs.readdirSync(fullDir, { withFileTypes: true }).filter(e => e.isFile()).map(e => e.name)
        : []);
    }
    const candidates = directories.get(fullDir).filter(name =>
      path.extname(name) && path.basename(name, path.extname(name)) === stem &&
      extensions.includes(path.extname(name).toLowerCase()));
    if (!candidates.length) throw new Error(`Missing image: ${relative} (WebP/JPG/JPEG/PNG)`);
    const exact = stem + originalExt;
    const sameExtension = candidates.filter(n => path.extname(n).toLowerCase() === originalExt.toLowerCase());
    const sorted = [...candidates].sort((a,b) =>
      extensions.indexOf(path.extname(a).toLowerCase()) - extensions.indexOf(path.extname(b).toLowerCase()) ||
      (a < b ? -1 : a > b ? 1 : 0));
    const chosen = candidates.includes(exact) ? exact :
      (sameExtension.length ? sorted.find(n => sameExtension.includes(n)) : sorted[0]);
    if (candidates.length > 1 && !warned.has(stemPath)) {
      warned.add(stemPath);
      warn(`[assets] Duplicate image ${stemPath}: ${candidates.sort().join(', ')}; using ${chosen}. Keep one file to avoid ambiguity.`);
    }
    return 'assets/' + (directory === '.' ? '' : directory + '/') + chosen;
  }
  function rewrite(text) {
    return text.replace(imagePath, (_, prefix, stem, ext) =>
      prefix.slice(0, -'assets/'.length) + resolve('assets/' + stem + ext));
  }
  return { resolve, rewrite };
}
