{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id=document.body.dataset.page;const P=PAGES[id];const C=CONTENT[id];
document.documentElement.style.setProperty('--ac',P.c);document.documentElement.style.setProperty('--ac2',P.c2);
document.title=`${P.k} ${P.en} | 庭 吉岡真宏`;
const nav=ORDER.map(p=>`<a href="${p}.html"${p===id?' aria-current="page"':''}>${PAGES[p].k}<small>${PAGES[p].en}</small></a>`).join('');
const list=a=>`<ul class="list">${a.map(r=>`<li><span class="k">${esc(r.en)}<small>${esc(r.ja||'')}</small></span><div><span class="t">${esc(r.t)}</span>${r.s||r.link?`<span class="s">${esc(r.s||'')}${r.link?`${r.s?'　':''}<a href="${esc(r.link)}" target="_blank" rel="noopener">見る →</a>`:''}</span>`:''}</div></li>`).join('')}</ul>`;
const years=a=>a.map(y=>`<section class="yr"><h3>${esc(y.y)}</h3><ul>${y.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></section>`).join('');
const stories=a=>a.map(x=>`<article class="story"><h3>${esc(x.t)}</h3>${x.p.map(t=>`<p>${esc(t)}</p>`).join('')}${x.noteLabel?(x.note?`<a class="note" href="${esc(x.note)}" target="_blank" rel="noopener">続きは note で：${esc(x.noteLabel)} →</a>`:`<span class="note soon">note で「${esc(x.noteLabel)}」を準備中</span>`):''}</article>`).join('');
const works=a=>a.map(w=>`<article class="work${w.wide?" wide":""}"><figure class="shot${w.shot?"":" empty"}">${w.shot?`<img src="${esc(w.shot)}?v=28" alt="${esc(w.shotAlt||w.t)}" loading="lazy">`:`<span class="soon">画面の写真を準備中</span>`}</figure><div class="wb"><p class="st">${esc(w.ja)}<small>${esc(w.en)}</small></p><h3>${esc(w.t)}</h3><dl>${(w.more||[]).map(r=>`<dt>${esc(r.en)}<small>${esc(r.ja)}</small></dt><dd>${esc(r.t)}</dd>`).join('')}</dl>${w.link?`<a class="note" href="${esc(w.link)}" target="_blank" rel="noopener">使ってみる →</a>`:''}${w.story?`<a class="note soon" href="${w.story}.html">つくり始めた理由は ${PAGES[w.story].k} ${PAGES[w.story].en} に →</a>`:''}</div></article>`).join('');
const poems=a=>[...a].sort((x,y)=>(y.when||'').localeCompare(x.when||'')).map(x=>{const [Y,M]=(x.when||'').split('-');return `<article class="poem${x.photo?"":" nophoto"}">${x.photo?`<figure><img src="${esc(x.photo)}" alt="${esc(x.photoAlt||'')}" loading="lazy">${x.credit?`<figcaption>${esc(x.credit)}</figcaption>`:''}</figure>`:''}<div class="pb"><p class="tanka">${esc(x.t)}</p>${Y?`<p class="when">${esc(Y)}年${M?esc(+M)+'月':''}</p>`:''}${x.note?`<p class="pn">${esc(x.note)}</p>`:''}</div></article>`}).join('');
const sec=s=>`<section class="sec"><h2>${esc(s.en)}<small>${esc(s.ja)}</small></h2>${s.rows?list(s.rows):s.years?years(s.years):s.stories?stories(s.stories):s.works?works(s.works):s.poems?poems(s.poems):`<p class="empty">${esc(s.empty)}</p>`}${s.more?`<p class="more"><a href="${s.more}.html">${PAGES[s.more].en} ${PAGES[s.more].k} でくわしく →</a></p>`:''}</section>`;
const body=(C.lead?`<p class="lead">${esc(C.lead)}</p>`:'')+C.sections.map(sec).join('');
const hero=id==='garden'
 ?`<div class="hero me"><div class="wash"></div><div><p class="en">${P.k}　${P.en}<small>${P.d}</small></p><h1 class="fude"><img src="assets/name.png" alt="${esc(SITE.name)}" width="1083" height="300" style="width:min(3.61em,100%);height:auto;display:block"></h1>${SITE.motto?`<img class="motto" src="${esc(SITE.motto)}" alt="${esc(SITE.mottoAlt||'座右の銘')}">`:''}</div></div>`
 :`<div class="hero"><div class="wash"></div><div class="enso">${brushEnso()}<b class="fude${P.k.length>2?" l3":""}" style="color:${P.c}">${esc(P.k)}</b></div><div><h1>${esc(P.k)}</h1><p class="en2">${P.en}<span>${esc(P.d)}</span></p></div></div>`;
const i=ORDER.indexOf(id),prev=ORDER[(i+ORDER.length-1)%ORDER.length],next=ORDER[(i+1)%ORDER.length];
document.body.innerHTML=`<header class="top"><a class="home" href="index.html" style="flex:none"><small style="display:inline;font-size:13px;color:var(--ink);white-space:nowrap">トップに戻る</small></a><nav aria-label="庭の各所">${nav}</nav></header>
${hero}<main>${body}<div class="next"><a href="${prev}.html">← ${PAGES[prev].k}</a><a href="index.html">庭へ</a><a href="${next}.html">${PAGES[next].k} →</a></div></main>
<footer>NIWA　吉岡真宏　2026.12.05</footer>`;
}
