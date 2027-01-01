/* Turns the plain Markdown pages into study pages. The Markdown stays the only source,
   so without this script every page still shows its full content as normal text and tables. */
{
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const main=$('#content'),base=document.body.dataset.base,path=document.body.dataset.path;
const txt=e=>e?e.textContent.trim():'';
const heads=t=>t.tHead?all('th',t).map(txt):[];
const rows=t=>all('tbody tr',t).map(r=>[...r.cells]);

/* ---------- theme button and menu ---------- */
$('#theme').onclick=()=>{const d=document.documentElement,dark=(d.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))=='dark';d.dataset.theme=dark?'light':'dark';try{localStorage.setItem('theme',d.dataset.theme)}catch(e){}};
{const c=$('.top nav [aria-current]');if(c)c.parentNode.scrollLeft=c.offsetLeft-c.parentNode.offsetLeft-60}

/* ---------- first lines of a page ---------- */
const h1=$('h1',main);
if(h1)for(let n=h1.nextElementSibling;n&&n.tagName=='P';n=n.nextElementSibling)if(/^Last Updated/.test(txt(n))){n.classList.add('meta');all('a',n).forEach(a=>{if(/Home$/.test(txt(a)))a.textContent='Home'});break}

/* ---------- formula pages: one card for each "### F10.5 Name" ---------- */
// Stacked fractions for display. Each is used only while the page text still matches it.
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,i=s=>`<i>${s}</i>`;
const TEX=[
['L = Σ centre line lengths − n_T × (t/2)',`${i('L')} = Σ centre line lengths <span class="nw">− ${i('n')}<sub>T</sub> × ${fr(i('t'),2)}</span>`],
['W = D² L / 162',`${i('W')} = ${fr(i('D')+'² '+i('L'),162)}`],
['W = D² L / 533',`${i('W')} = ${fr(i('D')+'² '+i('L'),533)}`],
['Y.P. = 100 / i',`Y.P. = ${fr(100,i('i'))}`],
['N.I × 100 / i',`N.I × ${fr(100,i('i'))}`],
['P = A × 100/i',`${i('P')} = ${i('A')} × ${fr(100,i('i'))}`],
['I = S·i / [(1 + i)ⁿ − 1]',`${i('I')} = ${fr(i('S')+' '+i('i'),`(1 + ${i('i')})<sup>${i('n')}</sup> − 1`)}`],
['I_c = i / [(1 + i)ⁿ − 1]',`${i('I')}<sub>c</sub> = ${fr(i('i'),`(1 + ${i('i')})<sup>${i('n')}</sup> − 1`)}`],
['D = (C − S)/n',`${i('D')} = ${fr(i('C')+' − '+i('S'),i('n'))}`],
['Annual depreciation = (C − S) / n',`Annual depreciation = ${fr(i('C')+' − '+i('S'),i('n'))}`],
['I·[(1 + i)ᵗ − 1]/i',`${i('I')} × ${fr(`(1 + ${i('i')})<sup>${i('t')}</sup> − 1`,i('i'))}`],
['p = 1 − (S/C)^(1/n)',`${i('p')} = 1 − (${i('S')} ÷ ${i('C')})<sup>1/${i('n')}</sup>`],
['Net income / (1 − outgoing fraction)',fr('Net income','1 − outgoing fraction')],
['Sum = n(n + 1)/2',`Sum = ${fr(`${i('n')}(${i('n')} + 1)`,2)}`]];
const isF=h=>/^F\d+\.\d+/.test(txt(h));
const formulas=()=>{
 const list=all('h3',main).filter(isF);if(!list.length)return;
 for(const h of all('h3',main).filter(x=>isF(x)||/^Compare:/.test(txt(x)))){
  const kids=[];for(let n=h.nextElementSibling;n&&!/^H[123]$/.test(n.tagName)&&!/^Sources?:/.test(txt(n));n=n.nextElementSibling)kids.push(n);
  if(!isF(h)){const m=el('div','mix');h.before(m);m.append(h,...kids);h.textContent=txt(h).replace(/^Compare: /,'').replace(/^./,c=>c.toUpperCase());continue}
  const card=el('article','f'),star=/⭐/.test(txt(h)),[,no,name]=txt(h).match(/^(F\d+\.\d+)\s+(.*)$/);h.before(card);
  h.innerHTML='';h.append(name.replace(/⭐/g,'').trim(),el('small','',no));
  const eq=el('div','eq'),rest=el('div','rest'),two=el('div','two'),got={use:[],watch:[],sym:[],ex:[],more:[]};let focus='',lead=true;
  for(const k of kids){
   if(k.tagName=='P'&&lead){let s=k.innerHTML;for(const[a,b]of TEX)s=s.replace(a,()=>b);k.innerHTML=s;eq.append(k);continue}
   lead=false;
   if(k.tagName=='UL'){for(const li of [...k.children]){
     const b=li.firstElementChild,lab=b&&b.tagName=='STRONG'&&li.textContent.trim().startsWith(txt(b))?txt(b).replace(/:$/,''):'';
     const key=/^(Use|Application|Conditions?)$/.test(lab)?'use':/^(Watch out|Trap|Mistake|Not included)$/.test(lab)?'watch':/^(Symbols|Units)$/.test(lab)?'sym':/example/i.test(lab)?'ex':/^Exam focus$/.test(lab)?'focus':'more';
     if(key!='more'){b.remove();li.innerHTML=li.innerHTML.trim().replace(/^[:\s]+/,'');if(key!='ex'||!/practice|mine|my/i.test(lab))li.innerHTML=li.innerHTML.replace(/^[a-z]/,c=>c.toUpperCase())}
     if(lab=='Not included')li.prepend('Not included: ');
     if(key=='focus')focus=li.innerHTML;else if(key=='more')got.more.push(li.outerHTML);
     else got[key].push(`<p>${key=='ex'&&/practice|mine|my/i.test(lab)?'<span class="meta">Practice example.</span> ':''}${li.innerHTML}</p>`)}}
   else if(k.tagName=='TABLE'){if(/^Symbol$/.test(heads(k)[0]||'')){k.classList.add('sym');got.sym.unshift(k.outerHTML)}else rest.append(k)}
   else got.more.push(k.tagName=='P'?`<li>${k.innerHTML}</li>`:`<li>${k.outerHTML}</li>`);
   if(k.parentNode!=rest)k.remove()}
  for(const[k,t]of[['use','Use it when'],['watch','Watch out'],['sym','Symbols and units'],['ex','Example']])if(got[k].length)two.append(el('div','',`<h4>${t}</h4>${got[k].join('')}`));
  rest.append(two);if(got.more.length)rest.append(el('details','more',`<summary>More: derivation, values and shortcuts</summary><ul>${got.more.join('')}</ul>`));
  // L_i in the Markdown is shown as L with a small i below the line
  for(const box of [eq,rest])for(const w=document.createTreeWalker(box,4),list=[];;){const n=w.nextNode();if(n){list.push(n);continue}
   for(const t of list)if(/[A-Za-z]_[A-Za-z0-9]/.test(t.data)&&!t.parentNode.closest('code')){const s=el('span');s.textContent=t.data;s.innerHTML=s.innerHTML.replace(/([A-Za-z])_([A-Za-z0-9]+)/g,'$1<sub>$2</sub>');t.replaceWith(...s.childNodes)}
   break}
  card.append(h);if(focus)card.append(el('p','focus',(/missed/i.test(focus)?'<b>Revise first:</b> ':'<b>Exam focus:</b> ')+focus));
  if(eq.children.length)card.append(eq);card.append(rest);if(star||focus)card.dataset.x=1}
 const bar=el('div','tools',`<input id="fq" type="search" placeholder="Search: steel, mortar, EMD" aria-label="Search formulas"><button class="btn" id="fx" aria-pressed="false">Priority formulas only</button><button class="btn" id="fr" aria-pressed="false">Test my memory</button>`);
 const none=el('p','','No formula matches. Try a shorter word, or turn off “Priority formulas only”.');none.hidden=true;
 $('h2',main).before(bar,none);
 let only=false,rec=false;const fq=$('#fq'),fx=$('#fx'),fb=$('#fr'),cards=all('.f',main);
 const filt=()=>{const q=fq.value.trim().toLowerCase();let n=0;for(const c of cards){const ok=(!only||c.dataset.x)&&(!q||c.textContent.toLowerCase().includes(q));c.hidden=!ok;n+=ok}none.hidden=n>0;
  all('.mix',main).forEach(m=>m.hidden=!!q||only);
  for(const h of all('h2',main)){let any=false,has=false;for(let e=h.nextElementSibling;e&&e.tagName!='H2';e=e.nextElementSibling)if(e.classList.contains('f')){has=true;any||=!e.hidden}h.hidden=has&&!any}
  all('p',main).filter(p=>/^Sources?:/.test(txt(p))).forEach(p=>p.hidden=!!q||only)};
 const paint=()=>{fx.setAttribute('aria-pressed',only);fb.setAttribute('aria-pressed',rec);main.classList.toggle('recall',rec);cards.forEach(c=>{c.classList.remove('open');const e=$('.eq',c);if(e){rec?(e.tabIndex=0,e.setAttribute('role','button')):(e.removeAttribute('tabindex'),e.removeAttribute('role'))}else c.classList.add('open')});filt()};
 fq.oninput=filt;fx.onclick=()=>{only=!only;paint()};fb.onclick=()=>{rec=!rec;paint()};
 const open=e=>{const x=e.target.closest('.eq');if(rec&&x&&(e.type=='click'||e.key=='Enter'||e.key==' ')){e.preventDefault();x.closest('.f').classList.add('open')}};
 main.addEventListener('click',open);main.addEventListener('keydown',open)};
