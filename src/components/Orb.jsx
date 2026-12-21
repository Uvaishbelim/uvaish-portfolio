import { useEffect, useRef } from 'react';

// A true 3D torus-knot point cloud, projected onto a lightweight canvas.
export default function Orb() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = matchMedia('(pointer: coarse)').matches;
    let w, h, raf, visible = true, px = 0, py = 0, x = 0, y = 0, time = 0, last = 0;
    const points = Array.from({ length: coarse ? 320 : 680 }, (_, i) => {
      const t = i / (coarse ? 320 : 680) * Math.PI * 2, a = i * 2.39996;
      const r = 1.15 + .44 * Math.cos(3*t) + .18*Math.cos(a);
      return [r*Math.cos(2*t), r*Math.sin(2*t), .48*Math.sin(3*t)+.18*Math.sin(a)];
    });
    function resize() { const rect = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, coarse ? 1 : 1.5); w=rect.width; h=rect.height; canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); if(motion.matches || !visible) draw(); }
    function draw() {
      if(!w || !h) return;
      ctx.clearRect(0,0,w,h);
      const scale = Math.min(w,h)*.25, a=time*.25+x, b=.5+y+Math.sin(time*.18)*.23;
      const c=Math.cos(a), s=Math.sin(a), cb=Math.cos(b), sb=Math.sin(b);
      const dots=points.map(([u,v,z])=>{const X=u*c+z*s, Z=-u*s+z*c, Y=v*cb-Z*sb, depth=v*sb+Z*cb; const p=4/(4-depth);return [w/2+X*scale*p,h/2+Y*scale*p,depth,p];}).sort((a,b)=>a[2]-b[2]);
      const light = document.documentElement.dataset.theme === 'light';
      for(const [X,Y,Z,p] of dots){ctx.beginPath();ctx.fillStyle=`hsla(${Z>0?174:235}, ${light?70:90}%, ${light?38:68}%, ${.25+Math.min(.7,(Z+2)/5)})`;ctx.arc(X,Y,Math.max(.65,p*1.35),0,Math.PI*2);ctx.fill();}
    }
    function frame(now){ if(!visible || document.hidden || motion.matches) {raf=0;return;} time+=Math.min((now-(last||now))/1000,.05);last=now;x+=(px-x)*.035;y+=(py-y)*.035;draw();raf=requestAnimationFrame(frame); }
    function sync(){cancelAnimationFrame(raf);raf=0;last=0;draw();if(visible&&!document.hidden&&!motion.matches)raf=requestAnimationFrame(frame);}
    function pointer(e){const rect=canvas.getBoundingClientRect();px=((e.clientX-rect.left)/rect.width-.5)*1.2;py=((e.clientY-rect.top)/rect.height-.5)*.8;}
    const parent=canvas.parentElement;
    const reset=()=>{px=0;py=0;};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});observer.observe(canvas);
    const ro=new ResizeObserver(resize);ro.observe(canvas);resize();sync();
    parent.addEventListener('pointermove',pointer);parent.addEventListener('pointerleave',reset);document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
    const theme=new MutationObserver(draw);theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    return ()=>{cancelAnimationFrame(raf);observer.disconnect();ro.disconnect();theme.disconnect();parent.removeEventListener('pointermove',pointer);parent.removeEventListener('pointerleave',reset);document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync);};
  },[]);
  return <canvas ref={ref} className="orb-canvas" aria-hidden="true" />;
}
