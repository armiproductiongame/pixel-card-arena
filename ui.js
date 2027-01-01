// UI Kit 16-bit: ไอคอนพิกเซล · เทมเพลตการ์ด · สนามใหม่ · Cast Showcase · ประวัติแอ็กชัน · การ์ดซ้ำสูงสุด 2
(()=>{
// ---------- ข้อมูลการ์ดจาก data/cards.js ----------
if(window.CARDS)for(const x of [...CARDS.m,...CARDS.s]){const c=BY[x.id];if(c)Object.assign(c,x);else{const o={...x,t:x.id[0]=='s'?'s':'m'};(o.t=='m'?M:S).push(o);ALL.push(o);BY[o.id]=o}}
// ---------- รูปการ์ดเต็มใบ (assets/cardart) โหลดเมื่อจำเป็น ----------
const EL=[[/เพลิง|อัคคี|ไฟ|สุริย|โลกันต์|นรก/,'fire'],[/น้ำแข็ง|หิมะ|ธารา|สมุทร|น้ำ/,'ice'],[/สายฟ้า|พายุ|วายุ/,'storm'],[/พิษ|ป่า|ฟื้น/,'nature'],[/เงา|มืด|มรณะ|อเวจี|มาร|เลือด|คำสาป/,'dark']];
window.cardElem=c=>(EL.find(e=>e[0].test(c.n))||[0,'arcane'])[1];
const WHERE={},OLD={};for(const f in window.CARDART||{})CARDART[f].forEach((k,i)=>{if(!k)return;if(WHERE[k])OLD[k]=WHERE[k];WHERE[k]=[f,i]});
const SH={},EXT=['jpg','png','jpeg','webp'];
const lay=(f,i)=>{const r=(window.CARDLAY||{})[f];if(!r)return[];const v=r[i>4?1:0];return['--nc','--tc','--sc','--pt','--ph'].map((k,j)=>[k,v[j]])};
const paint=(el,f,i)=>{el.classList.add('full');el.classList.remove('loading');el.style.setProperty('background-image',`url("${SH[f].url}")`,'important');el.style.setProperty('background-position',`${i%5*25}% ${i>4?100:0}%`,'important');lay(f,i).forEach(([k,v])=>el.style.setProperty(k,v));el.removeAttribute('data-cf')};
const each=(f,fn)=>document.querySelectorAll(`[data-cf^="${f}|"]`).forEach(fn);
const need=(f,done)=>{let s=SH[f];if(s){done&&(s.url||s.fail?done():s.q.push(done));return}s=SH[f]={q:done?[done]:[]};
 const end=()=>s.q.splice(0).forEach(x=>x());
 const go=k=>{if(k>=EXT.length){s.fail=1;each(f,el=>{const a=el.dataset.alt;if(a){el.removeAttribute('data-alt');el.dataset.cf=a;return hydrate(el)}el.classList.remove('full','loading');el.removeAttribute('data-cf')});return end()}
  const im=new Image(),url=`assets/cardart/${f}.${EXT[k]}`;im.onload=()=>{s.url=url;each(f,el=>paint(el,f,+el.dataset.cf.split('|')[1]));end()};im.onerror=()=>go(k+1);im.src=url};go(0)};
window.hydrate=root=>{const l=root.querySelectorAll?[...root.querySelectorAll('[data-cf]')]:[];if(root.matches&&root.matches('[data-cf]'))l.push(root);l.forEach(el=>{const[f,i]=el.dataset.cf.split('|');SH[f]&&SH[f].url?paint(el,f,+i):need(f)})};
// เวทชนิดเดียวกันแต่ไม่มีรูปธาตุนั้น ใช้รูปของชนิดเดียวกันธาตุอื่น · รูปใหม่ที่ยังไม่อัปโหลดจะถอยไปใช้รูปเดิม
const spellArt=c=>{const k='s:'+cardElem(c)+':'+c.k;let w=WHERE[k];if(!w){const a=Object.keys(WHERE).find(x=>x.startsWith('s:')&&x.endsWith(':'+c.k));return a&&WHERE[a]}if(SH[w[0]]&&SH[w[0]].fail&&OLD[k])w=OLD[k];return w};
const where=(c,lv)=>c.t=='m'?WHERE[lv>1?c.id+'@'+lv:c.id]||WHERE[c.id]:spellArt(c);
window.artOf=(c,lv)=>{const w=where(c,lv);if(!w)return{cls:'',attr:''};const[f,i]=w,s=SH[f];if(s&&s.fail)return{cls:'',attr:''};
 return s&&s.url?{cls:'full',attr:`style="background-image:url('${s.url}')!important;background-position:${i%5*25}% ${i>4?100:0}%!important;${lay(f,i).map(([k,v])=>k+':'+v).join(';')}"`}:{cls:'full loading',attr:`data-cf="${f}|${i}"${c.t=='s'&&OLD['s:'+cardElem(c)+':'+c.k]?` data-alt="${OLD['s:'+cardElem(c)+':'+c.k].join('|')}"`:''}`}};
// โหลดรูปล่วงหน้าทีละไฟล์ ใบที่กำลังจะได้ใช้ก่อน
const queue=[];let busy=0;const pump=()=>{if(busy||!queue.length)return;busy=1;need(queue.shift(),()=>{busy=0;setTimeout(pump,60)})};
window.preload=(ids,first)=>{const fs=[];ids.forEach(id=>{const c=BY[id];if(c)[1,2,3,4].forEach(l=>{const w=where(c,l);if(w&&!SH[w[0]]&&!fs.includes(w[0]))fs.push(w[0])})});
 if(first)fs.forEach(f=>need(f));else{queue.push(...fs.filter(f=>!queue.includes(f)));pump()}};
// ---------- ไอคอนพิกเซล 8x8 ----------
const ic=(rows,pal)=>{let o='';rows.forEach((r,y)=>[...r].forEach((v,x)=>{if(pal[v])o+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[v]}"/>`}));return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges">${o}</svg>`)};
const P={k:'#1a0d08',w:'#f4f0e0',s:'#9fb2c8',g:'#ffcf4a',o:'#b9761d',r:'#e5483a',d:'#8c1d18',b:'#4aa8ff',n:'#1d5fb4',p:'#d45cff',v:'#6c2596',t:'#8a5a30'};
const IC={sword:ic(['......ww','.....wsw','....wsw.','g..wsw..','.ggsw...','..gg....','.tggg...','tt..g...'],P),
shield:ic(['oooooooo','obbbgggo','obbbgggo','obbbgggo','ogggbbbo','.oggbbo.','..ogbo..','...oo...'],P),
heart:ic(['.rr..rr.','rwrrrrrr','rrrrrrrr','rrrrrrrd','.rrrrrd.','..rrrd..','...rd...','........'],P),
mana:ic(['...bb...','...bb...','..bbbb..','.bwbbbb.','bwbbbbbn','bbbbbbbn','.bbbbnn.','..nnnn..'],P),
coin:ic(['..oooo..','.oggggo.','oggwoggo','oggooggo','oggooggo','oggooggo','.oggggo.','..oooo..'],P),
gem:ic(['........','.pppppp.','pwppppvp','.pppppv.','..pppv..','...pv...','........','........'],P),
skull:ic(['.wwwwww.','wwwwwwww','wkkwwkkw','wkkwwkkw','wwwkkwww','.wwwwww.','.wkwkww.','........'],P),
cards:ic(['..oooo..','..obbo..','ooooobo.','ogggobo.','ogwgobo.','ogggooo.','ogggo...','ooooo...'],P),
chest:ic(['.oooooo.','otttttto','otttttto','oggggggo','ottgwtto','ottggtto','otttttto','oooooooo'],P),
book:ic(['dddddd..','drrrrdw.','drggrdw.','drrrrdw.','drggrdw.','drrrrdw.','dddddd..','.wwwww..'],P),
tower:ic(['s.ss.s..','ssssss..','.ssss...','.sksk...','.ssss...','.skks...','sskkss..','ssssss..'],P),
trophy:ic(['gggggggg','g.gwgg.g','g.gggg.g','.ggggggg','...gg...','...oo...','..gggg..','.oooooo.'],P),
spark:ic(['...g....','...w....','..gwg...','gwwwwwg.','..gwg...','...w....','...g....','........'],P)};
const I=(n,c='')=>`<img class="px-i ${c}" alt="${n}" src="${IC[n]}">`;window.PXI=I;
const EMO={'⚔️':'sword','⚔':'sword','🗡️':'sword','🗡':'sword','🛡️':'shield','🛡':'shield','❤️':'heart','❤':'heart','💧':'mana','💰':'coin','💎':'gem','💀':'skull','🃏':'cards','🎁':'chest','📚':'book','🏰':'tower','🏆':'trophy','👑':'trophy'};
const RE=new RegExp(Object.keys(EMO).sort((a,b)=>b.length-a.length).join('|'),'g');
const iconify=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ls=[];while(w.nextNode()){const n=w.currentNode;RE.lastIndex=0;if(RE.test(n.nodeValue)&&!/^(OPTION|SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName))ls.push(n)}
 ls.forEach(n=>{const s=document.createElement('span');s.innerHTML=n.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(RE,m=>I(EMO[m]));n.replaceWith(...s.childNodes)})};
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!=1||n.classList.contains('px-i'))return;iconify(n);hydrate(n)}))).observe(document.body,{childList:true,subtree:true});
// ---------- เทมเพลตการ์ด ----------
const ELM=[[/เพลิง|อัคคี|ไฟ|สุริย|โลกันต์/,'fire'],[/น้ำแข็ง|หิมะ|ธารา|สมุทร|น้ำ/,'ice'],[/สายฟ้า|พายุ|วายุ/,'storm'],[/พิษ|ป่า|ฟื้น/,'nature'],[/เงา|มืด|มรณะ|อเวจี|มาร|เลือด|คำสาป/,'dark']];
const elm=c=>(ELM.find(e=>e[0].test(c.n))||[0,'arcane'])[1];
const TG={ctrl1:'มอนศัตรูที่แรงสุด',ctrl2:'มอนศัตรูที่แรงสุด',bounce:'มอนศัตรูที่แรงสุด',swap:'มอนทั้งสองฝั่ง',drain:'ศัตรูทั้งหมด',curse:'ศัตรูทั้งหมด',poison:'ศัตรูทั้งหมด',mega1:'ศัตรูทั้งหมด',mega2:'ศัตรูทั้งหมด',bolt:'มอนศัตรูที่แรงสุด',smite:'มอนศัตรูที่แรงสุด',smite2:'มอนศัตรูที่แรงสุด',revenge:'มอนศัตรูที่แรงสุด',burn:'LP ศัตรู',mirror:'LP ศัตรู',gjudge:'LP ศัตรู',aura:'มอนฝั่งเรา',guard:'มอนฝั่งเรา',mendall:'มอนฝั่งเรา',laststand:'มอนฝั่งเรา',bpact:'มอนฝั่งเรา',mdrain:'มานาศัตรู',gdrain:'มานาศัตรู',seal:'เวทศัตรู',gwipe:'ทั้งสองฝั่ง',mega3:'ทั้งสองฝั่ง',storm:'ทั้งสองฝั่ง',purge:'ทั้งสองฝั่ง',bliz:'ทั้งสองฝั่ง',equal:'LP สองฝั่ง',s1:'อัญเชิญ',s2:'อัญเชิญ',s3:'อัญเชิญ',s1x3:'อัญเชิญ',rescue:'อัญเชิญ',gres:'อัญเชิญ',tutor:'สำรับเรา'};
const tg=c=>TG[c.k]||'ฝั่งเรา';window.spellTarget=tg;
const SPI={burn:'🔥',drain:'🌩️',bolt:'⚡',heal:'💚',mendall:'💚',aura:'sword',guard:'shield',draw:'cards',curse:'🔮',poison:'☠️',mgain:'mana',mdrain:'mana'};
const desc1=c=>String(desc(c)||'').replace(/\s*·\s*💧\d+\s*$/,'');
const spArt=c=>{const e=SPI[c.k];return e&&IC[e]?I(e,'big'):`<span class="glyph">${e||c.e}</span>`};
const face=(c,n,m)=>{if(c.t=='m'){const lv=m?m.lv||1:1;return `<div class="uh"><span class="un">${c.n}</span><span class="st">${'★'.repeat(c.s)}</span></div>
<div class="ua">${art(c,lv)}</div>
<div class="us"><b>${I('sword')}${m?m.a:c.a}</b><b>${I('shield')}${m?m.d:c.d}</b><b>${I('heart')}${m?m.hp:c.h}</b></div>${m?`<div class="uhp"><i style="width:${Math.max(0,Math.min(100,m.hp/c.h*100))}%"></i></div>`:`<div class="ud">${desc1(c)}</div>`}
<div class="ur">${RN[c.r]}${n!=null?' ×'+n:''}</div>`}
 return `<span class="cost">${X.cost(c)}</span><div class="uh"><span class="un">${c.n}</span></div><div class="ua">${spArt(c)}</div><div class="utg">เวท · ${tg(c)}</div><div class="ud">${desc1(c)}</div><div class="ur">${RN[c.r]}${n!=null?' ×'+n:''}</div>`};
const ucls=c=>`cd uc ${c.t=='m'?'um':'us-s el-'+elm(c)} r${c.r}`;
cardH=function(c,n,cls=''){const a=artOf(c,1);return `<div class="${ucls(c)} ${cls} ${a.cls}" ${a.attr}>${face(c,n)}</div>`};
// ---------- ช่วงร่ายเวท ----------
const held=()=>G&&G.hold>Date.now();
const who=i=>i==0?'คุณ':G.pvp?(G.opn||'คู่ต่อสู้'):'บอท';
const hist=e=>{(G.hist=G.hist||[]).push(e);if(G.hist.length>12)G.hist.shift()};
const showcase=(i,c)=>{const o=document.createElement('div');o.id='cast';o.className=i?'foe':'';o.innerHTML=`<div class="cbox"><div class="ring"></div><div class="ring r2"></div>${cardH(c,null,'big')}</div><div class="cinfo"><small>${who(i)} ร่ายเวท</small><h2>${c.n}</h2><p>${desc1(c)}</p><em>เป้าหมาย: ${tg(c)}</em></div>`;document.body.appendChild(o);setTimeout(()=>o.remove(),2200)};
const _cast=castS;castS=function(i,hi){const c=G.p[i].hand[hi];if(!c||c.t!='s')return _cast(i,hi);
 const g=G,vfx=[],prev=g.hold;g.hold=Date.now()+2250;document.body.appendChild=n=>(vfx.push(n),n);let ok=false;
 try{ok=_cast(i,hi)}finally{delete document.body.appendChild;if(!ok)g.hold=prev}
 if(!ok){vfx.forEach(n=>document.body.appendChild(n));return ok}
 hist({i,c,t:'ร่ายเวท'});g.p[i].gy=(g.p[i].gy||0)+1;showcase(i,c);
 setTimeout(()=>{if(G!==g)return;g.hold=0;R();vfx.forEach(n=>{document.body.appendChild(n);setTimeout(()=>n.remove(),1300)})},2260);return ok};
const _bot=bot;bot=function(){if(held())return void setTimeout(bot,G.hold-Date.now()+80);return _bot()};
const _end=endTurn;endTurn=function(){if(!held())return _end()};
const _atk=attack;attack=function(i,ai,ti){const a=G.p[i].mon[ai],t=ti>=0?G.p[1-i].mon[ti]:null,hp=t?t.hp:G.p[1-i].hp,r=_atk(i,ai,ti);
 if(r&&a){const dm=hp-(t?t.hp:G.p[1-i].hp);if(ti<0||(t&&t.hp<=0)||dm>=1000)hist({i,c:a.c,t:ti<0?`โจมตีตรง ${dm}`:t.hp<=0?`ล้ม ${t.c.n}`:`ตี ${t.c.n} ${dm}`})}return r};
const _od=window.onDeath;window.onDeath=(pi,m)=>{G.p[pi].gy=(G.p[pi].gy||0)+1;_od&&_od(pi,m)};
// ---------- สนามต่อสู้ ----------
const bar=(v,max,cls,icon,txt)=>`<div class="ub ${cls}">${I(icon)}<div class="ubt"><i style="width:${Math.max(0,Math.min(100,v/max*100))}%"></i><span>${txt}</span></div></div>`;
const capOf=p=>100+(p.capb||0);
const chips=(p)=>p.sp.filter(s=>s.cont||s.c.k=='guard'||s.c.k=='aura').map(s=>`<span class="buff" title="${s.c.n}: ${desc1(s.c)}" onclick="showCard('${s.c.id}')">${spArt(s.c)}<b>${s.t}</b></span>`).join('')+(p.inv>0?`<span class="buff">${I('shield')}<b>${p.inv}</b></span>`:'')+(p.seal?'<span class="buff">ผนึกเวท</span>':'');
const side=(pi)=>{const p=G.p[pi];return `<div class="who"><b class="nm">${pi?(G.pvp?(G.opn||'คู่ต่อสู้'):G.ai==3?'BOSS':'บอท'):UN}</b><div class="hp">${bar(p.hp,p.max,'lp','heart',`${Math.max(0,p.hp)} / ${p.max}`)}</div>${bar(p.mana||0,capOf(p),'mp','mana',`${p.mana||0} / ${capOf(p)}`)}<div class="cnt"><span title="กองการ์ด">${I('cards')} ${p.deck.length}</span><span title="สุสาน">${I('skull')} ${p.gy||0}</span>${pi?`<span title="การ์ดในมือ">มือ ${p.hand.length}</span>`:''}${chips(p)}</div></div>`};
const unit=(m,i,own)=>{const c=m.c,pi=own?0:1,fx=(G.fx||{})[pi+':'+i]||'',lv=m.lv||1,cn=[ucls(c),'fm',fx,lv>1?'lv'+lv:'',G.sel===i&&own?'sel':'',own&&m.ha>=maxA(m)&&!G.pend?'used':'',!own&&G.sel!=null?'tg':'',own&&G.t==0&&m.ha<maxA(m)&&G.n>1?'ready':''].join(' ');
 const fa=artOf(c,lv);return `<div class="${cn} ${fa.cls}" ${fa.attr} onclick="clk(${own?1:0},${i})">${lv>1?`<span class="badge">LV${lv}</span>`:''}${m.stun||m.frz>0||m.ice?'<span class="badge ice">แช่แข็ง</span>':''}${face(c,null,{a:A(m,pi),d:D(m,pi),hp:m.hp,lv})}${window.rageUp(m)?`<span class="badge rg">คลั่ง ATK+${window.rageUp(m)}</span>`:''}</div>`};
const field=(pi)=>{let h='';for(let i=0;i<G.Z;i++)h+=G.p[pi].mon[i]?unit(G.p[pi].mon[i],i,!pi):'<div class="slot"></div>';return `<div class="row2 f${pi}" style="--z:${G.Z}">${h}</div>`};
let seen={g:null,n:0};
R=function(){if(!G||held())return;
 if(!G.over&&G.t==0&&G.sel!=null&&!G.sk&&!G.p[1].mon.length){const s=G.sel;G.sel=null;attack(0,s,-1);if(held())return}
 const me=G.p[0],mine=G.t==0&&!G.over,pend=G.pend;
 if(seen.g!==G){seen={g:G,n:0}}const drawn=Math.max(0,(G._dk0??me.deck.length)-me.deck.length);G._dk0=me.deck.length;
 const H=G.hist||[];
 $('#app').innerHTML=`<div class="bt">
<div class="alog">${H.map((e,k)=>`<button class="ai ${e.i?'foe':''}" data-h="${k}" title="${who(e.i)} · ${e.c.n} · ${e.t}">${e.c.t=='s'?spArt(e.c):art(e.c)}</button>`).reverse().join('')}</div>
<div class="top2">${side(1)}</div>
<div class="mid">${field(1)}<div class="sep">${mine?'เทิร์นของคุณ':G.over?'จบการดวล':'เทิร์นคู่ต่อสู้'} · ${G.n}</div>${field(0)}</div>
<div class="bl2">${side(0)}<div class="dpile" id="dpile"><i></i><b>${me.deck.length}</b></div></div>
<div class="dock"><div class="row hand">${me.hand.map((c,i)=>cardH(c,null,'hd '+(pend&&pend.hi==i?'sel ':'')+(c.t=='s'&&me.mana<X.cost(c)?'dim ':'')+(i>=me.hand.length-drawn?'drawn':'')).replace('<div ','<div onclick="hc('+i+')" ')).join('')}</div></div>
<div class="br2"><div id="log">${G.log.slice(-5).map(x=>'<div>'+x+'</div>').join('')}</div>${mine?'<button class="b g endt" onclick="endTurn()">จบเทิร์น</button>':'<button class="b endt" disabled>รอ...</button>'}<button class="b r" onclick="ask('ยอมแพ้?','การยอมแพ้จะนับเป็นแพ้ในดวลนี้').then(y=>y&&G&&!G.over&&(G.sur=1,fin(0)))">ยอมแพ้</button></div></div>`;
 G.fx={};const l=$('#log');if(l)l.scrollTop=1e6;
 document.querySelectorAll('#app .alog .ai').forEach(b=>b.onclick=()=>showCard(H[+b.dataset.h].c.id));
 if(G.pend&&!document.querySelector('.tp')&&window.tribPop)tribPop()};
// ---------- การ์ดชื่อซ้ำ: สูงสุด 2 (Legend ขึ้นไป 1) ----------
const lim=id=>BY[id].r>=3?1:2;
const trim=d=>{const n={};let cut=0;d.c=d.c.filter(x=>{if(!BY[x])return false;n[x]=(n[x]||0)+1;if(n[x]>lim(x)){cut++;return false}return true});return cut};
const fixDecks=()=>{if(!U||!U.decks)return;const cut=U.decks.reduce((a,d)=>a+trim(d),0);if(cut){save();alert(`กติกาใหม่: การ์ดชื่อเดียวกันใส่ได้ไม่เกิน 2 ใบต่อเด็ค — ตัดใบเกินออก ${cut} ใบ กรุณาเติมเด็คให้ครบ 40`)}};
const _dk=window.deckUI;window.deckUI=function(...a){fixDecks();return _dk.apply(this,a)};
const _add=window.dkAdd;window.dkAdd=(id,d,di,...r)=>{const D=U.decks&&U.decks[di];if(d>0&&D&&D.c.filter(x=>x==id).length>=lim(id)&&(U.col[id]||0)>lim(id))return alert(`ใส่การ์ดชื่อเดียวกันได้ไม่เกิน ${lim(id)} ใบต่อเด็ค`);return _add(id,d,di,...r)};
const _st=start;start=function(){fixDecks();return _st.apply(this,arguments)};
const _dof=deckOf;deckOf=function(own,diff){const d=_dof(own,diff);if(own||window.PV)return d;const n={};return d.map(c=>{n[c.id]=(n[c.id]||0)+1;if(n[c.id]<=lim(c.id))return c;
 const alt=ALL.filter(x=>x.t==c.t&&x.r==c.r&&(c.t=='s'?x.k==c.k:x.s==c.s)&&(n[x.id]||0)<lim(x.id));if(!alt.length)return c;const x=pick(alt);n[x.id]=(n[x.id]||0)+1;return x})};
})();
// หอคอย: ปุ่มกลับไม่เต็มจอ + สถานะชั้น
(()=>{const _t=window.towerUI;window.towerUI=(...a)=>{_t(...a);const A=$('#app'),bs=[...A.children].filter(e=>e.tagName=='BUTTON');if(bs.length){const d=document.createElement('div');d.className='twbar';bs[0].before(d);bs.reverse().forEach(b=>d.appendChild(b))}
 A.querySelectorAll('.tw').forEach(r=>r.insertAdjacentHTML('beforeend',`<b class="tws">${r.classList.contains('cur')?'ชั้นปัจจุบัน':'ล็อก'}</b>`))}})();
// ---------- การ์ดใบใหญ่ (หน้าดูการ์ด) ----------
(()=>{
const EL=[[/เพลิง|อัคคี|ไฟ|สุริย|โลกันต์|นรก/,'fire'],[/น้ำแข็ง|หิมะ|ธารา|สมุทร|น้ำ/,'ice'],[/สายฟ้า|พายุ|วายุ/,'storm'],[/พิษ|ป่า|ฟื้น/,'nature'],[/เงา|มืด|มรณะ|อเวจี|มาร|เลือด|คำสาป/,'dark']];
const elm=c=>(EL.find(e=>e[0].test(c.n))||[0,'arcane'])[1];
const lines=c=>(window.pdesc?pdesc(c):String(desc(c)).split(' / '));
const num=t=>String(t).replace(/(\d[\d,]*)/g,'<i>$1</i>');
window.bigCard=(c,st)=>{const m=c.t=='m',s=st||{a:c.a,d:c.d,hp:c.h,h:c.h},lv=s.lv||0;
 const fa=artOf(c,lv||1),rule=window.RULE?RULE(c):window.srule&&!m?srule(c):'';
 const head=`<div class="bc-name">${c.n}</div>`,open=`<div class="big5 ${m?'bm':'bs el-'+elm(c)} r${c.r} ${fa.cls}" ${fa.attr}><i class="gm g1"></i><i class="gm g2"></i><i class="gm g3"></i><i class="gm g4"></i>`;
 if(m)return `${open}${head}<div class="bc-tab">${'★'.repeat(c.s)} · ${RN[c.r]}</div><div class="bc-art">${art(c,lv||1)}</div>
<div class="bc-stats"><b>${PXI('sword')}${s.a}</b><b>${PXI('shield')}${s.d}</b><b>${PXI('heart')}${s.hp}</b></div>
<div class="bc-text">${lines(c).map(x=>`<p>${x}</p>`).join('')}${rule?`<p class="ru">${rule}</p>`:''}</div><div class="bc-foot">${lv?'LV '+lv+' / '+(c.s==4?4:3):''}</div></div>`;
 const L=lines(c),target=(window.spellTarget?spellTarget(c):'');
 return `${open}<div class="bc-cost">${PXI('mana')}<b>${X.cost(c)}</b></div>${head}<div class="bc-tab">✦ เวทมนตร์ · ${RN[c.r]} ✦</div><div class="bc-art">${art(c)}</div><div class="bc-banner">เวทมนตร์</div>
<div class="bc-chips"><span>${PXI('mana')}${X.cost(c)}</span><span>เป้าหมาย: ${target}</span></div>
<div class="bc-text"><p class="eff">${num(String(L[0]||desc(c)).replace(/\s*·\s*💧\d+\s*$/,''))}</p><ul class="rules">${L.slice(1).map(x=>`<li>${x}</li>`).join('')}<li>ร่ายทันทีจากมือเมื่อจ่าย ${X.cost(c)} มานา</li></ul></div></div>`};
window.showCard=id=>{const c=BY[id];if(!c)return;document.querySelectorAll('#pm.view').forEach(e=>e.remove());const o=document.createElement('div');o.id='pm';o.className='view';o.innerHTML=`<div class="pmc">${bigCard(c)}<div><button class="b">ปิด</button></div></div>`;o.onclick=e=>{if(e.target.closest('button')||e.target===o||e.target.classList.contains('pmc'))o.remove()};document.body.appendChild(o)};
// ---------- หน้าเปิดซอง: ปรับขนาดการ์ดให้พอดีจอ ไม่ทับปุ่ม ----------
const fit=()=>{const ov=document.getElementById('ob');if(!ov)return;const cr=ov.querySelector('.cr');if(!cr)return;const n=cr.children.length,g=14,W=innerWidth-60,H=innerHeight-190;let best=0;for(let cols=1;cols<=n;cols++){const rows=Math.ceil(n/cols);best=Math.max(best,Math.min((W-(cols-1)*g)/cols,(H-(rows-1)*g)/rows/1.45,180))}const w=Math.floor(Math.max(86,best))+'px';if(ov.style.getPropertyValue('--rw')!=w){ov.style.setProperty('--rw',w);if(cr.nextElementSibling)cr.nextElementSibling.classList.add('rbar')}else if(cr.nextElementSibling)cr.nextElementSibling.classList.add('rbar')};
new MutationObserver(()=>fit()).observe(document.body,{childList:true,subtree:true});addEventListener('resize',fit);
// ---------- รูปหีบ: assets/chest/<ชื่อ>.png (ตาราง 4x2 = 8 เฟรม หรือรูปเดี่ยว) ----------
const MAP={p1:'wood',p2:'iron',p3:'mythic',p4:'iron',p5:'gold',p6:'royal',p7:'mythic',p8:'royal',p9:'mythic'},CH={};
const cut=img=>{const sheet=img.naturalWidth/img.naturalHeight>1.5,cols=sheet?4:1,rows=sheet?2:1,cw=img.naturalWidth/cols,ch=img.naturalHeight/rows,S=256,h=Math.round(S*ch/cw),n=cols*rows,cv=document.createElement('canvas');cv.width=S*n;cv.height=h;const x=cv.getContext('2d');
 for(let f=0;f<n;f++)x.drawImage(img,(f%cols)*cw,(f/cols|0)*ch,cw,ch,f*S,0,S,h);
 try{const d=x.getImageData(0,0,cv.width,h),p=d.data,W=cv.width;for(let f=0;f<n;f++){const st=[],seen=new Uint8Array(S*h),push=(i,j)=>{if(i<0||j<0||i>=S||j>=h||seen[j*S+i])return;seen[j*S+i]=1;const k=(j*W+f*S+i)*4;if(Math.max(p[k],p[k+1],p[k+2])<40){p[k+3]=0;st.push(i,j)}};
   for(let i=0;i<S;i++){push(i,0);push(i,h-1)}for(let j=0;j<h;j++){push(0,j);push(S-1,j)}while(st.length){const j=st.pop(),i=st.pop();push(i+1,j);push(i-1,j);push(i,j+1);push(i,j-1)}}
  x.putImageData(d,0,0);return{url:cv.toDataURL(),n}}catch(e){return null}};
const files={};const tryLoad=name=>files[name]||(files[name]=new Promise(res=>{const ex=['png','jpg','jpeg','webp'];const go=k=>{if(k>=ex.length)return res(null);const i=new Image();i.onload=()=>res(cut(i));i.onerror=()=>go(k+1);i.src=`assets/chest/${name}.${ex[k]}`};go(0)}));
Object.keys(MAP).forEach(async id=>{const r=await tryLoad(id)||await tryLoad(MAP[id]);if(r){CH[id]=r;document.querySelectorAll(`[data-chest="${id}"]`).forEach(()=>0);if(document.querySelector('#app .pg'))shop()}});
window.chestHTML=(id,cls)=>{const r=CH[id];return r?`<div class="ch chi ${r.n>1?'':'one'} ${cls}" data-chest="${id}" style="background-image:url(${r.url});background-size:${r.n*100}% 100%"></div>`:''};
// ---------- แสดงการันตีของหีบจักรวาล ----------
const _shop=shop;shop=function(...a){_shop.apply(this,a);const k=[...document.querySelectorAll('#app .pg>.pk')][8];if(k){const b=k.querySelector('button');if(b)b.insertAdjacentHTML('beforebegin',`<div class="pity">การันตี Great Legend ใน ${10-((U.tw&&U.tw.gp)||0)} หีบ</div>`)}};
})();
// ---------- เอฟเฟกต์อัญเชิญขึ้นที่ช่องมอน ----------
(()=>{
const atSlot=m=>requestAnimationFrame(()=>{if(!G)return;for(const i of[0,1]){const x=G.p[i].mon.indexOf(m);if(x<0)continue;const el=document.querySelector(`#app .row2.f${i}`);if(!el||!el.children[x])return;const r=el.children[x].getBoundingClientRect(),d=document.createElement('div');d.className='bur slotfx';d.textContent='✨';d.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;width:${r.width}px;height:${r.width}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),800)}});
const mons=()=>[...G.p[0].mon,...G.p[1].mon];
const noCenter=fn=>{const ap=document.body.appendChild;const own=Object.prototype.hasOwnProperty.call(document.body,'appendChild');document.body.appendChild=n=>n.className=='bur'?n:ap.call(document.body,n);try{return fn()}finally{if(own)document.body.appendChild=ap;else delete document.body.appendChild}};
const _su=summon;summon=function(i,hi,tr){const before=new Set(mons()),r=noCenter(()=>_su(i,hi,tr));if(r)mons().filter(m=>!before.has(m)).forEach(atSlot);return r};
const _cs=castS;castS=function(i,hi){const g=G,before=new Set(mons()),r=_cs(i,hi);if(r){const fresh=mons().filter(m=>!before.has(m));if(fresh.length)setTimeout(()=>G===g&&fresh.forEach(atSlot),2300)}return r};
// ปุ่มเต็มจอ: ให้หน้ากรอบ 16:9 เป็นคนขยาย
if(parent!==window&&parent.goFS){const el=document.documentElement;el.requestFullscreen=el.webkitRequestFullscreen=()=>parent.goFS()}
})();

/* ย่อตัวหนังสือบนการ์ดเต็มใบให้พอดีช่อง */
(()=>{const fit=()=>document.querySelectorAll('.big5.full>.bc-name,.big5.full>.bc-text').forEach(e=>{if(!e.clientHeight)return;e.style.fontSize='';let f=parseFloat(getComputedStyle(e).fontSize),min=f*(e.classList.contains('bc-name')?.6:.68);
while(f>min&&(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1))e.style.fontSize=(f-=.5)+'px'});
let q=0;const go=()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;fit()})};
new MutationObserver(go).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});addEventListener('resize',go);document.fonts&&document.fonts.ready.then(go)})();

