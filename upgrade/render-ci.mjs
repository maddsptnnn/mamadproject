// Render CI pipeline upgrade Cerita Kota Mamad (portabel lokal + GitHub Actions).
// Usage: node render-ci.mjs --episode=antri --duration=64.746 --shard=0/10
//        [--width=720 --height=1280 --fps=30 --frames-dir=frames-ci --qc=1]
// Deterministik: frame i selalu updateSceneAtTime(i/fps).
import {mkdirSync,writeFileSync,existsSync,readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here=path.dirname(fileURLToPath(import.meta.url));
const opt={};
for(const a of process.argv.slice(2))if(a.startsWith('--')){const[k,v]=a.slice(2).split('=');opt[k]=v??'1'}
const episode=opt.episode||'antri';
const W=+(opt.width||720),H=+(opt.height||1280),FPS=+(opt.fps||30);
const duration=+(opt.duration||64.746);
const framesDir=path.resolve(here,opt['frames-dir']||'frames-ci');
const outDir=path.resolve(here,opt['out-dir']||'out-ci');
const [shardIdx,shardCount]=(opt.shard||'0/1').split('/').map(Number);
mkdirSync(framesDir,{recursive:true});mkdirSync(outDir,{recursive:true});

let puppeteer;
try{puppeteer=(await import('puppeteer')).default}
catch{
  const {createRequire}=await import('node:module');
  const require=createRequire('/home/hatch/workspace/roblox-shorts-ep54-mimpinyampur3/package.json');
  puppeteer=require('puppeteer');
}
const exe=process.env.PUPPETEER_EXECUTABLE_PATH||
  (existsSync('/home/hatch/.cache/puppeteer/chrome/linux-158.0.8127.88/chrome-linux64/chrome')
    ?'/home/hatch/.cache/puppeteer/chrome/linux-158.0.8127.88/chrome-linux64/chrome':undefined);
const browser=await puppeteer.launch({executablePath:exe,headless:true,
  args:['--no-sandbox','--disable-gpu-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader',
        '--disable-dev-shm-usage','--hide-scrollbars','--mute-audio']});
const page=await browser.newPage();
await page.setViewport({width:W,height:H,deviceScaleFactor:1});
page.on('pageerror',e=>console.log('[pageerror]',e.message));
page.on('console',m=>{if(m.type()==='error')console.log('[console]',m.text())});
page.on('requestfailed',r=>console.log('[reqfail]',r.url(),r.failure()?.errorText));
page.on('response',r=>{if(r.status()>=400)console.log('[http]',r.status(),r.url())});
const server=createServer((req,res)=>{
  const p=path.join(here,decodeURIComponent(new URL(req.url,'http://x').pathname));
  if(!p.startsWith(here)||!existsSync(p)){res.writeHead(404);res.end();return}
  res.writeHead(200,{'content-type':p.endsWith('.js')?'text/javascript':p.endsWith('.html')?'text/html':
    p.endsWith('.json')?'application/json':'application/octet-stream'});
  res.end(readFileSync(p));
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const port=server.address().port;
const tLoad=Date.now();
await page.goto(`http://127.0.0.1:${port}/episodes/${episode}/index.html?w=${W}&h=${H}`,
  {waitUntil:'load',timeout:60000});
await page.waitForFunction('window.__ready===true',{timeout:30000});
console.log(`loaded ${episode} ${W}x${H} shard ${shardIdx}/${shardCount} in ${Date.now()-tLoad}ms`);

if(opt.qc==='1'){
  const qc=await page.evaluate(()=>window.__qc());
  writeFileSync(path.join(outDir,'qc-report.json'),JSON.stringify(qc,null,1));
  console.log('QC',JSON.stringify(qc.metrics));
  if(qc.metrics.headPenetrations!==0)throw new Error('QC headPenetrations != 0');
  if(qc.metrics.cameraClips!==0)throw new Error('QC cameraClips != 0');
}
const total=Math.round(duration*FPS);
const start=opt.start!==undefined?+opt.start:Math.floor(total*shardIdx/shardCount);
const end=opt.end!==undefined?+opt.end:Math.floor(total*(shardIdx+1)/shardCount);
let msSum=0,drawCalls=0,tris=0;const t0=Date.now();
for(let i=start;i<end;i++){
  const stats=await page.evaluate(t=>window.__render(t),i/FPS);
  msSum+=stats.ms;drawCalls=stats.drawCalls;tris=stats.triangles;
  const fp=path.join(framesDir,`f${String(i).padStart(4,'0')}.jpg`);
  try{await page.screenshot({path:fp,type:'jpeg',quality:88,optimizeForSpeed:true})}
  catch{await page.screenshot({path:fp,type:'jpeg',quality:88})}
  if((i-start)%60===0)console.log(`shard ${shardIdx} frame ${i}/${total} elapsed ${((Date.now()-t0)/1000).toFixed(1)}s`);
}
const wall=(Date.now()-t0)/1000,n=end-start;
console.log(`RENDERED shard ${shardIdx}/${shardCount} ${n} frames ${W}x${H} wall=${wall.toFixed(1)}s drawCalls=${drawCalls} tris=${tris}`);
writeFileSync(path.join(outDir,`benchmark-shard${shardIdx}.json`),JSON.stringify(
  {episode,width:W,height:H,fps:FPS,frames:n,totalFrames:total,shard:`${shardIdx}/${shardCount}`,
   wallSec:+wall.toFixed(2),wallPerFrameMs:+(wall*1000/Math.max(1,n)).toFixed(1),
   avgSceneMs:+(msSum/Math.max(1,n)).toFixed(2),drawCalls,triangles:tris},null,1));
await browser.close();server.close();
