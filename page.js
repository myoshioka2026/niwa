{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id=document.body.dataset.page;const P=PAGES[id];const C=CONTENT[id];
document.documentElement.style.setProperty('--ac',P.c);document.documentElement.style.setProperty('--ac2',P.c2);
document.title=`${P.en} ${P.k} | 庭 吉岡真宏`;
const nav=ORDER.map(p=>`<a href="${p}.html"${p===id?' aria-current="page"':''}>${PAGES[p].en}<small>${PAGES[p].k}</small></a>`).join('');
const list=a=>`<ul class="list">${a.map(r=>`<li><span class="k">${esc(r.k)}</span><div><span class="t">${esc(r.t)}</span><span class="s">${esc(r.s)}${r.link?`　<a href="${esc(r.link)}" target="_blank" rel="noopener">見る</a>`:''}</span></div></li>`).join('')}</ul>`;
let body='';
if(id==='root')body=`<p class="min" style="font-size:clamp(30px,4vw,40px);margin:0 0 18px">${esc(C.name)}</p>`+list(C.rows.map(([k,t])=>({k,t,s:''})));
else if(id==='rings')body=C.map(y=>`<section class="yr"><h2>${esc(y.y)}</h2><ul>${y.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></section>`).join('');
else if(!C)body=`<p class="empty">いつかやってみたいことを、ここに少しずつ蒔いていきます。</p>`;
else body=list(C);
const i=ORDER.indexOf(id),prev=ORDER[(i+ORDER.length-1)%ORDER.length],next=ORDER[(i+1)%ORDER.length];
document.body.innerHTML=`<header class="top"><a class="home" href="index.html">庭<small>吉岡真宏</small></a><nav aria-label="庭の各所">${nav}</nav></header>
<div class="hero"><div class="wash"></div><div class="enso"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M78 20 C62 6 30 8 16 30 C2 54 14 86 44 92 C70 97 92 78 90 52 C89 40 85 32 80 26" fill="none" stroke="#2a2a26" stroke-width="5" stroke-linecap="round" opacity=".82"/><path d="M80 26 C84 31 87 38 88 44" fill="none" stroke="#2a2a26" stroke-width="2" stroke-linecap="round" opacity=".5"/></svg><b style="color:${P.c}">${esc(P.k)}</b></div>
<div><p class="en">${esc(P.k)}</p><h1>${P.en}</h1><p class="d">${esc(P.d)}</p></div></div>
<main>${body}<div class="next"><a href="${prev}.html">← ${PAGES[prev].k}</a><a href="index.html">庭へ戻る</a><a href="${next}.html">${PAGES[next].k} →</a></div></main>
<footer>庭　吉岡真宏　最終手入れ 2026年12月5日</footer>`;
}
