import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createAssetResolver } from './resolve-assets.mjs';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'liferoad17-assets-'));
try {
  const folder = path.join(dir,'assets','test');
  fs.mkdirSync(folder,{recursive:true});
  const put = name => fs.writeFileSync(path.join(folder,name),'path resolver fixture');
  const remove = name => fs.unlinkSync(path.join(folder,name));
  const warnings = [];
  const fresh = () => createAssetResolver(dir,{warn: msg => warnings.push(msg)});
  const logical = 'assets/test/scene.webp';
  put('scene.webp');
  assert.equal(fresh().resolve(logical),logical);
  put('scene.jpg');
  assert.equal(fresh().resolve(logical),logical);
  assert.equal(warnings.length,1);
  remove('scene.webp');
  assert.equal(fresh().resolve(logical),'assets/test/scene.jpg');
  assert.equal(fresh().rewrite(`url(../${logical}) <img src="./${logical}"> /${logical}`),
    'url(../assets/test/scene.jpg) <img src="./assets/test/scene.jpg"> /assets/test/scene.jpg');
  remove('scene.jpg');
  put('scene.JPEG');
  assert.equal(fresh().resolve(logical),'assets/test/scene.JPEG');
  remove('scene.JPEG');
  put('scene.png');
  assert.equal(fresh().resolve(logical),'assets/test/scene.png');
  remove('scene.png');
  assert.throws(() => fresh().resolve(logical),/Missing image/);
  assert.equal(fresh().rewrite('const unrelated = "scene.webp";'),'const unrelated = "scene.webp";');
  console.log('OK: image extension resolution, duplicate priority, relative paths and missing image detection');
} finally {
  fs.rmSync(dir,{recursive:true,force:true});
}
