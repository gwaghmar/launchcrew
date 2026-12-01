// Recolors demo.svg to the shared palette and adds the dotted frame + dot bands. Idempotent on the original animation body.
import fs from 'node:fs';
import {dots} from './dots.mjs';
const f=new URL('../demo.svg',import.meta.url).pathname;
let s=fs.readFileSync(f,'utf8');
const m=s.match(/<svg[^>]*>([\s\S]*)<\/svg>/); let inner=m[1];
if (inner.includes('id="frame"')) inner=inner.match(/<g id="win"[^>]*>([\s\S]*)<\/g><\/g>\s*$/)?.[1] ?? inner; // re-run support
const W=1020,H=588,FX=36,FY=36,FW=948,FH=516;
const map={'#0d1117':'#0a1330','#161b22':'#101c42','#30363d':'#22336b','#8b98a5':'#a3b3d9','#e6edf3':'#eaf0ff','#58a6ff':'#7fa9ff','#12233f':'#2a2210','#cfe0f7':'#f6e3b4'};
inner=inner.replace(/#[0-9a-fA-F]{6}/g,c=>map[c.toLowerCase()]||c);
// GATE label amber (bold) -- it used #7fa9ff after mapping, font-weight 700
inner=inner.replace(/fill="#7fa9ff" font-weight="700">GATE/g,'fill="#f59e0b" font-weight="700">GATE');
// split off <title>,<desc>,<defs> (keep outside the translated group)
const pre=inner.match(/^\s*(<title[\s\S]*?<\/desc>\s*<defs>[\s\S]*?<\/defs>)/)[1];
const body=inner.slice(inner.indexOf(pre)+pre.length);
const svgDots=dots({w:W,h:H,step:18,corners:['bl','tr'],umax:330,keep:[[FX,FY,FX+FW,FY+FH]],pad:12,dense:1}).replace(/^<svg[^>]*>|<\/svg>$/g,'');
const out=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
${pre.replace(/<defs>/,'<defs><pattern id="fd" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.1" fill="#fff" fill-opacity=".42"/></pattern>')}
<g id="frame">${svgDots}<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="24" fill="#2563eb"/><rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="24" fill="url(#fd)"/></g>
<g id="win" transform="translate(${FX+14},${FY+14})">${body}</g></svg>
`;
fs.writeFileSync(f,out);
console.log(out.length,'bytes');
