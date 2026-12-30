// UI Kit 16-bit: ไอคอนพิกเซล · เทมเพลตการ์ด · สนามใหม่ · Cast Showcase · ประวัติแอ็กชัน · การ์ดซ้ำสูงสุด 2
(()=>{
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
let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;iconify(document.body)})}).observe(document.body,{childList:true,subtree:true});
// ---------- เทมเพลตการ์ด ----------
const ELM=[[/เพลิง|อัคคี|ไฟ|สุริย|โลกันต์/,'fire'],[/น้ำแข็ง|หิมะ|ธารา|สมุทร|น้ำ/,'ice'],[/สายฟ้า|พายุ|วายุ/,'storm'],[/พิษ|ป่า|ฟื้น/,'nature'],[/เงา|มืด|มรณะ|อเวจี|มาร|เลือด|คำสาป/,'dark']];
const elm=c=>(ELM.find(e=>e[0].test(c.n))||[0,'arcane'])[1];
const TG={drain:'ศัตรูทั้งหมด',curse:'ศัตรูทั้งหมด',poison:'ศัตรูทั้งหมด',mega1:'ศัตรูทั้งหมด',mega2:'ศัตรูทั้งหมด',bolt:'มอนศัตรูที่แรงสุด',smite:'มอนศัตรูที่แรงสุด',smite2:'มอนศัตรูที่แรงสุด',revenge:'มอนศัตรูที่แรงสุด',burn:'LP ศัตรู',mirror:'LP ศัตรู',gjudge:'LP ศัตรู',aura:'มอนฝั่งเรา',guard:'มอนฝั่งเรา',mendall:'มอนฝั่งเรา',laststand:'มอนฝั่งเรา',bpact:'มอนฝั่งเรา',mdrain:'มานาศัตรู',gdrain:'มานาศัตรู',seal:'เวทศัตรู',gwipe:'ทั้งสองฝั่ง',mega3:'ทั้งสองฝั่ง',storm:'ทั้งสองฝั่ง',purge:'ทั้งสองฝั่ง',bliz:'ทั้งสองฝั่ง',equal:'LP สองฝั่ง',s1:'อัญเชิญ',s2:'อัญเชิญ',s3:'อัญเชิญ',s1x3:'อัญเชิญ',rescue:'อัญเชิญ',gres:'อัญเชิญ',tutor:'สำรับเรา'};
const tg=c=>TG[c.k]||'ฝั่งเรา';
const SPI={burn:'🔥',drain:'🌩️',bolt:'⚡',heal:'💚',mendall:'💚',aura:'sword',guard:'shield',draw:'cards',curse:'🔮',poison:'☠️',mgain:'mana',mdrain:'mana'};
const desc1=c=>String(desc(c)||'').replace(/\s*·\s*💧\d+\s*$/,'');
const spArt=c=>{const e=SPI[c.k];return e&&IC[e]?I(e,'big'):`<span class="glyph">${e||c.e}</span>`};
const form=(c,lv)=>lv>1&&window.FORMS&&FORMS[c.id+'_'+lv];window.FORMS={};
M.forEach(c=>[2,3,4].forEach(l=>{if(c.r<3||location.protocol=='file:')return;const im=new Image();im.onload=()=>FORMS[c.id+'_'+l]=im.src;im.src=`assets/forms/${c.id}_lv${l}.png`}));
const face=(c,n,m)=>{if(c.t=='m'){const lv=m?m.lv||1:1,f=form(c,lv);return `<div class="uh"><span class="un">${c.n}</span><span class="st">${'★'.repeat(c.s)}</span></div>
<div class="ua">${f?`<img class="art" src="${f}" alt="">`:art(c)}</div>
<div class="us"><b>${I('sword')}${m?m.a:c.a}</b><b>${I('shield')}${m?m.d:c.d}</b><b>${I('heart')}${m?m.hp:c.h}</b></div>${m?`<div class="uhp"><i style="width:${Math.max(0,Math.min(100,m.hp/c.h*100))}%"></i></div>`:`<div class="ud">${desc1(c)}</div>`}
<div class="ur">${RN[c.r]}${n!=null?' ×'+n:''}</div>`}
 return `<span class="cost">${X.cost(c)}</span><div class="uh"><span class="un">${c.n}</span></div><div class="ua">${spArt(c)}</div><div class="utg">เวท · ${tg(c)}</div><div class="ud">${desc1(c)}</div><div class="ur">${RN[c.r]}${n!=null?' ×'+n:''}</div>`};
const ucls=c=>`cd uc ${c.t=='m'?'um':'us-s el-'+elm(c)} r${c.r}`;
cardH=function(c,n,cls=''){return `<div class="${ucls(c)} ${cls}">${face(c,n)}</div>`};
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
 return `<div class="${cn}" onclick="clk(${own?1:0},${i})">${lv>1?`<span class="badge">LV${lv}</span>`:''}${m.stun||m.frz>0||m.ice?'<span class="badge ice">แช่แข็ง</span>':''}${face(c,null,{a:A(m,pi),d:D(m,pi),hp:m.hp,lv})}</div>`};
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
