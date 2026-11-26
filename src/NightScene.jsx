import React, { useEffect, useRef } from 'react';

const width = 400;
const height = 270;

function paint(ctx, offset) {
  let seed = 21763;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h));
  }
  function gradient(y1, y2, stops) {
    const grad = ctx.createLinearGradient(0, y1, 0, y2);
    stops.forEach(([point, color]) => grad.addColorStop(point, color));
    return grad;
  }
  function poly(points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fill();
  }
  const sky = gradient(0, 192, [[0,'#111628'], [.27,'#373052'], [.5,'#985071'], [.72,'#ec7b85'], [.9,'#ffad86'], [1,'#d17691']]);
  rect(0, 0, width, height, sky);
  for (let i=0; i<110; i++) rect(random()*400, random()*105, 1, 1, 'rgba(255,224,225,.5)');
  const sx = 222 + offset * .3;
  const sun = gradient(53,153,[[0,'#ffe5ac'],[.5,'#ffb399'],[1,'#fc6696']]);
  for(let y=-48;y<=48;y++) {
    if(y>9 && (y+49)%8 < Math.floor((y-2)/9)) continue;
    const dx=Math.sqrt(48*48-y*y);
    rect(sx-dx,100+y,dx*2,1,sun);
  }
  for(let i=0;i<43;i++) {
    const x=random()*420-25, y=30+random()*113;
    rect(x,y,4+random()*30,1+random()*1.5,'rgba(141,83,116,.33)');
  }
  for(let layer=0;layer<2;layer++){
    let x=-12;
    while(x<415){
      const w=6+random()*(layer?18:11);
      const top=layer?112+random()*48:126+random()*31;
      const bx=x+offset*(layer?.65:.35);
      rect(bx,top,w,180-top,layer?'#40394e':'#895975');
      if(random()>.55) rect(bx+2,top-3,w-5,4,layer?'#40394e':'#895975');
      for(let row=top+4;row<174;row+=4) for(let col=bx+2;col<bx+w-2;col+=4)
        if(random()>.66) rect(col,row,1.5,1,layer?'#de9a94':'#c58396');
      x+=w+random()*3-1;
    }
  }
  function tower(x, top, w, hue) {
    x+=offset;
    rect(x,top,w,181-top,'#262937');
    rect(x+w*.76,top+3,w*.25,180-top,'#171f31');
    rect(x+2,top-3,w*.7,4,'#312b42');
    rect(x+6,top-6,w*.45,4,'#372e46');
    rect(x+7,top-10,1,5,'#493449');
    rect(x,top,w*.75,1,hue);
    for(let y=top+5;y<179;y+=5) {
      rect(x+1,y+2,w*.72,1,'#343041');
      for(let col=2;col<w-2;col+=4){
        const n=random();
        if(n>.37) rect(x+col,y,2,2,n>.85?hue:n>.67?'#c58b91':'#516070');
      }
    }
    rect(x+w*.75,top+4,1,177-top,hue);
  }
  [[-2,99,26,'#ff8f96'],[30,114,23,'#de92a7'],[61,91,19,'#90c9c6'],[89,130,19,'#df938d'],[132,120,21,'#b1c4bb'],[269,105,22,'#ed98a6'],[298,81,27,'#9dd0c4'],[332,111,27,'#ee9f9c'],[372,97,30,'#e88d9d']].forEach(args=>tower(...args));
  rect(0,178,400,92,gradient(178,270,[[0,'#8b6a82'],[.18,'#494759'],[.6,'#293544'],[1,'#141e2a']]));
  for(let i=0;i<1350;i++) {
    const x=random()*400,y=random()*92+178;
    const warm=Math.abs(x-sx)<18+(y-178)*.42;
    rect(x,y,random()*(1+(y-178)*.09)+1,1,warm?'rgba(255,164,143,.48)':random()>.5?'rgba(140,211,198,.25)':'rgba(211,136,169,.25)');
  }
  function palm(base, ground, size, lean) {
    const bx=base+offset*2.2, tx=bx+lean, ty=ground-size;
    const ink='#141b26';
    poly([[bx-3,ground],[bx+lean*.26-2,ground-size*.48],[tx-1,ty],[tx+1.3,ty],[bx+lean*.26+2,ground-size*.48],[bx+3,ground]],ink);
    for(const [run,lift,fall] of [[-.58,-.24,.32],[-.49,-.38,.28],[-.29,-.47,.26],[.12,-.4,.21],[.42,-.4,.28],[.59,-.24,.29],[.45,-.03,.29],[-.37,-.01,.3]]){
      const points=[];
      for(let i=0;i<=16;i++){
        const t=i/16;
        const x=tx+run*t*size,y=ty+size*(lift*t+fall*t*t);
        points.push([x,y]);
        if(i>0 && i<16){
          const drop=(.035+.12*Math.sin(t*Math.PI))*size;
          poly([[x-run*size/15,y],[x,y-.8],[x+run*size*.13,y+drop]],ink);
        }
      }
      poly([...points,[tx,ty+1.5]],ink);
    }
  }
  poly([[0,184],[62,190],[107,198],[139,207],[80,205],[0,206]],'#232536');
  [[12,193,99,13],[53,197,69,-7],[90,200,47,-6],[115,203,30,-2],[369,187,57,-5],[389,189,75,8]].forEach(args=>palm(...args));
  poly([[0,224],[50,227],[145,240],[249,255],[400,264],[400,270],[0,270]],'#131b25');
  palm(366,265,166,-17);
  palm(-12,235,144,21);
}

export default function NightScene() {
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current;
    const ctx=canvas.getContext('2d');
    if(!ctx) return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    function draw(value) {
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>paint(ctx,value));
    }
    function move(event) {
      if(reduced.matches || event.pointerType==='touch') return;
      const box=canvas.getBoundingClientRect();
      draw(((event.clientX-box.left)/box.width-.5)*3);
    }
    function reset(){draw(0);}
    paint(ctx,0);
    canvas.addEventListener('pointermove',move);
    canvas.addEventListener('pointerleave',reset);
    return ()=>{
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove',move);
      canvas.removeEventListener('pointerleave',reset);
    };
  },[]);
  return <canvas className="night-scene" ref={ref} width={width} height={height} role="img" aria-label="Pixel art of a palm-lined coastal skyline reflected in the water at sunset" style={{display:'block',width:'100%',height:'100%',objectFit:'cover',imageRendering:'pixelated'}}/>;
}