formulas();

/* ---------- test pages: marked paper from the questions table ---------- */
const letter=s=>(s.match(/^[A-D]\b/)||[''])[0];
const why={};
for(const t of all('table',main)){const h=heads(t);const w=h.findIndex(x=>/^(What happened|What to remember)$/.test(x));if(w<0||t.closest('.q'))continue;const r=h.findIndex(x=>/^(Mistake reason|Reason)$/.test(x));for(const c of rows(t)){const n=txt(c[0]);if(/^\d+$/.test(n)&&!why[n])why[n]=[c[w].innerHTML,r>=0?c[r].innerHTML:'']}}
for(const t of all('table',main)){
 const h=heads(t),iq=h.indexOf('Question and options'),ik=h.indexOf('Key'),im=h.indexOf('Mine');if(iq<0||ik<0||im<0)continue;
 const ir=h.indexOf('Result'),iw=h.indexOf('Working'),ic=h.findIndex(x=>/^Clue/.test(x));
 const Q=rows(t).map(c=>{const p=c[iq].innerHTML.split(/<br\s*\/?>/),o=p.slice(1).join(' ').split(/\s·\s(?=[B-D]\.\s)/),k=letter(txt(c[ik])),m=letter(txt(c[im]));
  return{n:txt(c[0]),q:p[0],o,k,m,ok:/✅/.test(txt(c[ir])),clue:/clue/i.test(txt(c[im])),flaw:(txt(c[ir]).match(/\((flawed[^)]*)\)/)||[])[1],w:iw>0?c[iw].innerHTML:'',h:ic>0?c[ic].innerHTML:''}});
 if(!Q.length||Q.some(q=>q.o.length!=4))continue;
 const card=q=>`<article class="q" id="q${q.n}"><h3><span>${q.n}.</span> ${q.q}</h3><ul class="opts">${q.o.map((o,x)=>{const l='ABCD'[x],g=l==q.k,r=!q.ok&&l==q.m;return`<li class="${g?'g':r?'r':''}"><span>${o}</span>${g?`<em>✓ ${q.ok?'Your answer, correct':'Correct answer'}</em>`:r?'<em>✗ Your answer</em>':''}</li>`}).join('')}</ul><div class="why">${!q.ok&&!q.m?'<p>You did not answer this question.</p>':''}${!q.ok&&why[q.n]?`<p><b class="r">Why you missed it, and why ${q.k} is right:</b> ${why[q.n][0]}</p>${why[q.n][1]?`<p><b>Mistake type:</b> ${why[q.n][1]}</p>`:''}`:''}${q.w?`<p><b class="g">Working:</b> ${q.w}</p>`:''}${q.h?`<p><b>Rule:</b> ${q.h}</p>`:''}${q.flaw?`<p><b>Note:</b> ${q.flaw}. See the Mistakes section.</p>`:''}${q.clue?'<p>You used a clue here. Try it once more without the clue.</p>':''}</div></article>`;
 const bad=Q.filter(q=>!q.ok),cl=Q.filter(q=>q.clue),F=[[`Wrong answers (${bad.length})`,bad],...(cl.length?[[`Clue used (${cl.length})`,cl]]:[]),[`Correct (${Q.length-bad.length})`,Q.filter(q=>q.ok)],[`All ${Q.length}`,Q]].filter(f=>f[1].length);
 const box=el('div','paper'),out=el('div'),tools=el('div','tools',F.map(f=>`<button class="btn">${f[0]}</button>`).join('')),tiles=el('div','tiles',Q.map(q=>`<button class="${q.ok?q.clue?'c':'':'x'}" aria-label="Question ${q.n}, ${q.ok?'correct':'wrong'}${q.clue?' with clue':''}">${q.n}</button>`).join(''));
 const key=el('p','key',`<span><i style="background:var(--greenbg)"></i>Correct</span><span><i style="background:var(--red)"></i>Wrong</span>${cl.length?'<span><i style="background:var(--greenbg);box-shadow:inset 0 0 0 2px var(--green)"></i>Correct with clue</span>':''}`);
 const show=(n,go)=>{out.innerHTML=F[n][1].map(card).join('');all('button',tools).forEach((b,x)=>b.setAttribute('aria-pressed',x==n));if(go)$('#q'+go,out).scrollIntoView()};
 all('button',tools).forEach((b,x)=>b.onclick=()=>show(x));all('button',tiles).forEach((b,x)=>b.onclick=()=>show(F.length-1,Q[x].n));
 box.append(tiles,key,tools,out);t.replaceWith(box);show(0);
 // Put the marked paper straight after the score
 const hq=box.previousElementSibling,res=all('h2',main).find(x=>/^(Result|Score)$/.test(txt(x)));
 if(hq&&hq.tagName=='H2'&&res){hq.firstChild.textContent='Marked question paper';let n=res.nextElementSibling;while(n&&n.tagName!='H2')n=n.nextElementSibling;if(n&&n!=hq)n.before(hq,box)}}
