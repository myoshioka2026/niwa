// 庭の動き。すべて HTML/CSS/JS で描き、演出ごとに個別に止められる。
//   FX の true/false を変えるか、URL に ?fx=-koi,-mist のように付けると止まる（確認用）。
//   季節は日本時間の月で自動（春3-5 夏6-8 秋9-11 冬12-2）。?season=summer で確認できる。
// 動きを減らす設定では何も動かさない（季節の絵だけ替える）。画面外・タブ非表示では止める。
// 位置はすべて絵の幅・高さに対する割合。背景の絵からは鯉を消してあり、鯉はここで描く。
(()=>{
const FX={koi:true,ripple:true,glint:true,mist:true,season:true,explore:true};
const q=new URLSearchParams(location.search);
(q.get('fx')||'').split(',').forEach(k=>{k=k.trim();if(k[0]==='-')FX[k.slice(1)]=false});
const st=document.getElementById('stage');if(!st)return;
const SEASON=window.NIWA_SEASON||'spring';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// 札にふれると、その場所が明るく見える（庭を歩いて探す感じ）
if(FX.explore&&matchMedia('(hover:hover)').matches){
 st.querySelector('img').insertAdjacentHTML('afterend','<div class="fx veil"></div>');
 const veil=st.querySelector('.veil');
 st.querySelectorAll('.tag,.ttl > a').forEach(a=>{
  const on=()=>{veil.style.setProperty('--vx',a.style.left);veil.style.setProperty('--vy',a.style.top);st.classList.add('look')};
  const off=()=>st.classList.remove('look');
  a.addEventListener('pointerenter',on);a.addEventListener('focus',on);a.addEventListener('pointerleave',off);a.addEventListener('blur',off)});
}
if(still)return;
const img=st.querySelector('img');
img.insertAdjacentHTML('afterend','<canvas class="fx" aria-hidden="true"></canvas><canvas class="fx top" aria-hidden="true"></canvas>');
const [cv,cv2]=st.querySelectorAll('canvas.fx'),cx=cv.getContext('2d'),cx2=cv2.getContext('2d');
let W=0,H=0,D=1;
const fit=()=>{W=st.clientWidth;H=st.clientHeight;D=Math.min(devicePixelRatio||1,W<720?1.5:2);for(const [c,x] of [[cv,cx],[cv2,cx2]]){c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}};
fit();new ResizeObserver(fit).observe(st);
const small=()=>W<720;
const R=(a,b)=>a+Math.random()*(b-a);
const parts=[];// {draw(dt,T), layer}

// ---- 池：鯉・波紋・きらめき -------------------------------------------
const P={x:.545,y:.652,rx:.10,ry:.035};
const sx=u=>(P.x+u*P.rx)*W,sy=v=>(P.y+v*P.ry)*H;
const inPond=()=>{const r=Math.sqrt(Math.random())*.9,t=R(0,6.3);return[Math.cos(t)*r,Math.sin(t)*r]};
const rip=[];
const PAL=[['#f4efe6','#e0602a'],['#f6f1e8','#c8322a'],['#f0a040','#f7e6c8'],['#f4efe6','#2b2a28'],['#f2ede4','#d84a2a']];
const koi=Array.from({length:5},(_,i)=>{const [u,v]=inPond();return{u,v,h:R(0,6.3),sp:R(.045,.075),turn:0,ph:R(0,6.3),len:R(.016,.023),c:PAL[i],seed:R(0,9)}});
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
 if(Math.hypot(k.u,k.v)>.78){const n=Math.hypot(k.u,k.v);k.u*=.78/n;k.v*=.78/n;k.h=Math.atan2(-k.v,-k.u)}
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

// ---- 山あいの霞 ----------------------------------------------------------
if(FX.mist){
 const puff=(()=>{const c=document.createElement('canvas');c.width=320;c.height=110;const g=c.getContext('2d');
  for(let i=0;i<70;i++){const x=R(30,290),y=55+R(-1,1)*R(10,30)*(1-Math.abs(x-160)/170),r=R(14,38);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,253,248,.22)');gr.addColorStop(1,'rgba(255,253,248,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.29);g.fill()}
  return c})();
 const NM=()=>small()?4:7,k=SEASON==='winter'?1.15:1;
 const mist=()=>({x:R(-.3,1),y:R(.27,.46),w:R(.22,.38),v:R(.018,.028)*(Math.random()<.5?1:-1),a:R(.6,.95),ph:R(0,6.3)});
 const ms=[];
 parts.push(dt=>{while(ms.length<NM())ms.push(mist());
  for(const m of ms){m.x+=m.v*dt;m.ph+=dt*.3;if(m.x>1.1||m.x<-.45){Object.assign(m,mist());m.x=m.v>0?-.4:1.05}
   cx.globalAlpha=Math.min(.8,m.a*k*(.75+.25*Math.sin(m.ph)));cx.drawImage(puff,m.x*W,(m.y-m.w*.17)*H,m.w*W,m.w*W*.34)}
  cx.globalAlpha=1});
}

// ---- 季節の演出（独立した透過SVG素材、夏は追加なし） ------------------
if(FX.season && SEASON!=='summer'){
 const g=cx2, winter=SEASON==='winter', autumn=SEASON==='autumn';
 const names=winter?['snow-1','snow-2','snow-3']:autumn?['maple-red','maple-orange','maple-gold']:['petal-1','petal-2','petal-3'];
 const sprites=names.map(name=>{const im=new Image();im.src='assets/'+name+'.svg?v=31';return im});
 const count=winter?38:autumn?3:6;
 const smooth=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q)};
 const create=(initial=false)=>{
  const z=R(0,1),duration=winter?R(12,24):R(8,15),origin=winter?{x:R(-.05,1.12),y:R(-.10,-.02)}:Math.random()<.65?{x:R(.76,.96),y:R(.015,.14)}:{x:R(.69,.85),y:R(.33,.44)};
  return {x:origin.x,y:origin.y,land:winter?R(.8,1.08):R(.65,.92),duration,age:initial?R(0,duration*.85):0,z,phase:R(0,6.283),rot:R(-3.14,3.14),spin:R(-.65,.65),drift:winter?R(-.12,.12):R(-.39,-.13),amp:winter?R(.008,.024):R(.015,.045),size:winter?R(.0018,.0055)*(0.5+z):autumn?R(.013,.020):R(.008,.013),im:sprites[Math.floor(R(0,sprites.length))]};
 };
 const list=Array.from({length:count},()=>create(true));
 parts.push(dt=>{
  for(let i=0;i<list.length;i++){
   let p=list[i];p.age+=dt;if(p.age>=p.duration){list[i]=create();continue}
   const q=p.age/p.duration,fade=smooth(0,.08,q)*(1-smooth(.88,1,q));
   const x=p.x+p.drift*q+p.amp*Math.sin(p.phase+p.age*.85),y=p.y+(p.land-p.y)*q;
   if(!p.im.complete||!p.im.naturalWidth)continue;
   const size=p.size*W,flip=winter?1:.25+.75*Math.abs(Math.cos(p.phase+p.age*1.4));
   g.save();g.translate(x*W,y*H);g.rotate(p.rot+p.spin*p.age+Math.sin(p.age*.9+p.phase)*.3);g.scale(flip,1);
   g.globalAlpha=fade*(winter?(.38+.5*p.z):.92);if(winter&&p.z>.72)g.filter='blur('+Math.max(.25,W*.00045*p.z)+'px)';
   g.drawImage(p.im,-size/2,-size/2,size,size);g.restore();
  }
 });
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
