{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id=document.body.dataset.page;const P=PAGES[id];const C=CONTENT[id];
document.documentElement.style.setProperty('--ac',P.c);document.documentElement.style.setProperty('--ac2',P.c2);

const nav=ORDER.map(p=>`<a href="${p}.html"${p===id?' aria-current="page"':''}>${PAGES[p].k}<small>${PAGES[p].en}</small></a>`).join('');
const list=a=>`<ul class="list">${a.map(r=>`<li><span class="k">${esc(r.en)}<small>${esc(r.ja||'')}</small></span><div><span class="t">${esc(r.t)}</span>${r.s||r.link?`<span class="s">${esc(r.s||'')}${r.link?`${r.s?'　':''}<a href="${esc(r.link)}" target="_blank" rel="noopener">見る →</a>`:''}</span>`:''}</div></li>`).join('')}</ul>`;
const years=a=>a.map(y=>`<section class="yr"><h3>${esc(y.y)}</h3><ul>${y.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></section>`).join('');
const stories=a=>a.map(x=>`<article class="story"><h3>${esc(x.t)}</h3>${x.p.map(t=>`<p>${esc(t)}</p>`).join('')}${x.noteLabel?(x.note?`<a class="note" href="${esc(x.note)}" target="_blank" rel="noopener">続きは note で：${esc(x.noteLabel)} →</a>`:`<span class="note soon">note で「${esc(x.noteLabel)}」を準備中</span>`):''}</article>`).join('');
const works=a=>a.map(w=>`<article class="work${w.wide?" wide":""}"><figure class="shot${w.shot?"":" empty"}">${w.shot?`<img src="${esc(w.shot)}?v=28" alt="${esc(w.shotAlt||w.t)}" loading="lazy">`:`<span class="soon">画面の写真を準備中</span>`}</figure><div class="wb"><p class="st">${esc(w.ja)}<small>${esc(w.en)}</small></p><h3>${esc(w.t)}</h3><dl>${(w.more||[]).map(r=>`<dt>${esc(r.en)}<small>${esc(r.ja)}</small></dt><dd>${esc(r.t)}</dd>`).join('')}</dl>${w.link?`<a class="note" href="${esc(w.link)}" target="_blank" rel="noopener">使ってみる →</a>`:''}${w.story?`<a class="note soon" href="${w.story}.html">つくり始めた理由は ${PAGES[w.story].k} ${PAGES[w.story].en} に →</a>`:''}</div></article>`).join('');
const poems=a=>a.filter(x=>!x.hidden).sort((x,y)=>(y.when||'').localeCompare(x.when||'')).map(x=>{const [Y,M]=(x.when||'').split('-');return `<article class="poem${x.photo?"":" nophoto"}">${x.photo?`<figure><img src="${esc(x.photo)}" alt="${esc(x.photoAlt||'')}" loading="lazy">${x.credit?`<figcaption>${esc(x.credit)}</figcaption>`:''}</figure>`:''}<div class="tc" style="--n:${[...x.t].length}"><p class="tanka">${esc(x.t)}</p></div><div class="pb">${Y?`<p class="when">${esc(Y)}年${M?esc(+M)+'月':''}</p>`:''}${x.note?`<p class="pn">${esc(x.note)}</p>`:''}</div></article>`}).join('');
const ym=w=>{const [Y,M]=(w||'').split('-');return Y?`${Y}年${M?+M+'月':''}`:''};
const tripsSorted=a=>[...a].reverse().sort((x,y)=>(y.when||'').localeCompare(x.when||''));
const trips=a=>`<ul class="trips">${tripsSorted(a).map(t=>`<li><a href="journeys.html?trip=${encodeURIComponent(t.id)}"><span class="tp${t.cover?'':' none'}">${t.cover?`<img src="${esc(t.cover)}" alt="" loading="lazy">`:`<b>旅</b><small>写真準備中</small>`}</span><span class="tn">${esc(t.place)}</span><span class="tw">${ym(t.when)}</span></a></li>`).join('')}</ul>`;
const sec=s=>`<section class="sec"><h2>${esc(s.en)}<small>${esc(s.ja)}</small></h2>${s.rows?list(s.rows):s.years?years(s.years):s.stories?stories(s.stories):s.works?works(s.works):s.poems?poems(s.poems):s.trips?trips(s.trips):`<p class="empty">${esc(s.empty)}</p>`}${s.more?`<p class="more"><a href="${s.more}.html">${PAGES[s.more].en} ${PAGES[s.more].k} でくわしく →</a></p>`:''}</section>`;
const tripPhotos=t=>{const a=t.photos.map(p=>typeof p==='string'?p:p.src);const m=t.cover&&a.includes(t.cover)?t.cover:a[0];return m?[m,...a.filter(x=>x!==m)]:[]};
const KN=['一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五'];
const TH=new URLSearchParams(location.search).get('thumbs')==='shikishi'?'shikishi':'emaki';
const tripGallery=t=>{const a=tripPhotos(t);if(!a.length)return `<p class="empty">写真を準備中です。</p>`;if(a.length<2)return '';const th=a.slice(1).map((p,k)=>`<li><button data-i="${k+1}" aria-label="写真 ${k+2} を大きく見る"><span class="mat"><img src="${esc(p)}" alt="" loading="lazy"></span></button></li>`).join('');return `${a.length>1?(TH==='emaki'?`<div class="emaki"><ul class="tthumbs">${th}</ul></div>`:`<ul class="tthumbs shikishi">${th}</ul>`):''}`};
const tripId=id==='journeys'&&typeof TRIPS!=='undefined'?new URLSearchParams(location.search).get('trip'):null;
const T=tripId?TRIPS.find(t=>t.id===tripId):null;
const body=T?`<article class="trip">${T.tanka?`<div class="tc" style="--n:${[...T.tanka].length}"><p class="tanka">${esc(T.tanka)}</p></div>`:`<div class="tc soon"><p class="tanka">短歌準備中</p></div>`}<div class="tg">${tripGallery(T)}</div></article><p class="more"><a href="journeys.html">← 旅の一覧へ</a></p>`:(C.lead?`<p class="lead">${esc(C.lead)}</p>`:'')+C.sections.map(sec).join('');
const hero=id==='garden'
 ?`<div class="hero me"><div class="wash"></div><div><p class="en">${P.k}　${P.en}<small>${P.d}</small></p><h1 class="fude"><img src="assets/name.png" alt="${esc(SITE.name)}" width="1083" height="300" style="width:min(3.61em,100%);height:auto;display:block"></h1>${SITE.motto?`<img class="motto" src="${esc(SITE.motto)}" alt="${esc(SITE.mottoAlt||'座右の銘')}">`:''}</div></div>`
 :T&&tripPhotos(T).length?`<div class="thero"><button class="thero-img" data-i="0" aria-label="${esc(T.place)}のメイン写真を大きく見る"><img src="${esc(tripPhotos(T)[0])}" alt="${esc(T.place)}の写真（メイン）"></button><div class="thero-cap"><p class="thero-k">旅 JOURNEYS</p><h1>${esc(T.place)}</h1><p class="thero-w">${ym(T.when)}</p></div><span class="thero-down" aria-hidden="true"></span></div>`
 :T?`<div class="hero"><div class="wash"></div><div class="enso">${brushEnso()}<b class="fude" style="color:${P.c}">旅</b></div><div><h1>${esc(T.place)}</h1><p class="en2">${ym(T.when)}<span>${P.k} ${P.en}</span></p></div></div>`
 :`<div class="hero"><div class="wash"></div><div class="enso">${brushEnso()}<b class="fude${P.k.length>2?" l3":""}" style="color:${P.c}">${esc(P.k)}</b></div><div><h1>${esc(P.k)}</h1><p class="en2">${P.en}<span>${esc(P.d)}</span></p></div></div>`;
document.title=T?`${T.place} | ${P.k} ${P.en} | 庭 吉岡真宏`:`${P.k} ${P.en} | 庭 吉岡真宏`;
const i=ORDER.indexOf(id),prev=ORDER[(i+ORDER.length-1)%ORDER.length],next=ORDER[(i+1)%ORDER.length];
document.body.innerHTML=`<header class="top"><a class="home" href="index.html" style="flex:none"><small style="display:inline;font-size:13px;color:var(--ink);white-space:nowrap">トップに戻る</small></a><nav aria-label="庭の各所">${nav}</nav></header>
${hero}<main>${body}<div class="next"><a href="${prev}.html">← ${PAGES[prev].k}</a><a href="index.html">庭へ</a><a href="${next}.html">${PAGES[next].k} →</a></div></main>
<footer>NIWA　吉岡真宏　2026.12.05</footer>`;
if(T){const A=tripPhotos(T);if(A.length){
const v=document.createElement('div');v.className='lb';v.hidden=true;v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label',T.place+'の写真');
v.innerHTML=`<div class="lb-bar"><span class="lb-n"></span><button class="lb-x" aria-label="閉じる">×</button></div><div class="lb-track">${A.map((p,k)=>`<figure><img data-src="${esc(p)}" alt="${esc(T.place)}の写真 ${k+1}"></figure>`).join('')}</div><button class="lb-p" aria-label="前の写真">‹</button><button class="lb-nx" aria-label="次の写真">›</button>`;
document.body.appendChild(v);const tr=v.querySelector('.lb-track'),n=v.querySelector('.lb-n');let cur=0,last=null;
const load=k=>{const im=tr.children[k]&&tr.children[k].querySelector('img');if(im&&!im.src)im.src=im.dataset.src};
const go=(k,smooth)=>{k=Math.max(0,Math.min(A.length-1,k));tr.scrollTo({left:k*tr.clientWidth,behavior:smooth?'smooth':'auto'});};
const sync=()=>{cur=Math.round(tr.scrollLeft/tr.clientWidth);n.textContent=`${cur+1} / ${A.length}`;[cur-1,cur,cur+1].forEach(load);v.querySelector('.lb-p').disabled=cur===0;v.querySelector('.lb-nx').disabled=cur===A.length-1};
tr.addEventListener('scroll',()=>requestAnimationFrame(sync),{passive:true});
const open=k=>{last=document.activeElement;v.hidden=false;document.documentElement.style.overflow='hidden';[k-1,k,k+1].forEach(load);go(k,false);sync();v.querySelector('.lb-x').focus()};
const close=()=>{v.hidden=true;document.documentElement.style.overflow='';last&&last.focus()};
document.querySelectorAll('[data-i]').forEach(b=>b.addEventListener('click',()=>open(+b.dataset.i)));
v.querySelector('.lb-x').onclick=close;v.querySelector('.lb-p').onclick=()=>go(cur-1,true);v.querySelector('.lb-nx').onclick=()=>go(cur+1,true);
tr.addEventListener('click',e=>{if(e.target.tagName!=='IMG')close()});
addEventListener('keydown',e=>{if(v.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')go(cur-1,true);if(e.key==='ArrowRight')go(cur+1,true)});
addEventListener('resize',()=>{if(!v.hidden)go(cur,false)});
}}
}