/* short-label result tables: colour my answer and the key */
for(const t of all('table',main)){const h=heads(t);if(!h.includes('Key'))continue;const k=h.indexOf('Key');
 for(const c of rows(t))c.forEach((x,n)=>{const s=txt(x);if(/^(✅|❌)/.test(s)&&n>k){const mine=c[n-1];if(n-1>k)mine.classList.add(s[0]=='✅'?'yes':'no');if(s[0]!='✅')c[k].classList.add('yes')}})}

/* ---------- important values: one short card for each row ---------- */
for(const t of all('table',main)){const h=heads(t);if(h[0]!='Value / fact')continue;
 const c=n=>h.findIndex(x=>x.startsWith(n)),box=el('div','vals',rows(t).map(r=>{const g=n=>c(n)<0?'':r[c(n)].innerHTML,m=g('Mnemonic');return`<article><p>${r[0].innerHTML}</p>${/^[–-]?$/.test(m.trim())?'':`<p class="hook">Remember: ${m}</p>`}<p class="meta">${g('Why it matters')}</p><details class="more"><summary>Possible question and source</summary><p>${g('Possible MCQ')}</p><p class="meta">Source: ${g('Source')}. Checked: ${g('Verified')}</p></details></article>`}).join(''));
 const bar=el('div','tools','<input id="vq" type="search" placeholder="Search: brick, tender, plaster" aria-label="Search values">'),none=el('p','','No value matches. Try a shorter word.');none.hidden=true;
 t.replaceWith(bar,none,box);$('input',bar).oninput=e=>{const q=e.target.value.trim().toLowerCase();let n=0;for(const a of box.children){a.hidden=q&&!a.textContent.toLowerCase().includes(q);n+=!a.hidden}none.hidden=n>0}}

