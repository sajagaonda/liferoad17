import { defineConfig } from 'vite';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
export default defineConfig({
  base:'./',
  plugins:[{
    name:'liferoad17-source-generation',
    handleHotUpdate({file,server}){
      const rel=path.relative(root,file).split(path.sep).join('/');
      if(!rel.startsWith('src/')||rel.startsWith('src/generated/')||! /\.(js|html|css|json)$/.test(rel))return;
      for(const script of ['generate-episodes.mjs','generate-runtime.mjs']){
        const result=spawnSync(process.execPath,[path.join(root,'scripts',script)],{cwd:root,stdio:'inherit'});
        if(result.status!==0)throw new Error('Source generation failed: '+script);
      }
      server.ws.send({type:'full-reload',path:'*'});
      return [];
    }
  }]
});
