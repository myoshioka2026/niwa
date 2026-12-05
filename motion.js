// トップの絵を動かす：池の鯉・波紋・きらめき・流れる霞・桜の花びら・灯籠のゆらぎ
// 背景の絵からは鯉を消してあり、鯉はすべてここで描く。
// 動きを減らす設定の端末では何もしない。画面外やタブが隠れているときは止める。
// 位置はすべて絵の幅・高さに対する割合。
(()=>{
const st=document.getElementById('stage');if(!st)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const img=st.querySelector('img');
img.insertAdjacentHTML('afterend','<canvas class="fx" aria-hidden="true"></canvas><div class="fx dim d1"></div><div class="fx dim d2"></div><div class="fx glow g1"></div><div class="fx glow g2"></div><canvas class="fx top" aria-hidden="true"></canvas>');
const [cv,cv2]=st.querySelectorAll('canvas.fx'),cx=cv.getContext('2d'),cx2=cv2.getContext('2d');
let W=0,H=0,D=1;
const fit=()=>{D=Math.min(devicePixelRatio||1,2);W=st.clientWidth;H=st.clientHeight;for(const [c,x] of [[cv,cx],[cv2,cx2]]){c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}};
fit();new ResizeObserver(fit).observe(st);
const small=()=>W<720;
const R=(a,b)=>a+Math.random()*(b-a);
// 池（楕円）。u,v は池の中の位置（-1〜1）
const P={x:.545,y:.652,rx:.19,ry:.058};
const sx=u=>(P.x+u*P.rx)*W,sy=v=>(P.y+v*P.ry)*H;
const inPond=()=>{const r=Math.sqrt(Math.random())*.9,t=R(0,6.3);return[Math.cos(t)*r,Math.sin(t)*r]};
// 鯉
const PAL=[['#f4efe6','#e0602a'],['#f6f1e8','#c8322a'],['#f0a040','#f7e6c8'],['#f4efe6','#2b2a28']];
const koi=Array.from({length:5},(_,i)=>{const [u,v]=inPond();return{u,v,h:R(0,6.3),sp:R(.07,.12),turn:0,ph:R(0,6.3),len:R(.034,.05),c:PAL[i%PAL.length],seed:R(0,9)}});
const drawKoi=(k,t)=>{
 const L=k.len*W,x=sx(k.u),y=sy(k.v);
 const dx=Math.cos(k.h)*P.rx*W,dy=Math.sin(k.h)*P.ry*H,ang=Math.atan2(dy,dx);
 // 奥に行くほど少し小さく、上から斜めに見ているので縦につぶす
 const sc=.8+.25*(k.v+1)/2,wag=Math.sin(t*6+k.ph)*.35;
 cx.save();cx.translate(x,y);cx.scale(1,.62);cx.rotate(ang);cx.scale(sc,sc);
 cx.globalAlpha=.8;
 // 水の中の影
 cx.save();cx.translate(L*.05,L*.12);cx.fillStyle='rgba(30,35,40,.18)';cx.beginPath();cx.ellipse(0,0,L*.5,L*.15,0,0,6.29);cx.fill();cx.restore();
 // 尾びれ
 cx.save();cx.translate(-L*.42,0);cx.rotate(wag);cx.fillStyle=k.c[0];cx.globalAlpha=.55;
 cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(-L*.2,-L*.2,-L*.34,-L*.16);cx.quadraticCurveTo(-L*.22,0,-L*.34,L*.16);cx.quadraticCurveTo(-L*.2,L*.2,0,0);cx.fill();cx.restore();
 // 胸びれ
 cx.globalAlpha=.5;cx.fillStyle=k.c[0];
 for(const s of[-1,1]){cx.beginPath();cx.ellipse(L*.18,s*L*.13,L*.09,L*.04,s*(.7+wag*.4),0,6.29);cx.fill()}
 // 胴（尾に向かって少ししなる）
 cx.globalAlpha=.72;const bend=wag*.12*L;
 const body=new Path2D();body.moveTo(L*.5,0);body.bezierCurveTo(L*.48,-L*.15,L*.1,-L*.16,-L*.15,-L*.1+bend*.4);body.quadraticCurveTo(-L*.38,-L*.04+bend,-L*.44,bend);body.quadraticCurveTo(-L*.38,L*.04+bend,-L*.15,L*.1+bend*.4);body.bezierCurveTo(L*.1,L*.16,L*.48,L*.15,L*.5,0);
 cx.fillStyle=k.c[0];cx.fill(body);
 cx.save();cx.clip(body);cx.fillStyle=k.c[1];cx.globalAlpha=.9;
 const r=n=>Math.sin(k.seed*(n+1)*3.7);
 cx.beginPath();cx.ellipse(L*(.25+r(1)*.08),L*r(2)*.05,L*.13,L*.09,r(3),0,6.29);cx.fill();
 cx.beginPath();cx.ellipse(L*(-.05+r(4)*.08),L*r(5)*.06,L*.12,L*.08,r(6),0,6.29);cx.fill();
 cx.restore();
 // 墨の輪郭
 cx.globalAlpha=.18;cx.strokeStyle='#3a3833';cx.lineWidth=Math.max(.6,L*.025);cx.stroke(body);
 cx.restore();cx.globalAlpha=1;
};
const moveKoi=(k,dt)=>{
 k.turn+=R(-1,1)*dt*1.2;k.turn*=.98;k.h+=k.turn*dt;
 const d=Math.hypot(k.u,k.v);
 if(d>.72){const toC=Math.atan2(-k.v,-k.u);let df=((toC-k.h+Math.PI*3)%(Math.PI*2))-Math.PI;k.h+=df*dt*(d-.72)*6}
 k.u+=Math.cos(k.h)*k.sp*dt;k.v+=Math.sin(k.h)*k.sp*dt*1.4;
 if(Math.random()<dt*.04)rip.push({u:k.u+Math.cos(k.h)*.08,v:k.v+Math.sin(k.h)*.08,t:0,T:R(3,4.5)});
};
// 波紋
const rip=[];
// きらめき
const glint=()=>{const [u,v]=inPond();return{u:u*1.05,v,l:R(.006,.022),t:0,T:R(1.6,3.6),vx:R(-.02,.02)}};
const NG=()=>small()?10:22;
let gs=Array.from({length:NG()},()=>{const g=glint();g.t=R(0,g.T);return g});
// 霞：ざらつきのある雲の型を一度つくり、横に流す
const puff=(()=>{const c=document.createElement('canvas');c.width=320;c.height=110;const g=c.getContext('2d');
 for(let i=0;i<70;i++){const x=R(30,290),y=55+R(-1,1)*R(10,30)*(1-Math.abs(x-160)/170),r=R(14,38);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,253,248,.22)');gr.addColorStop(1,'rgba(255,253,248,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.29);g.fill()}
 return c})();
const NM=()=>small()?4:7;
const mist=()=>({x:R(-.3,1),y:R(.27,.46),w:R(.22,.38),v:R(.007,.014)*(Math.random()<.5?1:-1),a:R(.6,.95),ph:R(0,6.3)});
let ms=Array.from({length:NM()},mist);
// 灯籠：明るさを不規則にゆらす
const lamps=[...st.querySelectorAll('.glow,.dim')];
const flick=(t,o)=>{const n=Math.sin(t*7.3+o)*.5+Math.sin(t*13.1+o*2)*.3+Math.sin(t*2.1+o*3)*.4;return Math.max(0,Math.min(1,.55+n*.45))};
// 花びら
const trees=[[.70,1.0,.0,.16],[.67,.88,.33,.50]];
const petal=born=>{const t=trees[Math.random()<.55?0:1];return{x:R(t[0],t[1]),y:born?R(t[2],.8):R(t[2],t[3]),s:R(.0042,.0075),vy:R(.028,.05),vx:R(-.022,-.006),ph:R(0,6.3),sw:R(.6,1.4),rot:R(0,6.3),vr:R(-1.5,1.5),land:R(.62,.97),a:born?R(.3,1):0,fade:0}};
const N=()=>small()?7:16;
let ps=Array.from({length:N()},()=>petal(true));
let last=0,run=true,vis=true,T=0;
const frame=now=>{
 if(!run)return;
 const dt=Math.min((now-last)/1000||0,.05);last=now;T+=dt;
 cx.clearRect(0,0,W,H);cx2.clearRect(0,0,W,H);
 // 池：鯉 → 波紋 → きらめき
 cx.save();cx.beginPath();cx.ellipse(P.x*W,P.y*H,P.rx*W*1.08,P.ry*H*1.25,0,0,6.29);cx.clip();
 cx.filter='blur(.6px)';for(const k of koi){moveKoi(k,dt);drawKoi(k,T)}cx.filter='none';
 for(let i=rip.length-1;i>=0;i--){const r=rip[i];r.t+=dt;if(r.t>r.T){rip.splice(i,1);continue}
  const q=r.t/r.T;cx.strokeStyle=`rgba(255,253,245,${(1-q)*.55})`;cx.lineWidth=Math.max(1,W*.0012);
  for(const m of[1,.6]){cx.beginPath();cx.ellipse(sx(r.u),sy(r.v),q*m*.035*W,q*m*.035*W*.3,0,0,6.29);cx.stroke()}}
 if(Math.random()<dt*.25){const [u,v]=inPond();rip.push({u,v,t:0,T:R(3,4.5)})}
 cx.lineCap='round';
 while(gs.length<NG())gs.push(glint());
 for(const g of gs){g.t+=dt;g.u+=g.vx*dt;if(g.t>g.T)Object.assign(g,glint());
  const a=Math.sin(Math.PI*g.t/g.T)*.65;cx.strokeStyle=`rgba(255,253,245,${a})`;cx.lineWidth=Math.max(1,W*.0011);
  const x=sx(g.u),y=sy(g.v)+Math.sin(T*1.5+g.u*9)*H*.002;cx.beginPath();cx.moveTo(x-g.l*W/2,y);cx.lineTo(x+g.l*W/2,y);cx.stroke()}
 cx.restore();
 // 霞
 for(const m of ms){m.x+=m.v*dt;m.ph+=dt*.3;if(m.x>1.1||m.x<-.45){Object.assign(m,mist());m.x=m.v>0?-.4:1.05}
  cx.globalAlpha=m.a*(.75+.25*Math.sin(m.ph));cx.drawImage(puff,m.x*W,(m.y-m.w*.17)*H,m.w*W,m.w*W*.34);}
 cx.globalAlpha=1;
 // 灯籠
 const f1=flick(T,0),f2=flick(T*1.1,4);
 lamps[0].style.opacity=(1-f1)*.8;lamps[1].style.opacity=(1-f2)*.8;lamps[2].style.opacity=.15+f1*.85;lamps[3].style.opacity=.15+f2*.85;
 lamps[2].style.transform=`translate(-50%,-50%) scale(${.9+f1*.25})`;lamps[3].style.transform=`translate(-50%,-50%) scale(${.9+f2*.25})`;
 // 花びら（灯りや霞より手前）
 while(ps.length<N())ps.push(petal(false));
 for(let i=ps.length-1;i>=0;i--){const p=ps[i];
  if(p.y<p.land){p.ph+=dt*p.sw;p.y+=p.vy*dt;p.x+=(p.vx+Math.sin(p.ph)*.012)*dt;p.rot+=p.vr*dt;p.a=Math.min(1,p.a+dt*.8)}
  else{p.fade+=dt;p.a=Math.max(0,1-p.fade/2.5);p.x+=p.vx*.15*dt}
  if(p.a<=0&&p.fade>0||p.x<-.05){ps.splice(i,1);continue}
  const s=p.s*W;cx2.save();cx2.translate(p.x*W,p.y*H);cx2.rotate(p.rot);cx2.scale(1,.55+.45*Math.abs(Math.sin(p.ph)));
  cx2.fillStyle=`rgba(246,183,198,${p.a*.92})`;cx2.beginPath();cx2.ellipse(0,0,s,s*.62,0,0,6.29);cx2.fill();
  cx2.fillStyle=`rgba(255,228,234,${p.a*.7})`;cx2.beginPath();cx2.ellipse(-s*.25,-s*.12,s*.45,s*.25,0,0,6.29);cx2.fill();cx2.restore()}
 requestAnimationFrame(frame)};
const set=()=>{const on=vis&&!document.hidden;if(on&&!run){run=true;last=performance.now();requestAnimationFrame(frame)}else if(!on)run=false;st.classList.toggle('still',!on)};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;set()}).observe(st);
document.addEventListener('visibilitychange',set);
requestAnimationFrame(t=>{last=t;frame(t)});
})();