/* ---------- code book: highlight asked and important codes, and a filter ---------- */
{const T=all('table',main).filter(t=>heads(t)[0]=='Mark'&&heads(t)[1]=='Code');
 if(T.length){const R=T.flatMap(rows).map(c=>c[0].parentNode),lv=r=>/🔥/.test(txt(r.cells[0]))?2:/⭐/.test(txt(r.cells[0]))?1:0;
  R.forEach(r=>{const l=lv(r);if(l)r.classList.add(l>1?'asked':'imp')});
  const bar=el('div','tools','<input type="search" placeholder="Search: cement, slump, brick, 456" aria-label="Search codes"><button class="btn" aria-pressed="true">All codes</button><button class="btn" aria-pressed="false">🔥 Asked only</button><button class="btn" aria-pressed="false">🔥 and ⭐</button>'),none=el('p','','No code matches. Try a shorter word, or press “All codes”.'),min=[0,2,1],bs=all('button',bar);none.hidden=true;let m=0;
  const f=()=>{const q=$('input',bar).value.trim().toLowerCase();let n=0;R.forEach(r=>{r.hidden=lv(r)<m||!!q&&!r.textContent.toLowerCase().includes(q);n+=!r.hidden});none.hidden=n>0;
   T.forEach(t=>{const e=rows(t).every(c=>c[0].parentNode.hidden);t.hidden=e;let h=(t.closest('.tw')||t).previousElementSibling;if(h&&h.tagName=='H3')h.hidden=e})};
  bs.forEach((b,x)=>b.onclick=()=>{m=min[x];bs.forEach((o,y)=>o.setAttribute('aria-pressed',x==y));f()});$('input',bar).oninput=f;
  const h=all('h2',main).find(x=>/^Unit \d/.test(txt(x)));h.before(bar,none)}}