/* โหลดรูปล่วงหน้า: การ์ดในคลังตอนอยู่เมนู, การ์ดในเด็คทั้งสองฝั่งตอนเริ่มดวล */
{const _m=menu;menu=function(){const r=_m.apply(this,arguments);setTimeout(()=>U&&U.col&&preload(Object.keys(U.col)),300);return r};
 const _s=start;start=function(){const r=_s.apply(this,arguments);setTimeout(()=>G&&G.p.forEach(p=>{preload(p.hand.map(c=>c.id||c),true);preload((p.deck||[]).map(c=>c.id||c))}),0);return r};
 /* LP ลด -> ภาพไฟที่แถบ LP ของฝั่งนั้น */
 let gm=null,last=[];const _r=R;R=function(){const r=_r.apply(this,arguments);if(G){if(G!==gm){gm=G;last=G.p.map(p=>p.hp)}else G.p.forEach((p,i)=>{if(p.hp<last[i]){const e=document.querySelectorAll('#app .hp')[i==0?1:0];e&&requestAnimationFrame(()=>window.playFx&&playFx('lpfire',e.getBoundingClientRect()))}last[i]=p.hp})}return r}}
/* กันตัวหนังสือล้นการ์ดเล็กบนมือถือบางรุ่นที่บังคับขนาดฟอนต์ขั้นต่ำ */
(()=>{const fit=()=>document.querySelectorAll('.cd.full .us').forEach(u=>{u.style.transform='';const need=[...u.children].reduce((a,b)=>a+b.scrollWidth,0),have=u.clientWidth*.94;if(have&&need>have)u.style.transform=`scale(${have/need})`});
let q=0;const go=()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;fit()})};new MutationObserver(go).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});addEventListener('resize',go)})();

