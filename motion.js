// 庭の動き。すべて HTML/CSS/JS で描き、演出ごとに個別に止められる。
//   FX の true/false を変えるか、URL に ?fx=-koi,-mist のように付けると止まる（確認用）。
//   季節は日本時間の月で自動（春3-5 夏6-8 秋9-11 冬12-2）。?season=summer で確認できる。
// 動きを減らす設定では何も動かさない（季節の絵だけ替える）。画面外・タブ非表示では止める。
// 位置はすべて絵の幅・高さに対する割合。背景の絵からは鯉を消してあり、鯉はここで描く。
(()=>{
const FX={koi:true,ripple:true,glint:true,mist:true,lantern:true,shadow:true,season:true,explore:true};
const q=new URLSearchParams(location.search);
(q.get('fx')||'').split(',').forEach(k=>{k=k.trim();if(k[0]==='-')FX[k.slice(1)]=false});
const st=document.getElementById('stage');if(!st)return;
const SEASON=window.NIWA_SEASON||'spring';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// 札にふれると、その場所が明るく見える（庭を歩いて探す感じ）
if(FX.explore&&matchMedia('(hover:hover)').matches){
 st.querySelector('img').insertAdjacentHTML('afterend','<div class="fx veil"></div>');
 const veil=st.querySelector('.veil');
 st.querySelectorAll('.tag,.ttl').forEach(a=>{
  const on=()=>{veil.style.setProperty('--vx',a.style.left);veil.style.setProperty('--vy',a.style.top);st.classList.add('look')};
  const off=()=>st.classList.remove('look');
  a.addEventListener('pointerenter',on);a.addEventListener('focus',on);a.addEventListener('pointerleave',off);a.addEventListener('blur',off)});
}
if(still)return;
const img=st.querySelector('img');
img.insertAdjacentHTML('afterend','<canvas class="fx" aria-hidden="true"></canvas><div class="fx dim d1"></div><div class="fx dim d2"></div><div class="fx glow g1"></div><div class="fx glow g2"></div><canvas class="fx top" aria-hidden="true"></canvas>');
const [cv,cv2]=st.querySelectorAll('canvas.fx'),cx=cv.getContext('2d'),cx2=cv2.getContext('2d');
let W=0,H=0,D=1;
const fit=()=>{W=st.clientWidth;H=st.clientHeight;D=Math.min(devicePixelRatio||1,W<720?1.5:2);for(const [c,x] of [[cv,cx],[cv2,cx2]]){c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}};
fit();new ResizeObserver(fit).observe(st);
const small=()=>W<720;
const R=(a,b)=>a+Math.random()*(b-a);
const parts=[];// {draw(dt,T), layer}

// ---- 池：鯉・波紋・きらめき -------------------------------------------
const P={x:.545,y:.652,rx:.19,ry:.058};
const sx=u=>(P.x+u*P.rx)*W,sy=v=>(P.y+v*P.ry)*H;
const inPond=()=>{const r=Math.sqrt(Math.random())*.9,t=R(0,6.3);return[Math.cos(t)*r,Math.sin(t)*r]};
const rip=[];
const PAL=[['#f4efe6','#e0602a'],['#f6f1e8','#c8322a'],['#f0a040','#f7e6c8'],['#f4efe6','#2b2a28'],['#f2ede4','#d84a2a']];
const koi=Array.from({length:5},(_,i)=>{const [u,v]=inPond();return{u,v,h:R(0,6.3),sp:R(.07,.12),turn:0,ph:R(0,6.3),len:R(.034,.05),c:PAL[i],seed:R(0,9)}});
const drawKoi=(k,t)=>{
 const L=k.len*W,x=sx(k.u),y=sy(k.v);
 const ang=Math.atan2(Math.sin(k.h)*P.ry*H,Math.cos(k.h)*P.rx*W);
 const sc=.8+.25*(k.v+1)/2,wag=Math.sin(t*6+k.ph)*.35;
 cx.save();cx.translate(x,y);cx.scale(1,.62);cx.rotate(ang);cx.scale(sc,sc);
 cx.globalAlpha=.8;
 cx.save();cx.translate(L*.05,L*.12);cx.fillStyle='rgba(30,35,40,.18)';cx.beginPath();cx.ellipse(0,0,L*.5,L*.15,0,0,6.29);cx.fill();cx.restore();
 cx.save();cx.translate(-L*.42,0);cx.rotate(wag);cx.fillStyle=k.c[0];cx.globalAlpha=.55;
 cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(-L*.2,-L*.2,-L*.34,-L*.16);cx.quadraticCurveTo(-L*.22,0,-L*.34,L*.16);cx.quadraticCurveTo(-L*.2,L*.2,0,0);cx.fill();cx.restore();
 cx.globalAlpha=.5;cx.fillStyle=k.c[0];
 for(const s of[-1,1]){cx.beginPath();cx.ellipse(L*.18,s*L*.13,L*.09,L*.04,s*(.7+wag*.4),0,6.29);cx.fill()}
 cx.globalAlpha=.72;const bend=wag*.12*L;
 const body=new Path2D();body.moveTo(L*.5,0);body.bezierCurveTo(L*.48,-L*.15,L*.1,-L*.16,-L*.15,-L*.1+bend*.4);body.quadraticCurveTo(-L*.38,-L*.04+bend,-L*.44,bend);body.quadraticCurveTo(-L*.38,L*.04+bend,-L*.15,L*.1+bend*.4);body.bezierCurveTo(L*.1,L*.16,L*.48,L*.15,L*.5,0);
 cx.fillStyle=k.c[0];cx.fill(body);
 cx.save();cx.clip(body);cx.fillStyle=k.c[1];cx.globalAlpha=.9;
 const r=n=>Math.sin(k.seed*(n+1)*3.7);
 cx.beginPath();cx.ellipse(L*(.25+r(1)*.08),L*r(2)*.05,L*.13,L*.09,r(3),0,6.29);cx.fill();
 cx.beginPath();cx.ellipse(L*(-.05+r(4)*.08),L*r(5)*.06,L*.12,L*.08,r(6),0,6.29);cx.fill();
 cx.restore();
 cx.globalAlpha=.18;cx.strokeStyle='#3a3833';cx.lineWidth=Math.max(.6,L*.025);cx.stroke(body);
 cx.restore();cx.globalAlpha=1;
};
const moveKoi=(k,dt)=>{
 k.turn+=R(-1,1)*dt*1.2;k.turn*=.98;k.h+=k.turn*dt;
 const d=Math.hypot(k.u,k.v);
 if(d>.72){const toC=Math.atan2(-k.v,-k.u);const df=((toC-k.h+Math.PI*3)%(Math.PI*2))-Math.PI;k.h+=df*dt*(d-.72)*6}
 k.u+=Math.cos(k.h)*k.sp*dt;k.v+=Math.sin(k.h)*k.sp*dt*1.4;
 if(FX.ripple&&Math.random()<dt*.04)rip.push({u:k.u+Math.cos(k.h)*.08,v:k.v+Math.sin(k.h)*.08,t:0,T:R(3,4.5)});
};
const glint=()=>{const [u,v]=inPond();return{u:u*1.05,v,l:R(.006,.022),t:0,T:R(1.6,3.6),vx:R(-.02,.02)}};
const NG=()=>small()?10:22;
const gs=[];
parts.push((dt,T)=>{
 cx.save();cx.beginPath();cx.ellipse(P.x*W,P.y*H,P.rx*W*1.08,P.ry*H*1.25,0,0,6.29);cx.clip();
 if(FX.koi){cx.filter='blur(.6px)';for(const k of koi){moveKoi(k,dt);drawKoi(k,T)}cx.filter='none'}
 if(FX.ripple){
  if(Math.random()<dt*.25){const [u,v]=inPond();rip.push({u,v,t:0,T:R(3,4.5)})}
  for(let i=rip.length-1;i>=0;i--){const r=rip[i];r.t+=dt;if(r.t>r.T){rip.splice(i,1);continue}
   const q=r.t/r.T;cx.strokeStyle=`rgba(255,253,245,${(1-q)*.55})`;cx.lineWidth=Math.max(1,W*.0012);
   for(const m of[1,.6]){cx.beginPath();cx.ellipse(sx(r.u),sy(r.v),q*m*.035*W,q*m*.035*W*.3,0,0,6.29);cx.stroke()}}}
 if(FX.glint){
  cx.lineCap='round';while(gs.length<NG()){const g=glint();g.t=R(0,g.T);gs.push(g)}
  for(const g of gs){g.t+=dt;g.u+=g.vx*dt;if(g.t>g.T)Object.assign(g,glint());
   const a=Math.sin(Math.PI*g.t/g.T)*.65;cx.strokeStyle=`rgba(255,253,245,${a})`;cx.lineWidth=Math.max(1,W*.0011);
   const x=sx(g.u),y=sy(g.v)+Math.sin(T*1.5+g.u*9)*H*.002;cx.beginPath();cx.moveTo(x-g.l*W/2,y);cx.lineTo(x+g.l*W/2,y);cx.stroke()}}
 cx.restore();
});

// ---- 障子越しの人影 ------------------------------------------------------
// 左の障子(x .898-.937)と右の障子(x .96-1)の紙の部分だけに映る。しばらく間をおいて、ゆっくり横切る。
if(FX.shadow){
 const pane=[[.899,.302,.037,.182],[.961,.272,.039,.21]];
 const sh={t:-R(2,4),T:16,dir:1};
 parts.push(dt=>{
  sh.t+=dt;if(sh.t>sh.T){sh.t=-R(14,26);sh.dir=Math.random()<.5?1:-1}
  if(sh.t<0)return;
  const q=sh.t/sh.T,a=Math.sin(Math.PI*q)**.6*.55;
  const x=(sh.dir>0?.885+q*.13:1.015-q*.13)*W,top=.318*H,h=.165*H,bob=Math.sin(sh.t*3.2)*h*.008;
  cx.save();cx.beginPath();for(const p of pane)cx.rect(p[0]*W,p[1]*H,p[2]*W,p[3]*H);cx.clip();
  cx.filter=`blur(${Math.max(1.2,W*.0018)}px)`;cx.fillStyle=`rgba(52,42,34,${a})`;
  cx.beginPath();cx.ellipse(x,top+h*.08+bob,h*.07,h*.085,0,0,6.29);cx.fill();// 頭
  cx.beginPath();cx.moveTo(x-h*.08,top+h*.17+bob);cx.quadraticCurveTo(x-h*.2,top+h*.22+bob,x-h*.17,top+h*.55);cx.lineTo(x-h*.15,top+h*1.05);cx.lineTo(x+h*.15,top+h*1.05);cx.lineTo(x+h*.17,top+h*.55);cx.quadraticCurveTo(x+h*.2,top+h*.22+bob,x+h*.08,top+h*.17+bob);cx.closePath();cx.fill();// 着物の体
  cx.filter='none';cx.restore();
 });
}

// ---- 山あいの霞 ----------------------------------------------------------
if(FX.mist){
 const puff=(()=>{const c=document.createElement('canvas');c.width=320;c.height=110;const g=c.getContext('2d');
  for(let i=0;i<70;i++){const x=R(30,290),y=55+R(-1,1)*R(10,30)*(1-Math.abs(x-160)/170),r=R(14,38);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,253,248,.22)');gr.addColorStop(1,'rgba(255,253,248,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.29);g.fill()}
  return c})();
 const NM=()=>small()?4:7,k=SEASON==='winter'?1.15:1;
 const mist=()=>({x:R(-.3,1),y:R(.27,.46),w:R(.22,.38),v:R(.007,.014)*(Math.random()<.5?1:-1),a:R(.6,.95),ph:R(0,6.3)});
 const ms=[];
 parts.push(dt=>{while(ms.length<NM())ms.push(mist());
  for(const m of ms){m.x+=m.v*dt;m.ph+=dt*.3;if(m.x>1.1||m.x<-.45){Object.assign(m,mist());m.x=m.v>0?-.4:1.05}
   cx.globalAlpha=Math.min(1,m.a*k*(.75+.25*Math.sin(m.ph)));cx.drawImage(puff,m.x*W,(m.y-m.w*.17)*H,m.w*W,m.w*W*.34)}
  cx.globalAlpha=1});
}

// ---- 灯籠の火 ------------------------------------------------------------
if(FX.lantern){
 const L=[...st.querySelectorAll('.dim,.glow')];// d1 d2 g1 g2
 const flick=(t,o)=>{const n=Math.sin(t*7.3+o)*.5+Math.sin(t*13.1+o*2)*.3+Math.sin(t*2.1+o*3)*.4;return Math.max(0,Math.min(1,.5+n*.36))};
 parts.push((dt,T)=>{const f=[flick(T,0),flick(T*1.1,4)];
  for(let i=0;i<2;i++){L[i].style.opacity=(1-f[i])*.8;L[i+2].style.opacity=.15+f[i]*.85;L[i+2].style.transform=`translate(-50%,-50%) scale(${.9+f[i]*.25})`}});
}else st.querySelectorAll('.dim,.glow').forEach(e=>e.remove());

// ---- 季節：春の桜吹雪・夏の蛍・秋の落ち葉・冬の雪 -------------------------
if(FX.season){
 const trees=[[.70,1.0,.0,.16],[.67,.88,.33,.50]];
 const fromTree=born=>{const t=trees[Math.random()<.55?0:1];return{x:R(t[0],t[1]),y:born?R(t[2],.8):R(t[2],t[3])}};
 const fall=(o,dt)=>{if(o.y<o.land){o.ph+=dt*o.sw;o.y+=o.vy*dt;o.x+=(o.vx+Math.sin(o.ph)*o.amp)*dt;o.rot+=o.vr*dt;o.a=Math.min(1,o.a+dt*.8)}
  else{o.fade+=dt;o.a=Math.max(0,1-o.fade/2.5);o.x+=o.vx*.15*dt}return(o.a<=0&&o.fade>0)||o.x<-.05||o.x>1.05};
 const g=cx2;let list=[],make,draw,N;
 if(SEASON==='spring'){
  // 桜吹雪：ときどき風が吹いて量が増える
  N=()=>(small()?8:18)*(1+gust*1.6);
  make=born=>({...fromTree(born),s:R(.0042,.0075),vy:R(.028,.05),vx:R(-.03,-.008),amp:.012,ph:R(0,6.3),sw:R(.6,1.4),rot:R(0,6.3),vr:R(-1.5,1.5),land:R(.62,.97),a:born?R(.3,1):0,fade:0});
  draw=p=>{const s=p.s*W;g.save();g.translate(p.x*W,p.y*H);g.rotate(p.rot);g.scale(1,.55+.45*Math.abs(Math.sin(p.ph)));
   g.fillStyle=`rgba(246,183,198,${p.a*.92})`;g.beginPath();g.ellipse(0,0,s,s*.62,0,0,6.29);g.fill();
   g.fillStyle=`rgba(255,228,234,${p.a*.7})`;g.beginPath();g.ellipse(-s*.25,-s*.12,s*.45,s*.25,0,0,6.29);g.fill();g.restore()};
 }else if(SEASON==='autumn'){
  const COL=['#b8352a','#c9572b','#d98a2e','#9e2f2a'];
  const leaf=new Path2D();for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5,b=a+Math.PI/5;leaf.lineTo(Math.cos(a),Math.sin(a));leaf.lineTo(Math.cos(b)*.42,Math.sin(b)*.42)}leaf.closePath();
  N=()=>small()?7:15;
  make=born=>({...fromTree(born),s:R(.006,.01),vy:R(.035,.06),vx:R(-.025,-.004),amp:.02,ph:R(0,6.3),sw:R(.8,1.6),rot:R(0,6.3),vr:R(-2.5,2.5),land:R(.62,.97),a:born?R(.3,1):0,fade:0,c:COL[Math.floor(R(0,COL.length))]});
  draw=p=>{const s=p.s*W;g.save();g.translate(p.x*W,p.y*H);g.rotate(p.rot);g.scale(s,s*(.5+.5*Math.abs(Math.sin(p.ph))));
   g.globalAlpha=p.a*.9;g.fillStyle=p.c;g.fill(leaf);g.restore();g.globalAlpha=1};
 }else if(SEASON==='winter'){
  // 雪：奥の小さな粒はゆっくり、手前の大きな粒は速く
  N=()=>small()?50:110;
  make=born=>{const z=R(0,1);return{x:R(-.05,1.05),y:born?R(0,1):R(-.05,0),z,s:.0017+z*.0042,vy:.025+z*.05,vx:R(-.008,.004),amp:.006,ph:R(0,6.3),sw:R(.5,1.2),rot:0,vr:0,land:born?R(.5,1.05):R(.55,1.05),a:born?R(.4,1):0,fade:0}};
  draw=p=>{const s=Math.max(.8,p.s*W);g.globalAlpha=p.a*(.55+p.z*.4);g.fillStyle='rgba(84,94,108,.45)';g.beginPath();g.arc(p.x*W+s*.3,p.y*H+s*.35,s*1.15,0,6.29);g.fill();
   g.fillStyle='#fff';g.beginPath();g.arc(p.x*W,p.y*H,s,0,6.29);g.fill();g.globalAlpha=1};
 }else if(SEASON==='summer'){
  // 蛍：池のまわりと草むらをふわふわ漂い、ゆっくり明滅する
  N=()=>small()?8:16;
  make=()=>({x:R(.08,.92),y:R(.5,.88),vx:R(-.01,.01),vy:R(-.006,.006),ph:R(0,6.3),per:R(2.2,4.5),s:R(.0032,.005)});
  draw=(f,dt,T)=>{f.vx+=R(-1,1)*dt*.01;f.vy+=R(-1,1)*dt*.008;f.vx*=.99;f.vy*=.99;f.x+=f.vx*dt;f.y+=f.vy*dt;
   if(f.y<.48||f.y>.92)f.vy*=-1;if(f.x<.05||f.x>.95)f.vx*=-1;
   const b=Math.max(0,Math.sin(T*Math.PI*2/f.per+f.ph))**2;if(b<.02)return;
   const x=f.x*W,y=f.y*H,r=f.s*W*4;const gr=g.createRadialGradient(x,y,0,x,y,r);
   gr.addColorStop(0,`rgba(240,255,120,${b})`);gr.addColorStop(.3,`rgba(190,225,40,${b*.6})`);gr.addColorStop(1,'rgba(160,200,30,0)');
   g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.29);g.fill();g.fillStyle=`rgba(255,255,210,${b})`;g.beginPath();g.arc(x,y,Math.max(1,f.s*W*.6),0,6.29);g.fill()};
 }
 let gust=0,gt=R(6,12);
 if(make){parts.push((dt,T)=>{
  gt-=dt;if(gt<0){gust=gust?0:1;gt=gust?R(3,5):R(8,16)}
  if(!list.length)list=Array.from({length:Math.round(N())},()=>make(true));
  while(list.length<N())list.push(make(false));
  for(let i=list.length-1;i>=0;i--){const p=list[i];
   if(SEASON==='summer'){draw(p,dt,T);continue}
   if(fall(p,dt)){list.splice(i,1);continue}draw(p)}
  if(SEASON==='summer'&&list.length>N())list.length=N();});
 }
}

// ---- まわす ----------------------------------------------------------------
let last=0,run=true,vis=true,T=0;
const frame=now=>{
 if(!run)return;
 const dt=Math.min((now-last)/1000||0,.05);last=now;T+=dt;
 cx.clearRect(0,0,W,H);cx2.clearRect(0,0,W,H);
 for(const p of parts)p(dt,T);
 requestAnimationFrame(frame)};
const set=()=>{const on=vis&&!document.hidden;if(on&&!run){run=true;last=performance.now();requestAnimationFrame(frame)}else if(!on)run=false};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;set()}).observe(st);
document.addEventListener('visibilitychange',set);
requestAnimationFrame(t=>{last=t;frame(t)});
})();
