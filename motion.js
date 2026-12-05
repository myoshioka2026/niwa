// トップの絵を静かに動かす：桜の花びら・池のきらめき・灯籠のゆらぎ・流れる霞
// 動きを減らす設定の端末では何もしない。画面外やタブが隠れているときは止める。
(()=>{
const st=document.getElementById('stage');if(!st)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const img=st.querySelector('img');
// 灯籠の灯りと霞（CSSで動かす）
img.insertAdjacentHTML('afterend','<div class="fx mist"></div><div class="fx glow g1"></div><div class="fx glow g2"></div><canvas class="fx" aria-hidden="true"></canvas>');
const cv=st.querySelector('canvas.fx'),cx=cv.getContext('2d');
let W=0,H=0,D=1;
const fit=()=>{D=Math.min(devicePixelRatio||1,2);W=st.clientWidth;H=st.clientHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0)};
fit();new ResizeObserver(fit).observe(st);
const small=()=>W<720;
const R=(a,b)=>a+Math.random()*(b-a);
// 花びらは二本の桜から
const trees=[[.70,1.0,.0,.16],[.67,.88,.33,.50]];
const petal=(born)=>{const t=trees[Math.random()<.55?0:1];return{x:R(t[0],t[1]),y:born?R(t[2],.8):R(t[2],t[3]),s:R(.0042,.0075),vy:R(.028,.05),vx:R(-.022,-.006),ph:R(0,6.3),sw:R(.6,1.4),rot:R(0,6.3),vr:R(-1.5,1.5),land:R(.62,.97),a:born?R(.3,1):0,fade:0}};
const N=()=>small()?7:16;
let ps=Array.from({length:N()},()=>petal(true));
// 池のきらめき
const pond=[.545,.645,.19,.06];
const glint=()=>{const r=Math.sqrt(Math.random()),th=R(0,6.3);return{x:pond[0]+Math.cos(th)*pond[2]*r,y:pond[1]+Math.sin(th)*pond[3]*r,l:R(.008,.026),t:0,T:R(1.8,4),vx:R(-.002,.002)}};
let gs=Array.from({length:small()?6:12},()=>{const g=glint();g.t=R(0,g.T);return g});
let last=0,run=true,vis=true;
const frame=now=>{
 if(!run)return;
 const dt=Math.min((now-last)/1000||0,.05);last=now;
 cx.clearRect(0,0,W,H);
 // きらめき
 cx.lineCap='round';
 for(const g of gs){g.t+=dt;g.x+=g.vx*dt;if(g.t>g.T)Object.assign(g,glint());
  const a=Math.sin(Math.PI*g.t/g.T)*.55;cx.strokeStyle=`rgba(255,253,245,${a})`;cx.lineWidth=Math.max(1,W*.0011);
  cx.beginPath();cx.moveTo((g.x-g.l/2)*W,g.y*H);cx.lineTo((g.x+g.l/2)*W,g.y*H);cx.stroke()}
 // 花びら
 while(ps.length<N())ps.push(petal(false));
 for(let i=ps.length-1;i>=0;i--){const p=ps[i];
  if(p.y<p.land){p.ph+=dt*p.sw;p.y+=p.vy*dt;p.x+=(p.vx+Math.sin(p.ph)*.012)*dt;p.rot+=p.vr*dt;p.a=Math.min(1,p.a+dt*.8)}
  else{p.fade+=dt;p.a=Math.max(0,1-p.fade/2.5);p.x+=p.vx*.15*dt}
  if(p.a<=0&&p.fade>0||p.x<-.05){ps.splice(i,1);if(ps.length<N())ps.push(petal(false));continue}
  const s=p.s*W;cx.save();cx.translate(p.x*W,p.y*H);cx.rotate(p.rot);cx.scale(1,.55+.45*Math.abs(Math.sin(p.ph)));
  cx.fillStyle=`rgba(246,183,198,${p.a*.92})`;cx.beginPath();cx.ellipse(0,0,s,s*.62,0,0,6.29);cx.fill();
  cx.fillStyle=`rgba(255,228,234,${p.a*.7})`;cx.beginPath();cx.ellipse(-s*.25,-s*.12,s*.45,s*.25,0,0,6.29);cx.fill();cx.restore()}
 requestAnimationFrame(frame)};
const set=()=>{const on=vis&&!document.hidden;if(on&&!run){run=true;last=performance.now();requestAnimationFrame(frame)}else if(!on)run=false;st.classList.toggle('still',!on)};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;set()}).observe(st);
document.addEventListener('visibilitychange',set);
requestAnimationFrame(t=>{last=t;frame(t)});
})();
