#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
import {listMotion3d,selectMotion3d,validateSpec,compositionFor} from './plan.mjs';
const argv=process.argv.slice(2),cmd=argv.shift();const opts={};let topic=[];for(let i=0;i<argv.length;i++){if(argv[i].startsWith('--')){const k=argv[i].slice(2);if(!argv[i+1]||argv[i+1].startsWith('--'))throw new Error(`missing value for ${k}`);opts[k]=argv[++i];}else topic.push(argv[i]);}
if(cmd==='list')console.log(JSON.stringify(listMotion3d(),null,2));
else if(cmd==='plan'){const p=selectMotion3d(topic.join(' '),{template:opts.template,aspect:opts.aspect,duration_s:opts.duration});if(!p)throw new Error('No 3D template matches. Use list and --template.');console.log(JSON.stringify(p,null,2));if(opts.spec)fs.writeFileSync(opts.spec,JSON.stringify(p.spec,null,2)+'\n',{flag:'wx'});}
else if(cmd==='render'){
 if(!opts.spec||!opts.out)throw new Error('render requires --spec FILE --out FILE');const spec=validateSpec(JSON.parse(fs.readFileSync(opts.spec,'utf8')));const output=path.resolve(opts.out);if(path.extname(output)!=='.mp4'||fs.existsSync(output))throw new Error('Output must be a new .mp4 path');const scale=Number(opts.scale??1);if(![.5,2/3,1].some(x=>Math.abs(x-scale)<1e-6))throw new Error('scale must be 0.5, 0.6666666666666666 or 1');
 // Some isolated Linux sandboxes deny NIC enumeration. Remotion's local bundle server uses loopback only.
 try{os.networkInterfaces()}catch(e){if(e.code!=='ERR_SYSTEM_ERROR'&&e.code!=='EACCES'&&e.code!=='EPERM')throw e;os.networkInterfaces=()=>({lo:[{address:'127.0.0.1',family:'IPv4',internal:true,netmask:'255.0.0.0',cidr:'127.0.0.1/8',mac:'00:00:00:00:00:00'}]});}
 const {bundle}=await import('@remotion/bundler');const {selectComposition,renderMedia}=await import('@remotion/renderer');
 let browserExecutable=opts.chrome||process.env.HDA_CHROME||undefined;
 let gl=opts.gl||'angle';
 if(browserExecutable==='bundled'){
   // Explicit opt-in for a supported Linux software-WebGL browser distribution.
   const chromium=(await import('@sparticuz/chromium')).default;browserExecutable=await chromium.executablePath();
   const binDir=path.dirname(browserExecutable);process.env.LD_LIBRARY_PATH=[binDir,process.env.LD_LIBRARY_PATH].filter(Boolean).join(path.delimiter);process.env.VK_ICD_FILENAMES=path.join(binDir,'vk_swiftshader_icd.json');gl=opts.gl||'swangle';
 }
 if(!['angle','swangle','angle-egl','egl','swiftshader','vulkan'].includes(gl))throw new Error('Unsupported GL backend');
 const concurrency=Number(opts.concurrency??2);if(!Number.isInteger(concurrency)||concurrency<1||concurrency>4)throw new Error('concurrency must be 1–4');
 const chromiumOptions={gl};
 const serveUrl=await bundle({entryPoint:fileURLToPath(new URL('./src/index.tsx',import.meta.url)),onProgress:()=>{}});const composition=await selectComposition({serveUrl,id:compositionFor(spec),inputProps:spec,browserExecutable,chromiumOptions});console.error(`Rendering ${composition.id}: ${composition.width}x${composition.height}, ${composition.durationInFrames} frames`);
 await renderMedia({composition,serveUrl,codec:'h264',inputProps:spec,outputLocation:output,browserExecutable,chromiumOptions,scale,muted:true,concurrency,overwrite:false,onProgress:({renderedFrames})=>{if(renderedFrames%30===0)console.error(`frames ${renderedFrames}/${composition.durationInFrames}`)}});console.log(output);
}else throw new Error('Usage: node motion3d/cli.mjs list | plan CONTENT [--template ID --duration 8 --aspect 16:9 --spec scene.json] | render --spec scene.json --out video.mp4 [--scale 0.5 --chrome PATH|bundled --gl angle]');
