{
const works=[
 {n:"NieR 練習ツール",d:"Practice Table と YASM をひとつにまとめた練習用ツール。位置の保存と呼び出し、フラグの操作を一画面で。",t:["Rust","egui"],m:"cup",u:"https://github.com/alice3589/nier-practice-rs"},
 {n:"DEVOUR Speedrun タイマー",d:"ゲームに DLL を読み込ませて、ロードを除いた時間を計るタイマー。MelonLoader なしで動く。",t:["C++","DLL"],m:"timer",u:"https://github.com/alice3589/devour-speedrun-timer-native"},
 {n:"LoL レーン主導権判定",d:"試合中のデータから、どちらのレーンが優勢かをひと目で出すデスクトップアプリ。",t:["Rust","egui"],m:"bars",u:"https://github.com/alice3589/lol-lane-priority"},
 {n:"魔王討伐 RPG パック",d:"Minecraft 1.20.1 Forge の mod 構成を、公式ランチャーにワンクリックで入れるインストーラー。",t:["Minecraft","Forge"],m:"blocks",u:"https://github.com/alice3589/mc-maou-rpg-pack"},
 {n:"午前四時の街",d:"夜明け前の街で、少ない手持ちをやりくりして進めるリソース管理ノベルゲーム。",t:["Rust","Wasm"],m:"moon"},
 {n:"ENDER LILIES TAS",d:"入力をフレーム単位で記録・再生する TAS ツール。スロット保存と読み取り専用モードつき。",t:["C++","TAS"],m:"frames"},
 {n:"言霊の魔法陣",d:"打った言葉から、毎回ちがう魔法陣をその場で描く。1枚の HTML で動く WebGL2 作品。",t:["WebGL2"],m:"circle"},
 {n:"osu!taiko 譜面自動生成",d:"曲を解析して BPM とオフセットを割り出し、太鼓の譜面を作って .osz に書き出す。",t:["Python","librosa"],m:"wave"}
];
const W="#fff",D="#3a3b40";
const plus=(x,y,s)=>`<path d="M${x-s} ${y}H${x+s}M${x} ${y-s}V${y+s}" stroke="${W}" stroke-width="${s*.55}" stroke-linecap="round"/>`;
const marks={
 cup:`<rect x="146" y="10" width="26" height="52" rx="8" fill="${D}"/><circle cx="160" cy="92" r="40" fill="${D}"/><circle class="pulse" cx="160" cy="92" r="26" fill="#5a5b60" stroke="${W}" stroke-width="5"/>`,
 timer:`<circle cx="160" cy="80" r="44" fill="none" stroke="${D}" stroke-width="12"/><path class="spin" d="M160 36A44 44 0 0 1 200 98" fill="none" stroke="${W}" stroke-width="12" stroke-linecap="round"/><rect x="150" y="20" width="20" height="10" rx="4" fill="${D}"/>`,
 bars:[30,62,44,84,56].map((h,i)=>`<rect class="eq" style="animation-delay:-${(i*.37).toFixed(2)}s" x="${104+i*24}" y="${124-h}" width="16" height="${h}" rx="6" fill="${i==3?W:D}"/>`).join(''),
 blocks:[[0,0],[1,0],[0,1],[1,1],[2,1],[1,2]].map(([a,b],i)=>`<rect${i==4?' class="hop"':''} x="${118+a*30}" y="${36+b*30}" width="26" height="26" rx="4" fill="${i==4?W:D}"/>`).join(''),
 moon:`<circle cx="160" cy="76" r="40" fill="${W}"/><circle cx="178" cy="64" r="36" fill="var(--slate)"/>`+[[214,40,3],[226,70,2.2],[110,44,2.6]].map(([x,y,r],i)=>`<circle class="tw" style="animation-delay:-${i*.5}s" cx="${x}" cy="${y}" r="${r}" fill="${W}"/>`).join('')+[0,1,2,3].map(i=>`<rect x="${112+i*26}" y="${120-(i%2)*14}" width="18" height="${(i%2)*14+20}" fill="${D}"/>`).join(''),
 frames:[0,1,2,3,4,5].map(i=>`<rect class="fr" style="animation-delay:${(i*.3).toFixed(1)}s" x="${94+i*22}" y="56" width="16" height="44" rx="4" fill="${i==3?W:D}"/>`).join('')+`<path d="M90 112H230" stroke="${D}" stroke-width="4" stroke-linecap="round"/>`,
 circle:`<circle cx="160" cy="80" r="50" fill="none" stroke="${W}" stroke-width="4"/><circle cx="160" cy="80" r="38" fill="none" stroke="${D}" stroke-width="3"/>`+`<path d="${[0,1,2,3,4,5,6].map(i=>{const a=i*4*Math.PI/7-Math.PI/2;return(i?'L':'M')+(160+38*Math.cos(a)).toFixed(1)+' '+(80+38*Math.sin(a)).toFixed(1)}).join('')}Z" class="spin slow" fill="none" stroke="${D}" stroke-width="3"/>`,
 wave:Array.from({length:13},(_,i)=>{const h=10+Math.abs(Math.sin(i*1.3))*56;return`<rect class="eq c" style="animation-delay:-${(i*.23).toFixed(2)}s" x="${88+i*12}" y="${80-h/2}" width="7" height="${h}" rx="3.5" fill="${i%4==1?W:D}"/>`}).join('')
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.getElementById('grid').innerHTML=works.map((w,i)=>`<li class="w">
<svg viewBox="0 0 320 150" aria-hidden="true">${marks[w.m]}${plus(48+(i%3)*14,40,9)}${plus(270,112-(i%2)*30,7)}<circle cx="64" cy="118" r="5" fill="${W}"/><circle cx="286" cy="34" r="3.5" fill="${W}"/></svg>
<div class="b"><h3>${esc(w.n)}</h3><p>${esc(w.d)}</p>
<div class="t">${w.t.map(x=>`<span class="en">${esc(x)}</span>`).join('<span aria-hidden="true">/</span>')}</div>
${w.u?`<a class="go" href="${esc(w.u)}">GitHub で見る</a>`:`<span class="lock">非公開</span>`}</div></li>`).join('');

const drawSky=sky=>{
 let seed=+sky.dataset.seed;const r=()=>(seed=seed*16807%2147483647)/2147483647;
 const w=sky.clientWidth,h=sky.clientHeight,o=sky.getBoundingClientRect(),N=+sky.dataset.n;
 const keep=[...sky.parentElement.querySelectorAll(sky.dataset.keep)].map(e=>{const b=e.getBoundingClientRect();return[b.left-o.left-18,b.top-o.top-18,b.right-o.left+18,b.bottom-o.top+18]});
 let g='',n=0,tries=0;
 while(n<N&&tries++<400){
  const x=r()*w,y=r()*h,k=r();
  if(keep.some(([a,b,c,d])=>x>a&&x<c&&y>b&&y<d))continue;
  n++;
  g+=`<g style="animation-delay:${(-r()*9).toFixed(1)}s" opacity="${(.45+k*.5).toFixed(2)}">${(k>.6?plus(x,y,6+k*10):`<circle cx="${x}" cy="${y}" r="${2+k*7}" fill="#fff"/>`).replace(/^<(\w+)/,`<$1 style="animation-delay:${(-r()*3.2).toFixed(1)}s"`)}</g>`;
 }
 sky.innerHTML=g;
};
const skyRo=new ResizeObserver(es=>es.forEach(e=>drawSky(e.target)));
document.querySelectorAll('.sky').forEach(sk=>skyRo.observe(sk));
document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(!a)return;const el=document.getElementById(a.getAttribute('href').slice(1));if(!el)return;ev.preventDefault();
 el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');el.focus({preventScroll:true});});
document.querySelectorAll('.chips li').forEach((li,i)=>li.style.animationDelay=(.6+i*.07).toFixed(2)+'s');
const tm=document.getElementById('tm'),tms=document.getElementById('tms'),END=433900;
const dg=t=>[...t].map(c=>/\d/.test(c)?`<span class="dg">${c}</span>`:c).join('');
const show=ms=>{const m=Math.floor(ms/60000),sec=Math.floor(ms/1000)%60;tm.innerHTML=dg(String(m)+':'+String(sec).padStart(2,'0'));tms.innerHTML='.'+dg(String(Math.floor(ms%1000/10)).padStart(2,'0'))};
show(END);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!calm&&matchMedia('(hover:hover)').matches&&document.getAnimations){
 const sm=p=>p*p*(3-2*p);
 const setRate=(c,v)=>{c._rate=v;c.querySelector('svg').getAnimations({subtree:true}).forEach(a=>a.playbackRate=v)};
 const ramp=(c,to)=>{cancelAnimationFrame(c._raf);const from=c._rate,t0=performance.now(),D=to?450:1100;
  const st=now=>{const k=Math.min(1,(now-t0)/D);setRate(c,from+(to-from)*sm(k));if(k<1)c._raf=requestAnimationFrame(st)};c._raf=requestAnimationFrame(st)};
 document.querySelectorAll('.w').forEach(c=>{setRate(c,0);
  c.addEventListener('pointerenter',()=>ramp(c,1));c.addEventListener('pointerleave',()=>{if(!c.contains(document.activeElement))ramp(c,0)});
  c.addEventListener('focusin',()=>ramp(c,1));c.addEventListener('focusout',()=>{if(!c.matches(':hover'))ramp(c,0)})});
}
const hero=document.querySelector('.hero'),cup=document.querySelector('.cup'),heroSky=hero.querySelector('.sky');
const nm=document.querySelector('.name');nm.setAttribute('aria-label',nm.textContent);
nm.innerHTML=[...nm.textContent].map((c,i)=>`<span class="ch" aria-hidden="true" style="--i:${i}">${c}</span>`).join('');
const notes=document.createElement('span');notes.className='notes';notes.setAttribute('aria-hidden','true');
notes.innerHTML=[0,1,2,3].map(i=>`<svg class="nt" style="--d:${(i*1.2).toFixed(1)}s;--x:${[70,30,100,50][i]}px;--r:${[14,-10,22,4][i]}deg" viewBox="0 0 ${i%2?34:24} 32">${i%2?'<ellipse cx="7" cy="26" rx="6.5" ry="5" transform="rotate(-20 7 26)"/><ellipse cx="26" cy="22" rx="6.5" ry="5" transform="rotate(-20 26 22)"/><rect x="11" y="6" width="2.6" height="20"/><rect x="30" y="2" width="2.6" height="20"/><path d="M11 6L32.6 2V6.8L11 10.8z"/>':'<ellipse cx="8" cy="26" rx="7" ry="5.2" transform="rotate(-20 8 26)"/><rect x="12.6" y="3" width="2.6" height="23"/><path d="M15.2 3c1.5 5 8 6.5 6.5 14-1-4.5-3.8-5.5-6.5-6.5z"/>'}</svg>`).join('');
cup.append(notes);
const spark=(host,x,y,dx,dy,dur,cls)=>{const sp=document.createElement('i');sp.className=(Math.random()<.4?'spark dot':'spark')+(cls?' '+cls:'');sp.style.left=x+'px';sp.style.top=y+'px';host.append(sp);
 sp.animate([{transform:'translate(-50%,-50%) scale(1) rotate(0deg)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(0) rotate(90deg)`,opacity:0}],{duration:dur,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>sp.remove()};
const done=()=>{if(calm)return;const t=tm.parentElement,rt=document.getElementById('rta'),a=t.getBoundingClientRect(),b=rt.getBoundingClientRect();
 t.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:520,easing:'ease-out'});
 for(let i=0;i<14;i++){const ang=i/14*Math.PI*2,d=60+Math.random()*70;spark(rt,a.left-b.left+a.width*.5,a.top-b.top+a.height*.5,Math.cos(ang)*d*1.6,Math.sin(ang)*d,900+Math.random()*400)}};
if(!calm){
 nm.addEventListener('pointerenter',()=>nm.querySelectorAll('.ch').forEach((c,i)=>c.animate([{transform:'none'},{transform:'translateY(-.16em)'},{transform:'none'}],{duration:520,delay:i*45,easing:'ease-in-out'})));
 document.querySelectorAll('.btn').forEach(bt=>bt.addEventListener('pointerdown',e=>{const r=bt.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,rp=document.createElement('i');rp.className='rip';rp.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;bt.append(rp);
  rp.animate([{transform:'scale(0)',opacity:.35},{transform:'scale(1)',opacity:0}],{duration:650,easing:'ease-out'}).onfinish=()=>rp.remove()}));
 if(matchMedia('(pointer:fine)').matches){
  let tx=0,ty=0,cx=0,cy=0,raf=0,ease=.08,back=0;
  const loop=()=>{cx+=(tx-cx)*ease;cy+=(ty-cy)*ease;heroSky.style.translate=`${(-cx*26).toFixed(1)}px ${(-cy*26).toFixed(1)}px`;cup.style.translate=`${(cx*12).toFixed(1)}px ${(cy*12).toFixed(1)}px`;raf=Math.abs(tx-cx)+Math.abs(ty-cy)>.0005?requestAnimationFrame(loop):0};
  hero.addEventListener('pointermove',e=>{cancelAnimationFrame(back);back=0;const b=hero.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5;ease=.08;if(!raf)raf=requestAnimationFrame(loop)});
  const release=()=>{cancelAnimationFrame(back);const fx=tx,fy=ty,t0=performance.now(),D=7000;
   const st=now=>{const k=Math.min(1,(now-t0)/D),e=(1-Math.cos(Math.PI*k))/2;tx=fx*(1-e);ty=fy*(1-e);if(!raf)raf=requestAnimationFrame(loop);back=k<1?requestAnimationFrame(st):0};back=requestAnimationFrame(st)};
  hero.addEventListener('pointerleave',release);document.documentElement.addEventListener('mouseleave',release);
  
 }
 if('IntersectionObserver' in window){
  const revIo=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;revIo.unobserve(el);el.classList.add('on');setTimeout(()=>{el.classList.remove('rv','on');el.style.transitionDelay=''},1500)}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});
  [...document.querySelectorAll('main h2,main .lead,.grid .w,.rta .in>*,.tools li,footer .in>*')].filter(el=>el.getBoundingClientRect().top>innerHeight*.9).forEach(el=>{
   const k=[...el.parentElement.children].indexOf(el);el.style.transitionDelay=(el.matches('.w')?(k%4)*90:el.matches('.tools li')?k*70:el.matches('.lead')?80:k*120)+'ms';el.classList.add('rv');revIo.observe(el)});
 }
}

