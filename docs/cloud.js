// Original parametric point sculpture, separate from the paper's WebGL viewer.
// Draw on demand. Project into depth buckets so a drag never sorts JS objects.
(() => {
  const canvas = document.getElementById('cloud');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {sin, cos, PI, hypot, pow} = Math;
  const count = 78000;
  const bucket = new Int32Array(512);
  const next = new Int32Array(count);
  const x = new Float32Array(count), y = new Float32Array(count), light = new Float32Array(count);
  let seed = 4251;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  // Parametric trefoil, rippled torus and five-lobed flower, sampled with
  // the same surface coordinates so every point has a continuous trajectory.
  function surface(index, u, v) {
    if (index === 0) {
      const px = sin(u)+2*sin(2*u), py = cos(u)-2*cos(2*u);
      const dx = cos(u)+4*cos(2*u), dy = -sin(u)+4*sin(2*u), dz = -3.6*cos(3*u);
      const l = hypot(dx,dy), n = hypot(dx,dy,dz);
      const r = .64 + .05*sin(5*v+7*u) + .018*cos(12*v-5*u);
      const a = r*cos(v), b = r*sin(v);
      return [px + a*dy/l + b*dx*dz/l/n, py - a*dx/l + b*dy*dz/l/n + .25, -1.2*sin(3*u) - b*l/n];
    }
    if (index === 1) {
      const r = 2.28 + (1.03+.21*cos(6*v+12*u))*cos(v);
      return [r*cos(u), r*sin(u)*.65-1.1*sin(v)+.52*cos(3*u), 1.4*sin(v)+1.75*sin(u)];
    }
    const r = (1.95 + .93*cos(5*u) + .47*cos(v)) * (1+.09*sin(v+4*u));
    return [r*cos(u), r*sin(u), .62*sin(v)+1.09*sin(5*u+v)+.5*cos(2*u)];
  }

  const coords = new Float32Array(count*4);
  for (let i=0; i<count; i++) {
    const u = random()*2*PI;
    const v = (Math.floor(random()*89) + random()*.15)*2*PI/89 + 2.0*u;
    const dust = random()<.16 ? pow(random(),3)*1.45 : pow(random(),4)*.045;
    coords.set([u,v,dust,random()],i*4);
  }
  function model(index) {
    const data = new Float32Array(count*6);
    for (let i=0; i<count; i++) {
      const u=coords[4*i],v=coords[4*i+1],dust=coords[4*i+2];
      const [a,b,c] = surface(index,u,v);
      const [d,e,f] = surface(index,u+.001,v);
      const [g,h,k] = surface(index,u,v+.001);
      let nx=(e-b)*(k-c)-(f-c)*(h-b);
      let ny=(f-c)*(g-a)-(d-a)*(k-c);
      let nz=(d-a)*(h-b)-(e-b)*(g-a);
      const len=hypot(nx,ny,nz) || 1;
      nx/=len; ny/=len; nz/=len;
      data.set([a+dust*sin(v*37)*1.5,b+dust*cos(u*57),c+dust*cos(v*11),nx,ny,nz],6*i);
    }
    return data;
  }

  const palette = ['07134c','132493','173bda','245cfc','5495ff','76d5ff','bfedff','f9fcff'];
  const colors = Array.from({length:128},(_,i)=>{
    const t=i/128*(palette.length-1), j=Math.floor(t);
    const rgb=[0,2,4].map(p=>{
      const a=parseInt(palette[j].slice(p,p+2),16), b=parseInt(palette[j+1].slice(p,p+2),16);
      return Math.round(a+(b-a)*(t-j));
    });
    return rgb;
  });
  let yaw=.04, pitch=-.10, index=0, points=model(0), target=null, start;
  let drag=null, frame=0, raster, kernels;

  // Precompute the opacity falloff at a few scales for software splatting.
  function kernel(radius) {
    const k = Math.ceil(radius*2);
    const taps = [];
    for (let row=-k; row<=k; row++) {
      for (let col=-k; col<=k; col++) {
        const d=(col*col+row*row)/(radius*radius);
        if (d<4) taps.push(4*(row*canvas.width+col),.92*Math.exp(-d));
      }
    }
    return new Float32Array(taps);
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const change = document.getElementById('change-shape');

  function draw(now) {
    frame=0;
    const w=canvas.width, h=canvas.height;
    const scale=Math.min(w/9.4,h/8.65);
    const t=target ? Math.min(1,Math.max(0,(now-start)/1250)) : 0;
    const mix=t*t*(3-2*t), spin=2*PI*mix;
    const cy=cos(yaw+spin), sy=sin(yaw+spin), cx=cos(pitch), sx=sin(pitch);
    const step=drag || target ? 3 : 1;
    bucket.fill(-1);
    for(let i=0;i<count;i+=step) {
      const p=i*6;
      let a=points[p],b=points[p+1],c=points[p+2];
      if(target) {
        const burst=sin(t*PI)*(.55+coords[i*4+3]);
        a+=(target[p]-a)*mix + burst*cos(i);
        b+=(target[p+1]-b)*mix + burst*sin(i);
        c+=(target[p+2]-c)*mix + burst*sin(i*7);
      }
      const z1=c*cy-a*sy, z=b*sx+z1*cx;
      const s=scale*18/(18-z);
      x[i]=w*.50+(a*cy+c*sy)*s;
      y[i]=h*.50+(b*cx-z1*sx)*s;
      const nx=points[p+3], ny=points[p+4], nz=points[p+5];
      const normalZ=nz*cy-nx*sy;
      const lit=(nx*cy+nz*sy)*-.40-(ny*cx-normalZ*sx)*.78+(normalZ*cx+ny*sx)*.48;
      const value=lit*(normalZ*cx+ny*sx<0?-1:1);
      const grain=coords[i*4+3]-.5;
      light[i]=.31+value*.31+z*.066+grain*.25+.08*sin(4*coords[i*4]+3*coords[i*4+1]);
      const bin=Math.min(511,Math.max(0,256+z*46|0));
      next[i]=bucket[bin]; bucket[bin]=i;
    }
    const pixels=raster.data;
    pixels.fill(255);
    for(let id=0;id<512;id++) {
      for(let i=bucket[id]; i!==-1; i=next[i]) {
        const dust=coords[i*4+2];
        const px = x[i]|0, py=y[i]|0;
        if (px<10 || px>=w-10 || py<10 || py>=h-10) continue;
        const base=4*(py*w+px);
        const shade=colors[Math.min(127, Math.max(0, Math.floor(light[i]*128)))];
        const taps=kernels[(step>1 ? 1 : 0)+(coords[i*4+3]*4|0)];
        const strength=dust>.1 ? .64 : 1;
        for(let j=0;j<taps.length;j+=2) {
          const o=base+taps[j], alpha=taps[j+1]*strength;
          pixels[o]+=(shade[0]-pixels[o])*alpha;
          pixels[o+1]+=(shade[1]-pixels[o+1])*alpha;
          pixels[o+2]+=(shade[2]-pixels[o+2])*alpha;
        }
      }
    }
    ctx.putImageData(raster,0,0);
    if(target) {
      if(t>=1) {points=target;target=null;change.disabled=false;}
      redraw();
    }
  }
  function redraw() { if(!frame) frame=requestAnimationFrame(draw); }
  function resize() {
    const rect=canvas.getBoundingClientRect();
    const ratio=Math.min(2,Math.max(1.5,devicePixelRatio));
    canvas.width=Math.round(rect.width*ratio);
    canvas.height=Math.round(rect.height*ratio);
    raster=ctx.createImageData(canvas.width,canvas.height);
    const size=canvas.height/1000;
    kernels=[1,1.75,2.25,2.8,3.25].map(r=>kernel(Math.max(.7,r*size)));
    redraw();
  }
  function reset() {
    pitch=-.10; yaw=.04;
    if (index || target) points=model(0);
    index=0;target=null;change.disabled=false;
    redraw();
  }
  change.addEventListener('click',()=>{
    index=(index+1)%3;
    const mesh=model(index);
    if(reduced.matches) points=mesh;
    else {target=mesh;start=performance.now();change.disabled=true;}
    redraw();
  });
  document.getElementById('reset-shape').addEventListener('click',reset);
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,yaw,pitch};
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag || !canvas.hasPointerCapture(e.pointerId)) return;
    yaw=drag.yaw+(e.clientX-drag.x)*.012;
    pitch=drag.pitch-(e.clientY-drag.y)*.012;
    redraw();
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;redraw();});
  canvas.addEventListener('keydown',e=>{
    if(e.key==='Home') reset();
    else if(e.key==='ArrowLeft') yaw-=.16;
    else if(e.key==='ArrowRight') yaw+=.16;
    else if(e.key==='ArrowUp') pitch+=.16;
    else if(e.key==='ArrowDown') pitch-=.16;
    else return;
    e.preventDefault();redraw();
  });
  new ResizeObserver(resize).observe(canvas);
  resize();
})();