/* ---------- tables: scroll box, or stacked rows on a phone ---------- */
for(const t of all('table',main)){const h=heads(t);
 if(h.length>3||(h.length==3&&rows(t).some(r=>r.some(c=>txt(c).length>45)))){if(h.some(Boolean)&&!t.classList.contains('sym')&&!t.closest('.mix')){t.classList.add('stack');if(rows(t).length==1)t.classList.add('one');rows(t).forEach(r=>r.forEach((c,n)=>{if(h[n])c.dataset.l=h[n]}))}}
 const w=el('div','tw');t.before(w);w.append(t)}

/* ---------- brick drawing, projected to scale from real dimensions in mm ---------- */
for(const f of all('[data-brick]',main)){
 const B=[['Modular brick',190,90,90,0,'Actual size of a standard modular brick, 190 × 90 × 90 mm (19 × 9 × 9 cm). Drawn to scale. Dashed lines are the hidden edges.'],['With mortar',200,100,100,1,'Nominal size, 200 × 100 × 100 mm (20 × 10 × 10 cm). The outer box is the brick plus a 10 mm mortar joint in each direction.'],['Brick tile',190,90,40,0,'Actual size of a modular brick tile, 190 × 90 × 40 mm (19 × 9 × 4 cm). Same length and breadth as the brick, but thinner.']];
 const tools=el('div','tools',B.map(b=>`<button class="btn">${b[0]}</button>`).join('')),art=el('div','brick'),cap=el('figcaption');f.replaceChildren(tools,art,cap);
 const draw=n=>{const[,L,W,H,nom,c]=B[n],s=1.75,q=Math.cos(Math.PI/6),p=(x,y,z)=>[205+(x-y)*q*s,348-((x+y)*.5+z)*s],P=a=>a.map(v=>p(...v).map(k=>k.toFixed(1)).join()).join(' ');
  const cuboid=(o,l,w,h,solid)=>{const a=o,b=o+l,e=o+w,t=o+h,poly=(v,z)=>`<polygon points="${P(v)}" style="fill:${z};stroke:var(--blue);stroke-width:2.5;stroke-linejoin:round"/>`,F=solid?['light-dark(#e9a184,#8a4a34)','light-dark(#cf7d5e,#6f3827)','light-dark(#f3bca5,#a25c43)']:['none','none','none'];
   return poly([[a,a,o],[b,a,o],[b,a,t],[a,a,t]],F[0])+poly([[a,a,o],[a,e,o],[a,e,t],[a,a,t]],F[1])+poly([[a,a,t],[b,a,t],[b,e,t],[a,e,t]],F[2])+`<path d="M${P([[a,e,o]])}L${P([[b,e,o]])}L${P([[b,a,o]])}M${P([[b,e,o]])}L${P([[b,e,t]])}" fill="none" stroke="var(--blue)" stroke-width="1.6" stroke-dasharray="6 5"/>`};
  const dim=(a,b,[dx,dy],[n1,n2],tx,ty,anc)=>{const[x1,y1]=p(...a),[x2,y2]=p(...b),X=x1+dx,Y=y1+dy,U=x2+dx,V=y2+dy,g=Math.atan2(V-Y,U-X),ar=(x,y,r)=>`<path d="M${x} ${y}L${x+11*Math.cos(r+.4)} ${y+11*Math.sin(r+.4)}L${x+11*Math.cos(r-.4)} ${y+11*Math.sin(r-.4)}Z" fill="var(--ink)"/>`,mx=(X+U)/2+tx;
   return`<path d="M${x1+dx*.2} ${y1+dy*.2}L${x1+dx*1.2} ${y1+dy*1.2}M${x2+dx*.2} ${y2+dy*.2}L${x2+dx*1.2} ${y2+dy*1.2}M${X} ${Y}L${U} ${V}" stroke="var(--ink)" stroke-width="1.4"/>${ar(X,Y,g)}${ar(U,V,g+Math.PI)}<text x="${mx}" y="${(Y+V)/2+ty}" text-anchor="${anc}" font-size="20"><tspan font-weight="700">${n1}</tspan><tspan x="${mx}" dy="1.12em">${n2}</tspan></text>`};
  const g=(nom?cuboid(5,190,90,90,1)+cuboid(0,200,100,100,0):cuboid(0,L,W,H,1))+dim([0,0,0],[L,0,0],[17,29],['Length (L)',L+' mm'],16,18,'start')+dim([0,0,0],[0,W,0],[-17,29],['Breadth (B)',W+' mm'],-14,18,'end')+dim([L,0,0],[L,0,H],[34,0],['Height (H)',H+' mm'],14,-3,'start'),top=p(L,W,H)[1]-14;
  art.innerHTML=`<svg viewBox="-70 ${top.toFixed(0)} 780 ${(425-top).toFixed(0)}" role="img" aria-label="${c}">${g}</svg>`;cap.textContent=c;all('button',tools).forEach((b,x)=>b.setAttribute('aria-pressed',x==n))};
 all('button',tools).forEach((b,x)=>b.onclick=()=>draw(x));draw(0)}

