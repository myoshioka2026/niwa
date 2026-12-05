{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id=document.body.dataset.page;const P=PAGES[id];const C=CONTENT[id];
document.documentElement.style.setProperty('--ac',P.c);document.documentElement.style.setProperty('--ac2',P.c2);
document.title=`${P.en} ${P.k} | 庭 吉岡真宏`;
const nav=ORDER.map(p=>`<a href="${p}.html"${p===id?' aria-current="page"':''}>${PAGES[p].en}<small>${PAGES[p].k}</small></a>`).join('');
const list=a=>`<ul class="list">${a.map(r=>`<li><span class="k">${esc(r.en)}<small>${esc(r.ja||'')}</small></span><div><span class="t">${esc(r.t)}</span>${r.s||r.link?`<span class="s">${esc(r.s||'')}${r.link?`　<a href="${esc(r.link)}" target="_blank" rel="noopener">見る →</a>`:''}</span>`:''}</div></li>`).join('')}</ul>`;
let body='';
if(id==='garden')body=`<p class="lead">${esc(C.lead)}</p>`+list(C.rows);
else if(id==='rings')body=C.map(y=>`<section class="yr"><h2>${esc(y.y)}</h2><ul>${y.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></section>`).join('');
else if(!C)body=`<p class="empty">${esc(EMPTY[id])}</p>`;
else body=list(C);
const hero=id==='garden'
 ?`<div class="hero me"><div class="wash"></div><div><p class="en">${P.en}<small>${P.k}　${P.d}</small></p><h1 class="fude">${esc(SITE.name)}</h1></div></div>`
 :`<div class="hero"><div class="wash"></div><div class="enso">${brushEnso()}<b class="fude" style="color:${P.c}">${esc(P.k)}</b></div><div><h1>${P.en}</h1><p class="en2">${esc(P.k)}<span>${esc(P.d)}</span></p></div></div>`;
const i=ORDER.indexOf(id),prev=ORDER[(i+ORDER.length-1)%ORDER.length],next=ORDER[(i+1)%ORDER.length];
document.body.innerHTML=`<header class="top"><a class="home" href="index.html"><span class="fude">庭</span><small>吉岡真宏</small></a><nav aria-label="庭の各所">${nav}</nav></header>
${hero}<main>${body}<div class="next"><a href="${prev}.html">← ${PAGES[prev].en}</a><a href="index.html">TOP</a><a href="${next}.html">${PAGES[next].en} →</a></div></main>
<footer>NIWA　吉岡真宏　2026.12.05</footer>`;
}
