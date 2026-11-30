import {build} from 'esbuild';
import{mkdir,copyFile,cp,writeFile}from'node:fs/promises';
await mkdir('public',{recursive:true});
await build({entryPoints:['frontend/angular.js'],bundle:true,minify:true,format:'esm',outfile:'public/app.js',define:{'process.env.NODE_ENV':'"production"'}});
await Promise.all(['style.css','index.html'].map(f=>copyFile('frontend/'+f,'public/'+f)));
console.log('Built Angular frontend in public/');
await mkdir('dist/server',{recursive:true});
await mkdir('dist/.openai',{recursive:true});
await build({entryPoints:['worker/index.js'],bundle:true,minify:true,format:'esm',platform:'node',external:['cloudflare:*'],banner:{js:"import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);"},outfile:'dist/server/index.js',loader:{'.html':'text','.css':'text'},plugins:[{name:'js-as-asset',setup(b){b.onLoad({filter:/public\/app\.js$/},async args=>({contents:await(await import('node:fs/promises')).readFile(args.path,'utf8'),loader:'text'}))}}]});
await copyFile('.openai/hosting.json','dist/.openai/hosting.json');
console.log('Built hosted Worker');

await cp('drizzle','dist/.openai/drizzle',{recursive:true});

await writeFile('dist/server/wrangler.json', JSON.stringify({
  main: 'index.js',
  compatibility_date: '2026-11-30',
  compatibility_flags: ['nodejs_compat', 'enable_nodejs_http_server_modules'],
  d1_databases: [{
    binding: 'DB',
    database_name: 'clientflow',
    database_id: '00000000-0000-4000-8000-000000000000',
  }],
}, null, 2) + '\n');
