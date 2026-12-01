// Dot-matrix field generator shared by build.mjs and build-demo.mjs
export function dots({w,h,step=20,corners,umax,keep=[],pad=14,dense=1}) {
  const out=[]; const ox=step/2, oy=step/2;
  const cols=Math.ceil(w/step), rows=Math.ceil(h/step);
  for (let j=0;j<rows;j++) for (let i=0;i<cols;i++) {
    const x=ox+i*step, y=oy+j*step;
    if (keep.some(([a,b,c,d])=>x>a-pad&&x<c+pad&&y>b-pad&&y<d+pad)) continue;
    let best=null;
    for (const c of corners) {
      const u = c==='bl' ? x+(h-y) : (w-x)+y;
      if (best===null||u<best) best=u;
    }
    const f=1-best/umax; if (f<=0) continue;
    const m=Math.round(best/step); const ph=m%8; // diagonal stripe phase
    if (ph>=5) continue;                         // gap diagonals
    if (x<7||x>w-7||y<7||y>h-7) continue;
    const a=Math.min(1,Math.pow(f,.7)*dense+.1);
    const isRing=(ph===2||ph===4)&&((i+j)%2===0);
    if (isRing) out.push(`<circle cx="${x}" cy="${y}" r="${(3.2+f*1.6).toFixed(1)}" fill="none" stroke="#9dbaf5" stroke-width="1.2" opacity="${Math.min(1,a+.1).toFixed(2)}"/>`);
    else out.push(`<circle cx="${x}" cy="${y}" r="${(1.5+f*1.3).toFixed(1)}" fill="#2563eb" opacity="${(a*.9).toFixed(2)}"/>`);
  }
  return `<svg class="dots" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${out.join('')}</svg>`;
}