if(!calm&&'IntersectionObserver' in window){
 const timeIo=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;timeIo.disconnect();const t0=performance.now(),dur=1800;
  const step=now=>{const p=Math.min(1,(now-t0)/dur),e=1-(1-p)**4;show(p<1?Math.floor(END*e):END);if(p<1)requestAnimationFrame(step);else done()};requestAnimationFrame(step)},{threshold:.5});
 timeIo.observe(tm);
}

/* the quote: a thread binds it, a click unties it */
const quote=document.querySelector('.quote'),qt=quote.querySelector('.qt'),qbox=quote.querySelector('.qbox'),thr=quote.querySelector('.thread'),untie=document.getElementById('untie');
let qn=0;qt.querySelectorAll('span').forEach(sp=>{sp.innerHTML=[...sp.textContent].map(c=>`<i class="qc" style="--i:${qn++}">${c}</i>`).join('')});
qt.setAttribute('aria-label',qt.textContent);
let qstate='init',kx=0,ky=0;
const offs=(mode,anim)=>thr.querySelectorAll('path').forEach(p=>{const L=+p.dataset.l;p.style.transition=anim?'':'none';p.style.strokeDashoffset=mode==='show'?0:mode==='end'?L:-L});
const geo=()=>{
 const lines=[];
 qt.querySelectorAll('.qc').forEach(c=>{const x=c.offsetLeft,y=c.offsetTop,w=c.offsetWidth,h=c.offsetHeight;let L=lines.find(l=>Math.abs(l.t-y)<h*.5);if(!L)lines.push(L={t:y,h,l:x,r:x+w});L.l=Math.min(L.l,x);L.r=Math.max(L.r,x+w)});
 const pts=[];
 lines.forEach(L=>{const mid=L.t+L.h*.52,R=L.h*.46,x0=L.l-10,W=Math.min(L.r-L.l+20,qbox.clientWidth-x0-14),turns=Math.max(3,Math.round(W/(L.h*1.2))),N=turns*28;
  for(let k=0;k<=N;k++){const t=k/N,a=Math.PI*2*turns*t+Math.PI/2;pts.push({x:x0+t*W+Math.sin(a)*L.h*.14,y:mid+Math.cos(a)*R,f:Math.sin(a)>0,j:k===0&&pts.length>0})}});
 let fr='',bk='',lf=-2,lb=-2;
 for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],front=b.j?false:a.f;const P=q=>`${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
  if(front){fr+=(lf===i?'':`M${P(a)}`)+`L${P(b)}`;lf=i+1}else{bk+=(lb===i?'':`M${P(a)}`)+`L${P(b)}`;lb=i+1}}
 const e=pts[pts.length-1];kx=e.x;ky=e.y;
 thr.innerHTML=`<path class="back" d="${bk}"/><path class="front" d="${fr}"/><g class="knot"><circle cx="${(kx+3).toFixed(1)}" cy="${ky.toFixed(1)}" r="4.5"/><path d="M${(kx+4).toFixed(1)} ${(ky+4).toFixed(1)}q4 12 -3 22M${(kx+9).toFixed(1)} ${(ky+3).toFixed(1)}q10 9 7 21"/></g>`;
 thr.querySelectorAll('path').forEach(p=>{const L=p.getTotalLength()+1;p.dataset.l=L;p.style.strokeDasharray=`${L} ${L}`});
 offs(qstate==='tied'?'show':qstate==='free'?'start':'end',false);
};
const tieQ=anim=>{qstate='tied';quote.classList.add('bound');quote.classList.remove('free');offs('end',false);thr.getBoundingClientRect();requestAnimationFrame(()=>offs('show',anim));untie.textContent='糸をほどく';untie.setAttribute('aria-pressed','false')};
const freeQ=()=>{qstate='free';quote.classList.remove('bound');quote.classList.add('free');offs('start',!calm);untie.textContent='もう一度むすぶ';untie.setAttribute('aria-pressed','true');
 if(calm)return;const qb=quote.getBoundingClientRect(),bb=qbox.getBoundingClientRect(),ox=bb.left-qb.left+kx,oy=bb.top-qb.top+ky;
 setTimeout(()=>{for(let i=0;i<12;i++){const ang=-Math.PI*(.1+.8*Math.random()),d=50+Math.random()*90;spark(quote,ox,oy,Math.cos(ang)*d,Math.sin(ang)*d,1000+Math.random()*500,'ink')}},1300)};
qbox.addEventListener('click',()=>qstate==='tied'?freeQ():tieQ(!calm));
const qRo=new ResizeObserver(geo);qRo.observe(qt);
if(document.fonts)document.fonts.ready.then(geo);
if(!calm&&'IntersectionObserver' in window){
 qt.classList.add('wait');
 const qtIo=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;qtIo.disconnect();qt.classList.remove('wait');setTimeout(()=>{if(qstate==='init')tieQ(true)},900+qn*55)},{threshold:.6});
 qtIo.observe(qt);
}else tieQ(false);
}
