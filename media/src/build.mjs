// Generates hero.html, gate.html, panel-frame.html with inline SVG dot-matrix backgrounds.
import fs from 'node:fs';
const dir = new URL('.', import.meta.url).pathname;

// WCAG contrast check
const lum = h => { const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4); return .2126*c[0]+.7152*c[1]+.0722*c[2]; };
const cr = (a,b) => { const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p); return ((x+.05)/(y+.05)); };
const pairs = [['ink on page','#0b1220','#ffffff'],['muted on page','#475569','#ffffff'],['blue on page','#2563eb','#ffffff'],
 ['t-ink on navy','#eaf0ff','#0a1330'],['t-dim on navy','#a3b3d9','#0a1330'],['t-dim on bar','#a3b3d9','#101c42'],
 ['t-blue on navy','#7fa9ff','#0a1330'],['t-blue on sel','#7fa9ff','#142a66'],['t-ink on sel','#eaf0ff','#142a66'],
 ['sel-desc on sel','#c9d8fb','#142a66'],['amber on navy','#f59e0b','#0a1330'],['amber on amber-bg','#f59e0b','#2a2210']];
for (const [n,a,b] of pairs) { const r=cr(a,b); console.log(r.toFixed(2), r>=4.5?'AA':'FAIL', n); }

import {dots} from './dots.mjs';
const head = (w,h,extra='')=>`<!doctype html><meta charset=utf-8><link rel=stylesheet href=term.css>\n<style>body{width:${w}px;height:${h}px;${extra}}</style>\n`;
const winbar = '<div class=bar><i style=background:#ff5f56></i><i style=background:#ffbd2e></i><i style=background:#27c93f></i><b>claude code - illustrative</b></div>';

// HERO 1280x640
{
  const W=1280,H=640;
  const FR=[560,64,1228,576]; // frame rect (approx, verified by render)
  const svg=dots({w:W,h:H,step:16,corners:['bl','tr'],umax:600,keep:[[0,0,548,470],FR],dense:1.15});
  fs.writeFileSync(dir+'hero.html', head(W,H,'display:flex;align-items:center;padding:0 52px 0 64px;gap:48px')+`<style>
.l{width:470px;flex:none;color:var(--ink);position:relative}
h1{font-size:60px;line-height:1.05;letter-spacing:-.025em;font-weight:650}
h1 span{display:block;white-space:nowrap;color:var(--blue)}
.l p{margin-top:24px;font-size:15px;line-height:1.5;color:var(--muted)}
.l p b{color:var(--ink);font-weight:600}
.frame{flex:1;position:relative}
.body{font-size:18px;padding:26px 30px 28px}.opt .t span{font-size:15.5px}.hint{font-size:15px}.bar{height:44px}
</style>
${svg}
<div class=l><h1>One command.<span>Your AI app, live.</span></h1>
<p><b>launchcrew</b> &middot; free, MIT<br>github.com/gwaghmar/launchcrew</p></div>
<div class=frame><div class=term>${winbar}
<div class=body>
<div><span class=p>&gt;</span> /launchcrew build a finance Q&amp;A agent on our ERP</div>
<div class=q>Which kind of app is this?</div>
<div class="opt sel"><span class=m>&#10095;</span><div class=t><b>Enterprise <span class=rec style="display:inline;font-size:inherit">(Recommended)</span></b><span>Company data, SSO and an approval trail are in play.</span></div></div>
<div class=opt><span class=m></span><div class=t><b>Small business</b><span>Your own data, no IT review needed.</span></div></div>
<div class=opt><span class=m></span><div class=t><b>Personal</b><span>Just you, no company systems.</span></div></div>
<div class=hint>Next: discover (read-only, asks before each channel)</div>
</div></div></div>
`);
}
// GATE: tight crop of the framed terminal on a dotted page, 900 wide card + margin
{
  const W=980,H=454, M=40;
  const svg=dots({w:W,h:H,step:18,corners:['bl','tr'],umax:300,keep:[[M,M,W-M,H-M]],pad:10,dense:.75});
  fs.writeFileSync(dir+'gate.html', head(W,H,`padding:${M}px`)+`<style>.frame{position:relative}.body{font-size:15px}.cmd{margin-top:8px;padding-left:16px}</style>
${svg}
<div class=frame><div class=term>${winbar}
<div class=body>
<div class=dim>This will run in your project folder:</div>
<div class=cmd>$ npm install</div>
<div class=cmd>$ vercel deploy</div>
<div class=q><span class=gt>Gate 3:</span> install packages and deploy to Vercel?</div>
<div class="opt sel"><span class=m>&#10095;</span><div class=t><b>Yes, deploy <span class=rec style="display:inline;font-size:inherit">(Recommended)</span></b><span>Creates one Vercel project. You can remove it later.</span></div></div>
<div class=opt><span class=m></span><div class=t><b>Not yet</b><span>Nothing runs. Your answers stay in .crew/.</span></div></div>
</div></div></div>
`);
}
// PANEL: panel.html (unchanged) in an iframe inside the same frame, 1200 wide
{
  const PH=Number(process.argv[2]||1500)-24, W=1200, M=52, FW=W-2*M, FP=16, H=PH+2*FP+2*M;
  const svg=dots({w:W,h:H,step:18,corners:['bl','tr'],umax:520,keep:[[M,M,W-M,H-M]],pad:12,dense:1.1});
  fs.writeFileSync(dir+'panel-frame.html', head(W,H,`padding:${M}px`)+`<style>.frame{position:relative;padding:${FP}px}iframe{display:block;width:${FW-2*FP}px;height:${PH}px;border:0;border-radius:12px;background:#fff}</style>
${svg}
<div class=frame><iframe src="../../skills/launchcrew/templates/panel.html" scrolling=no></iframe></div>
`);
}

