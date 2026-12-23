// Self-contained illustration of Mobile-4DGS §IV-C (19–22).
// Procedural parameters, additive glow and a static base, no learned assets.
(() => {
  const $ = id => document.getElementById(id);
  const en = () => AGS_LANG === 'en';
  const panel = $('showcase'), canvas = $('fire');
  const ctx = canvas.getContext('2d');
  const params = new URLSearchParams(location.search);
  function readNumber(name, fallback, min, max) {
    const value = Number(params.get(name));
    return params.has(name) && Number.isFinite(value) && value>=min && value<=max ? value : fallback;
  }
  const tabs = [...document.querySelectorAll('#studio-head nav a')];
  const modes = [...panel.querySelectorAll('.modes button')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let mode=Math.floor(readNumber('scene',0,0,2)), time=readNumber('time',1300,0,6000);
  let yaw=readNumber('yaw',.35,-7,7), pitch=readNumber('pitch',.22,-.28,1.25);
  let playing=!reduced.matches && !params.has('time'), orbit=false, drag=null;
  let visible=false, request=0, last=0;
  const {sin,cos,exp,PI}=Math;
  const tau=2*PI;

  Object.assign(AGS_I18N.zh, {
    'fire.label':'动态高斯原理示意。拖动或使用方向键切换视角，空格控制播放。',
    'fire.time':'时间轴（毫秒）','cloud.reset':'重置视角'
  });
  Object.assign(AGS_I18N.en, {
    'fire.label':'Dynamic Gaussian illustration. Drag or press arrow keys to orbit. Space toggles playback.',
    'fire.time':'Timeline in milliseconds','cloud.reset':'Reset view'
  });

  const instructions = [
      ['暂停后拖动画面切换视角。移动时间轴，观察火焰的运动和底座的静止。',
       'Pause and drag to change viewpoint. Scrub the timeline to see the flame move while the base stays fixed.'],
      ['打开环绕，观察涡旋从底座升起。暂停后拖动视角，分辨前后交错的粒子。',
       'Orbit the rising vortex, then pause and drag to separate the overlapping streams.'],
      ['拖动时间轴，让烟花在空中定格。旋转视角，观察火星如何沿抛物线散开。',
       'Scrub to freeze a burst. Rotate the view to inspect the sparks’ parabolic trajectories.']
  ];
  function updateControls() {
    const hint=panel.querySelector('.experiment p');
    [hint.dataset.altZh,hint.dataset.altEn]=instructions[mode];
    hint.textContent=instructions[mode][en()?1:0];
    $('play-pause').ariaLabel=playing ? (en()?'Pause':'暂停') : (en()?'Play':'播放');
    $('play-pause').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="'+
      (playing ? 'M5 3h5v18H5zM14 3h5v18h-5z' : 'M6 2l16 10L6 22z')+'"/></svg>';
    $('orbit').setAttribute('aria-pressed',String(orbit));
    modes.forEach((button,i)=>button.setAttribute('aria-pressed',String(mode===i)));
    queue();
  }
  document.addEventListener('ags-language',updateControls);
  function switchTab() {
    const current=tabs.find(link=>link.hash===location.hash) || tabs[0];
    for (const link of tabs) {
      const active=link===current;
      if(active) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
      $(link.hash.slice(1)).hidden=!active;
    }
    if (!panel.hidden) queue();
  }
  tabs.forEach(link=>link.addEventListener('click',event=>{
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash!==link.hash) history.pushState(null,'',link.hash);
    switchTab();
  }));
  window.addEventListener('hashchange',switchTab);
  switchTab();

  // Bake small Gaussian footprints once, then blend projected points.
  const sprites=['#ff3804','#ff7e14','#ffcc55','#fff5d5','#3978ff','#44d8ff','#ac79ff'].map(color=>{
    const sprite=document.createElement('canvas');
    sprite.width=sprite.height=48;
    const c=sprite.getContext('2d');
    const g=c.createRadialGradient(24,24,0,24,24,24);
    for(let i=0;i<=16;i++) {
      const alpha=Math.round(255*exp(-6*i*i/256));
      g.addColorStop(i/16,color+alpha.toString(16).padStart(2,'0'));
    }
    c.fillStyle=g;c.fillRect(0,0,48,48);
    return sprite;
  });
  let seed=2610;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const dots=Array.from({length:6200},(_,i)=>{
    const angle=rand()*tau, r=Math.sqrt(rand()), t=rand();
    return {angle,r,t,noise:rand()-.5,phase:rand(),spark:i%7===0};
  });

  function draw() {
    const w=canvas.width,h=canvas.height;
    const unit=Math.min(w*.46,h*.51);
    const cy=cos(yaw),sy=sin(yaw),cx=cos(pitch),sx=sin(pitch);
    ctx.globalAlpha=1;
    ctx.globalCompositeOperation='source-over';
    ctx.fillStyle='#080e20';ctx.fillRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';
    function splat(x,y,z,size,color,opacity,stretch=1) {
      const side=x*cy-z*sy, depth=x*sy+z*cy;
      const factor=unit*4/(4-depth*cx-y*sx);
      const x2=w*.5+side*factor, y2=h*.53+(depth*sx-y*cx)*factor;
      const diameter=size*factor;
      ctx.globalAlpha=opacity;
      ctx.drawImage(sprites[color],x2-diameter/2,y2-diameter*stretch/2,diameter,diameter*stretch);
    }
    // The ground has no time dependence (static gate).
    for(let i=0;i<1380;i++) {
      const a=i*2.39996, r=.14+Math.sqrt(i/1380)*1.32;
      splat(r*cos(a),-.53,r*sin(a),.013,4,.44*(1-i/1600));
    }
    for(let i=0;i<400;i++) {
      const a=i*tau/400, r=i%3===0 ? .49 : .55;
      splat(r*cos(a),-.53,r*sin(a),.024,i%15?4:5,.61);
    }
    const now=time/6000;
    const blue=mode===1;
    splat(0,-.49,0,2.3,mode?4:0,.37,.32);
    splat(0,-.16,0,2.5,mode?6:0,.12);
    for(const p of dots) {
      // Wrap a six-second loop around the canonical timestamp of each splat.
      const dt=(now-p.t+1.5)%1-.5;
      const sigma=blue ? .024 : p.spark ? .062 : .043;
      if(mode!==2 && Math.abs(dt)>sigma*3.2) continue;
      let a=p.angle,r=p.r,x,y,z,vx,vy,vz,ax,ay,az,color,size,opacity;
      if(mode===2) {
        const group=Math.floor(p.t*5);
        // Sample a sphere of rays. Slower sparks trail the head of each ray.
        const age=(now-group/5+1)%1;
        if(age>.31) continue;
        const ray=Math.floor(p.angle/tau*84);
        const elevation=(ray+.5)/42-1;
        const speed=(2.85+.95*sin(ray*53.7))*(.48+.57*r);
        const horizontal=speed*Math.sqrt(1-elevation*elevation);
        const bearing=ray*2.39996+group+p.noise*.052;
        const dx=horizontal*cos(bearing),dz=horizontal*sin(bearing);
        const dy=elevation*speed+.86;
        const ox=.57*cos(group*2.5),oy=.13+.1*sin(group*4),oz=.27*sin(group*2.5);
        const tint=[2,6,5,1,4][group];
        const fade=exp(-.5*((age-.105)/.084)**2);
        const intensity=fade*(.24+.72*r);
        for(let k=0;k<3;k++) {
          const life=Math.max(0,age-.008*k);
          splat(ox+dx*life,oy+dy*life-5.5*life*life,oz+dz*life,
            k===0 ? .021+.017*p.phase : .016,p.spark?2:tint,intensity/(1+k));
        }
        continue;
      }
      if (blue) {
        // Local quadratic expansion of two helical streams at the sample time.
        const height=p.phase;
        const speed=2.3;
        const twist=1.25*tau;
        const omega=speed*twist-tau;
        const strand=p.angle<PI;
        a=height*twist-tau*p.t+(strand ? 0 : PI)+p.noise*.28;
        r=.23+.18*height+(r-.64)*(p.spark ? .41 : .093);
        x=r*cos(a);z=r*sin(a);y=height*1.08-.51;
        vx=-omega*z;vz=omega*x;vy=speed*1.08;
        ax=-omega*omega*x;az=-omega*omega*z;ay=0;
        size=p.spark ? .019 : .029+.036*p.r;
        color=p.spark ? 4 : strand ? 5 : 6;
        opacity=.54+.36*sin(height*PI);
      } else {
        const height=p.phase;
        const turn=tau*(p.t*5-height*.9);
        a=Math.round(a*5/tau)*tau/5 + p.noise*.85 + turn;
        r*=p.spark ? .85 : .36-.23*height;
        x=r*cos(a)+.13*height*sin(3*turn);
        z=r*sin(a)+.12*height*cos(2*turn);
        y=-.49+height*(p.spark?1.35:1.08);
        vx=-.9*sin(a)+.6*p.noise;vz=.9*cos(a);vy=2.8+height*1.4;
        ax=-8*cos(a);az=-8*sin(a);ay=3;
        size=p.spark ? .013+.014*p.phase : p.noise<-.12 ? .025 : .052+.108*(1-height);
        color=p.spark ? 2 : height<.31 ? 2 : height<.56 ? 1 : 0;
        opacity=p.spark ? .94 : p.noise<-.12 ? .95 : .32*(1-height*.8);
      }
      const alpha=opacity*exp(-.5*(dt/sigma)**2);
      splat(x+vx*dt+.5*ax*dt*dt, y+vy*dt+.5*ay*dt*dt, z+vz*dt+.5*az*dt*dt,
        size,color,alpha,blue ? 1 : 1.85);
    }
    $('scrub').value=Math.round(time);
    $('clock').textContent=(time/1000).toFixed(1)+' s';
  }

  function queue() {
    if (visible && !document.hidden && !panel.hidden && !request) request=requestAnimationFrame(tick);
  }
  function tick(now) {
    request=0;
    const delta=last?Math.min(66,now-last):0;
    last=now;
    if (playing) time=(time+delta)%6000;
    if (orbit) yaw=(yaw+delta*.00055)%tau;
    draw();
    if(playing||orbit) queue();
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0;queue();}).observe(canvas);
  new ResizeObserver(()=>{
    const ratio=Math.min(1.6,devicePixelRatio);
    canvas.width=Math.max(1,Math.round(canvas.clientWidth*ratio));
    canvas.height=Math.max(1,Math.round(canvas.clientHeight*ratio));
    queue();
  }).observe(canvas);
  document.addEventListener('visibilitychange',()=>{last=0;queue();});
  function pause() {playing=false;orbit=false;updateControls();}
  function toggle() {playing=!playing;last=0;if(!playing)orbit=false;updateControls();}
  function rotate(dx,dy) {
    yaw=(yaw+dx)%tau;
    pitch=Math.max(-.28,Math.min(1.25,pitch+dy));
    if(orbit) {orbit=false;updateControls();}
    else queue();
  }
  $('play-pause').onclick=toggle;
  $('orbit').onclick=()=>{orbit=!orbit;last=0;updateControls();};
  $('recenter').onclick=()=>{yaw=.35;pitch=.22;orbit=false;updateControls();};
  $('scrub').oninput=e=>{time=Number(e.target.value);pause();};
  modes.forEach((button,i)=>button.onclick=()=>{mode=i;updateControls();});
  canvas.onpointerdown=e=>{
    if(!e.isPrimary || e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);drag=e;
  };
  canvas.onpointermove=e=>{
    if(!drag || !canvas.hasPointerCapture(e.pointerId)) return;
    rotate((drag.clientX-e.clientX)*.012,(e.clientY-drag.clientY)*.009);drag=e;
  };
  canvas.onlostpointercapture=()=>{drag=null;};
  canvas.onkeydown=e=>{
    if(e.key===' ') toggle();
    else if(e.key==='ArrowLeft') rotate(-.14,0);
    else if(e.key==='ArrowRight') rotate(.14,0);
    else if(e.key==='ArrowUp') rotate(0,.1);
    else if(e.key==='ArrowDown') rotate(0,-.1);
    else return;
    e.preventDefault();
  };
  let shareTimer;
  $('copy-demo').onclick=async()=>{
    pause();
    const url=agsShareURL('studio.html', [], '#showcase');
    url.searchParams.set('scene',mode);
    url.searchParams.set('time',Math.round(time));
    url.searchParams.set('yaw',yaw.toFixed(3));
    url.searchParams.set('pitch',pitch.toFixed(3));
    if(!await agsCopy(url.href)) return window.prompt(en()?'Copy this view':'复制当前视角链接',url.href);
    const button=$('copy-demo');
    button.textContent=en()?'Copied':'已复制';
    clearTimeout(shareTimer);
    shareTimer=setTimeout(()=>{button.textContent=en()?button.dataset.altEn:button.dataset.altZh;},1800);
  };
  updateControls();
})();