/* ---------- home: read the trackers, so this page never needs its own copy ---------- */
const page=async u=>new DOMParser().parseFromString(await(await fetch(base+u)).text(),'text/html');
const find=(d,...need)=>all('table',d).find(t=>need.every(n=>heads(t).some(h=>h.startsWith(n))));
const fmt=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-IN',{day:'numeric',month:'short'})};
const relink=(h,dir)=>{const d=el('div','',h);all('a',d).forEach(a=>{const u=a.getAttribute('href');if(u&&!/^(https?:|\/|#)/.test(u))a.href=new URL(u,location.origin+base+dir).href});return d.innerHTML};
const due=$('#due');
if(due){
 const n=new Date(),iso=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;
 $('#due-h').textContent='Due on '+n.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
 page('12_Revision_Tracker/Revision_Tracker.html').then(d=>{const t=find(d,'Topic ID','Day 1','Day 30'),h=heads(t),steps={'Day 1':'recall without notes','Day 3':'practice','Day 7':'revision and MCQs','Day 30':'retention test'},out=[];
  for(const c of rows(t)){let last=null;for(const k in steps){const s=txt(c[h.findIndex(x=>x.startsWith(k))]),m=s.match(/\d{4}-\d\d-\d\d/);if(/✅|✔|done on/i.test(s)||!m)continue;if(m[0]<=iso)last=[k,m[0]]}if(last)out.push([txt(c[0]),relink(c[1].innerHTML,'12_Revision_Tracker/'),...last])}
  out.sort((a,b)=>b[3].localeCompare(a[3]));const li=o=>`<li>${o[1]}<br><span class="meta">Topic ${o[0]}. ${o[2]} ${steps[o[2]]}, ${o[3]==iso?'due today':'due from '+fmt(o[3])}.</span></li>`;
  due.innerHTML=out.length?`<ol>${out.slice(0,4).map(li).join('')}</ol>${out.length>4?`<details class="more"><summary>${out.length-4} older items not ticked yet</summary><ol start="5">${out.slice(4).map(li).join('')}</ol></details>`:''}`:'<p>Nothing is due today.</p>'}).catch(()=>{});
 page('10_Progress_Reports/Progress_Tracker.html').then(d=>{const t=find(d,'Date','Test type','Accuracy');
  const b=rows(t).map(c=>[txt(c[0]),relink(c[1].innerHTML.replace(/\([^()<]*\)\s*$/,''),'10_Progress_Reports/'),parseFloat(txt(c[3]))]).filter(x=>x[2]).slice(-6);
  $('#hist').innerHTML=`<div class="bars">${b.map(x=>`<div><span>${fmt(x[0])}, ${x[1]}</span><i style="width:${x[2]}%"></i><b>${x[2]}%</b></div>`).join('')}</div>`;
  const r=all('tr',d).map(x=>[...x.cells].map(txt)).filter(c=>c.length==3&&/^⚠️ Open/.test(c[2]));
  if(r.length)$('#weak').innerHTML=`<ul>${r.map(c=>`<li><b>${c[0].replace(/[<>&]/g,'')}</b></li>`).join('')}</ul>`}).catch(()=>{})}

/* ---------- list of sections beside the page ---------- */
{const hs=all('h2',main).filter(h=>h.id&&!h.closest('.today')&&!/^(change record)$/i.test(txt(h)));
 if(hs.length>2&&!due){$('#toc').innerHTML='';for(const h of hs){const li=el('li'),a=el('a');a.href='#'+h.id;a.textContent=txt(h).replace(/[⭐⚠️📥]/gu,'').replace(/^\d+[a-z]?\.\s+(?=\D)/,'').trim();li.append(a);$('#toc').append(li)}
  $('#side').hidden=false;$('.page').classList.add('toc');if(matchMedia('(max-width:900px)').matches)$('#side details').open=false;
  const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)all('#toc a').forEach(a=>a.classList.toggle('on',a.hash=='#'+e.target.id))},{rootMargin:'-80px 0px -70% 0px'});hs.forEach(h=>io.observe(h))}}
/* Cards moved after load, so go to the linked heading again */
if(location.hash){const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t)requestAnimationFrame(()=>t.scrollIntoView())}
}
