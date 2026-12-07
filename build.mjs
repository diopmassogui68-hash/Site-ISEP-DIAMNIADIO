import {build} from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {pages} from './src/routes.js';

const routes=[...pages,{key:'informations',label:'Informations',path:'informations'}];
const template=fs.readFileSync('index.html','utf8').replace('{{signature}}',
  [...'ISEP-AT DIAMNIADIO'].map((letter,i)=>'<i style="--letter:'+i+'">'+(letter===' '?'&nbsp;':letter)+'</i>').join(''));
fs.mkdirSync('dist',{recursive:true});
fs.rmSync('dist/app',{recursive:true,force:true});
fs.rmSync('dist/pages',{recursive:true,force:true});
// Heavy photographs are served as WebP, at most 1920 px wide. Results are cached
// so only new or changed pictures are converted again.
const converted=new Map();
const cacheDir='node_modules/.cache/isep-images';
fs.mkdirSync(cacheDir,{recursive:true});
fs.rmSync('dist/assets',{recursive:true,force:true});
fs.mkdirSync('dist/assets',{recursive:true});
await Promise.all(fs.readdirSync('public/assets').map(async name=>{
 const source=path.join('public/assets',name),stat=fs.statSync(source);
 if(!/\.(png|jpe?g)$/i.test(name)||stat.size<120*1024){fs.copyFileSync(source,path.join('dist/assets',name));return}
 const webp=name.replace(/\.(png|jpe?g)$/i,'.webp');
 const cached=path.join(cacheDir,stat.size+'-'+Math.round(stat.mtimeMs)+'-'+webp);
 if(!fs.existsSync(cached))await sharp(source).rotate().resize({width:1920,withoutEnlargement:true}).webp({quality:80,effort:4}).toFile(cached);
 fs.copyFileSync(cached,path.join('dist/assets',webp));
 converted.set(name,webp);
}));
const useWebp=text=>text.replace(/assets\/([\w-]+\.(?:png|jpe?g))/gi,(m,name)=>converted.has(name)?'assets/'+converted.get(name):m);
fs.copyFileSync('src/desktop.css','dist/desktop.css');
fs.copyFileSync('src/site.css','dist/site.css');

const entries=Object.fromEntries(routes.map(page=>[page.key,'entry:'+page.key]));
// HTTP navigation shares React and loads only the selected page. The classic
// bundles below also allow the exported site to open directly from disk.
const loaders=pages.map(p=>JSON.stringify(p.key)+":()=>Promise.all([import('./src/"+p.key+".jsx'),import('./src/content/"+p.key+".json')]).then(([view,data])=>({Page:view.default,content:data.default}))");
await build({
 stdin:{contents:"import {startSite} from './src/App.jsx'; startSite({"+loaders.join(',')+",informations:async()=>({Page:null,content:null})});",resolveDir:process.cwd(),sourcefile:'site-entry.js'},
 bundle:true,format:'esm',splitting:true,outdir:'dist/app',entryNames:'site',chunkNames:'chunks/[name]-[hash]',jsx:'automatic',minify:true,
 define:{'process.env.NODE_ENV':'"production"'}
});
await build({
 entryPoints:entries,outdir:'dist/pages',bundle:true,minify:true,jsx:'automatic',
 define:{'process.env.NODE_ENV':'"production"'},
 plugins:[{name:'page-entries',setup(builder){
  builder.onResolve({filter:/^entry:/},args=>({path:args.path.slice(6),namespace:'pages'}));
  builder.onLoad({filter:/.*/,namespace:'pages'},({path:key})=>{
   const page=pages.find(p=>p.key===key);
   const imports=page?"import Page from './src/"+key+".jsx';import content from './src/content/"+key+".json';":"const Page=null,content=null;";
   return {loader:'js',resolveDir:process.cwd(),contents:"import {mount} from './src/App.jsx';"+imports+"mount("+JSON.stringify(key)+",Page,content);"};
  });
 }}]
});
const families=['montserrat','inter','public-sans','manrope','courier-prime','plus-jakarta-sans','poppins','outfit'];
const sheets=families.flatMap(family=>fs.readdirSync('node_modules/@fontsource/'+family)
 .filter(file=>/^latin-(400|500|600|700|800|900)(-italic)?\.css$/.test(file))
 .map(file=>'@import "@fontsource/'+family+'/'+file+'";'));
await build({stdin:{contents:sheets.join('\n'),resolveDir:process.cwd(),loader:'css'},bundle:true,minify:true,loader:{'.woff2':'file','.woff':'file'},assetNames:'fonts/[name]',outfile:'dist/fonts.css'});
for(const page of routes){
 const folder=path.join('dist',page.path);
 const base=page.path?'../'.repeat(page.path.split('/').length):'./';
 fs.mkdirSync(folder,{recursive:true});
 const cover=page.key==='informations'?'':JSON.parse(fs.readFileSync('src/content/'+page.key+'.json','utf8')).cover;
 fs.writeFileSync(path.join(folder,'index.html'),useWebp(template.replace('{{base}}',base).replaceAll('{{page}}',page.key).replace('{{title}}',page.label).replace('{{preload}}',cover?'<link rel="preload" as="image" href="'+cover+'">':'')));
}


for(const dir of ['dist/app','dist/pages']){
 for(const file of fs.readdirSync(dir,{recursive:true})){
  const full=path.join(dir,String(file));
  if(!/\.js$/.test(full))continue;
  const text=fs.readFileSync(full,'utf8'),next=useWebp(text);
  if(next!==text)fs.writeFileSync(full,next);
 }
}
console.log('Images converties en WebP :',converted.size);