/* ปุ่มและโลโก้จากรูป: assets/ui/buttons.png (ปุ่มแดง, น้ำเงิน, ม่วง เรียงบนลงล่าง) และ assets/ui/logo.png พื้นหลังเขียวล้วน */
(()=>{const load=(n,ok)=>{const i=new Image();i.onload=()=>{try{ok(i)}catch(e){}};i.src=`assets/ui/${n}.png`};
const key=i=>{const w=Math.min(1200,i.naturalWidth),h=Math.round(i.naturalHeight*w/i.naturalWidth),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(i,0,0,w,h);
 const d=x.getImageData(0,0,w,h),a=d.data;for(let p=0;p<a.length;p+=4){const r=a[p],g=a[p+1],b=a[p+2];if(g>90&&g>r*1.4&&g>b*1.4)a[p+3]=0}x.putImageData(d,0,0);return{c,a,w,h}};
const cut=({c,a,w},y0,y1)=>{let l=w,r=0,t=y1,b=y0;for(let y=y0;y<y1;y++)for(let x=0;x<w;x++)if(a[(y*w+x)*4+3]>40){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}
 const o=document.createElement('canvas');o.width=r-l+1;o.height=b-t+1;o.getContext('2d').drawImage(c,l,t,o.width,o.height,0,0,o.width,o.height);return o};
load('logo',i=>{const k=key(i),o=cut(k,0,k.h);document.body.style.setProperty('--logo',`url(${o.toDataURL()})`);document.body.style.setProperty('--logo-r',o.width/o.height);document.body.classList.add('ui-logo')});
load('buttons',i=>{const k=key(i),bands=[];let s=-1;for(let y=0;y<=k.h;y++){let n=0;if(y<k.h)for(let x=0;x<k.w;x+=2)if(k.a[(y*k.w+x)*4+3]>40)n++;if(n>k.w*.06){if(s<0)s=y}else if(s>=0){if(y-s>30)bands.push([s,y]);s=-1}}
 if(bands.length<3)return;
 const css=bands.slice(0,3).map(([a,b],j)=>{const o=cut(k,a,b),sl=Math.round(o.height*.36),sel=[
  'body #app .b.r,body .gbtn.red,body #pm .b.r,body #ob .b.r','body #app .b.g,body .gbtn.big,body #pm .b.g,body #ob .b.g','body #app .b,body .gbtn,body #pm .b,body #ob .b'][j];
  return[j,`${sel}{border-style:solid!important;border-color:transparent!important;border-width:11px 16px!important;border-image:url(${o.toDataURL()}) ${sl} fill / 11px 16px stretch!important;background:none!important;box-shadow:none!important;padding-top:2px!important;padding-bottom:2px!important}`]}).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('\n');
 const st=document.createElement('style');st.textContent=css+'\nbody .gbtn.gpf,body .gbtn:hover,body .b.gpf{filter:none;outline:3px solid #8ff!important;outline-offset:1px}';document.head.appendChild(st)})})();
