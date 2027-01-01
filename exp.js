// ===== ชุดเสริม: ลูกน้อง · ยึดการควบคุม · สุสาน/ชุบชีวิต · บอทปรับตามผู้เล่น · บอส 3 ร่าง =====
(()=>{
const D=window.CARDS,X=window.X,cost=X.cost,cap=p=>100+(p.capb||0);
for(const x of [...D.m,...D.s])if(!BY[x.id]){const o={...x,t:x.id[0]=='s'?'s':'m'};(o.t=='m'?M:S).push(o);ALL.push(o);BY[o.id]=o}
for(const x of D.tk)BY[x.id]={...x,t:'m',token:1};
Object.assign(EN,{spider:'อัญเชิญ: เสกลูกแมงมุม 1 ตัว',pack:'ต้นเทิร์นเรา: เสกหมาป่าวิญญาณ (มีได้ครั้งละ 1)',bones:'อัญเชิญ: เสกทหารกระดูก 2 ตัว',hypno:'อัญเชิญ: ยึดมอน 1★ ของศัตรูที่แรงสุดมาถาวร',mimic:'อัญเชิญ: ลอก ATK/DEF มอนศัตรูที่แรงสุด (สูงสุด 2500)',taunt:'ยั่วยุ: ศัตรูต้องโจมตีตัวนี้ก่อน',leech:'โจมตีแล้วดูด ATK เป้าหมายถาวร ',medic:'ต้นเทิร์นเรา: ฟื้น HP มอนเราตัวอื่น ',pick:'อัญเชิญ: ขโมยการ์ด 1 ใบจากมือศัตรู'});
const say=(t,col)=>{const d=document.createElement('div');d.className='tb';d.textContent=t;d.style.color=col||'#ffd23f';document.body.appendChild(d);setTimeout(()=>d.remove(),1500)};
const rnd=n=>window.PV?Math.abs((PV.seed|0)+G.n*31+n*7)%n:Math.random()*n|0;
const top=a=>[...a].sort((x,y)=>y.c.a-x.c.a)[0];
const human=i=>i==0&&window.AIME==null;
const solid=m=>!m.c.token&&!m.ctl;
const worth=c=>c.a*.5+c.d*.4+c.h*.2;
// ---------- ลูกน้อง ----------
const spawn=(i,id)=>{const p=G.p[i];if(p.mon.length>=G.Z)return;const m=mk(BY[id]);m.ha=9;p.mon.push(m);lg(`✨ เสก ${m.c.n}`)};
const _tr=trOK;trOK=function(c,tr,i){if(tr.some(x=>G.p[i].mon[x]&&!solid(G.p[i].mon[x])))return false;return _tr(c,tr,i)};
window.blockTaunt=(o,t)=>o.mon.some(m=>fv(m.c,'taunt'))&&!fv(t.c,'taunt');
// ---------- สุสาน ----------
const bury=(i,m)=>{if(!m||m.c.token)return;const q=G.p[m.own!=null?m.own:i];(q.grave=q.grave||[]).push(m.c.id)};
const _od=window.onDeath;window.onDeath=(i,m)=>{_od&&_od(i,m);if(!G.p[i].mon.includes(m))bury(i,m)};
// ยึดมอนจากฝั่ง from ไปฝั่ง to
const seize=(to,m)=>{const from=1-to,q=G.p[from],p=G.p[to];if(!m||p.mon.length>=G.Z)return false;q.mon=q.mon.filter(x=>x!==m);if(m.own==null)m.own=from;p.mon.push(m);lg(`🪢 ยึดการควบคุม ${m.c.n}`);return true};
// ---------- เอฟเฟกต์ตอนอัญเชิญ ----------
const onSummon=(i,m)=>{const p=G.p[i],o=G.p[1-i],c=m.c;
 if(fv(c,'spider'))spawn(i,'tk1');if(fv(c,'bones')){spawn(i,'tk3');spawn(i,'tk3')}
 if(fv(c,'hypno')){const t=top(o.mon.filter(x=>x.c.s==1));if(t&&seize(i,t))t.ha=9}
 if(fv(c,'mimic')){const t=top(o.mon);if(t)m.c={...c,a:Math.max(c.a,Math.min(2500,t.c.a)),d:Math.max(c.d,Math.min(2500,t.c.d))}}
 if(fv(c,'pick')&&o.hand.length){p.hand.push(o.hand.splice(rnd(o.hand.length),1)[0]);lg(`🦝 ${c.n} ขโมยการ์ด 1 ใบ`)}};
const _su=summon;summon=function(i,hi,tr){const p=G.p[i],c=p.hand[hi],gone=(tr||[]).map(x=>p.mon[x]);const r=_su(i,hi,tr);if(!r)return r;gone.forEach(m=>bury(i,m));
 const m=[...p.mon].reverse().find(x=>x.c===c);if(m)onSummon(i,m);boost();clean();chk();return r};
const _at=attack;attack=function(i,ai,ti){const a=G.p[i].mon[ai],o=G.p[1-i],t=ti>=0?o.mon[ti]:null;
 if(t&&blockTaunt(o,t)){if(human(i))say('ต้องโจมตีตัวยั่วยุก่อน','#ff8a6a');return false}
 const r=_at(i,ai,ti);if(r&&a&&t){const v=Math.min(fv(a.c,'leech'),t.c.a);if(v){a.c={...a.c,a:a.c.a+v};t.c={...t.c,a:t.c.a-v};lg(`🦂 ${a.c.n} ดูด ATK ${v}`)}}return r};
// ---------- เวทใหม่ ----------
Object.assign(X.MCOST,{ctrl1:35,ctrl2:70,rvrand:20,rvlow:20,rvhp:10,rvbig:50,swap:20,bounce:30,straw:20});
const LP={ctrl2:1000,rvlow:800,rvbig:1800};
const SP={ctrl1:'ยึดมอนศัตรูที่แรงสุด (ไม่เกิน 3★) จนจบเทิร์น ใช้โจมตีได้ แต่สังเวยไม่ได้',ctrl2:'จ่าย LP 1000 → ยึดมอนศัตรูที่แรงสุด (ไม่เกิน 3★) ถาวร',
 rvrand:'สุ่มชุบมอนจากสุสานเรา 1 ตัว (ไม่เกิน 3★) ด้วย HP 50%',rvlow:'จ่าย LP 800 → เลือกชุบมอน 1★–2★ จากสุสาน HP เต็ม',
 rvhp:'มอนเราที่ HP มากสุดเสีย HP 1000 (ตายได้) → เลือกชุบมอนไม่เกิน 3★ ด้วย HP 40%',rvbig:'จ่าย LP 1800 → เลือกชุบมอนตัวใดก็ได้จากสุสาน HP เต็ม',
 swap:'สลับ ATK กับ DEF ของมอนทุกตัวทั้งสองฝั่ง เฉพาะเทิร์นนี้',bounce:'ส่งมอนศัตรูที่แรงสุดกลับขึ้นมือ (ลูกน้องที่ถูกเสกจะหายไป)',straw:'เสกหุ่นฟางยั่วยุ 2 ตัว (ATK 0 · DEF 800 · HP 600)'};
const graveOf=(p,k)=>(p.grave||[]).filter(id=>{const c=BY[id];return k=='rvbig'?true:k=='rvlow'?c.s<=2:c.s<=3});
const donor=p=>[...p.mon].filter(solid).sort((a,b)=>b.hp-a.hp)[0];
const cond=(c,p,o)=>{const k=c.k,space=p.mon.length<G.Z;
 if(LP[k]&&p.hp<=LP[k])return'LP ไม่พอ';
 if(k=='ctrl1'||k=='ctrl2'){if(!o.mon.some(m=>m.c.s<=3))return'ศัตรูไม่มีมอนที่ยึดได้';if(!space)return'ช่องมอนเต็ม'}
 if(k.startsWith('rv')){if(p.nosum>0)return'ถูกห้ามอัญเชิญ';if(!graveOf(p,k).length)return'สุสานไม่มีมอนที่ชุบได้';const d=donor(p);if(k=='rvhp'&&!d)return'ต้องมีมอนไว้จ่าย HP';if(!space&&!(k=='rvhp'&&d.hp<=1000))return'ช่องมอนเต็ม'}
 if(k=='swap'&&!(p.mon.length||o.mon.length))return'ไม่มีมอนบนสนาม';if(k=='bounce'&&!o.mon.length)return'ศัตรูไม่มีมอน';if(k=='straw'&&!space)return'ช่องมอนเต็ม';return''};
const revive=(i,id,pct)=>{const p=G.p[i];p.grave.splice(p.grave.lastIndexOf(id),1);const m=mk(BY[id]);m.hp=Math.round(m.c.h*pct);m.ha=9;p.mon.push(m);lg(`✨ ชุบชีวิต ${m.c.n} (HP ${m.hp})`)};
const eff=(i,c,p,o,pk)=>{const k=c.k;if(LP[k])p.hp-=LP[k];
 if(k=='ctrl1'||k=='ctrl2'){const t=top(o.mon.filter(m=>m.c.s<=3));seize(i,t);if(k=='ctrl1'){t.ctl=1;t.ha=0}else t.ha=9}
 else if(k.startsWith('rv')){const l=graveOf(p,k);let id=pk&&l.includes(pk)?pk:[...l].sort((a,b)=>worth(BY[b])-worth(BY[a]))[0];if(k=='rvrand')id=l[rnd(l.length)];
  if(k=='rvhp'){donor(p).hp-=1000;clean()}revive(i,id,k=='rvrand'?.5:k=='rvhp'?.4:1)}
 else if(k=='swap'){[...p.mon,...o.mon].forEach(m=>{const d=m.c.d-m.c.a;m.c={...m.c,a:m.c.a+d,d:m.c.d-d};m.sw=(m.sw||0)+d})}
 else if(k=='bounce'){const t=top(o.mon);o.mon=o.mon.filter(m=>m!==t);if(!t.c.token)G.p[t.own!=null?t.own:1-i].hand.push(BY[t.c.id]);lg(`🌪️ ${t.c.n} ถูกส่งกลับ`)}
 else if(k=='straw'){spawn(i,'tk4');spawn(i,'tk4')}
 clean();chk()};
const picker=(i,hi,c)=>{const l=[...new Set(graveOf(G.p[i],c.k))],o=document.createElement('div');o.id='pm';
 o.innerHTML=`<div class="pmb box"><div class="px pt2">เลือกมอนที่จะชุบชีวิต</div><div class="pick">${l.map(id=>{const m=BY[id];return `<button class="b" data-id="${id}">${m.n}<br><small>${'★'.repeat(m.s)} ATK ${m.a} DEF ${m.d} HP ${m.h}</small></button>`}).join('')}</div><button class="b r" data-x="1">ยกเลิก</button></div>`;
 const g=G;o.onclick=e=>{const b=e.target.closest('button');if(!b)return;o.remove();if(b.dataset.x||G!==g||G.t!=0||G.over)return;G.pk=b.dataset.id;castS(i,hi);G.pk=null;R()};document.body.appendChild(o)};
const noTok=(p,fn)=>{const h=p.mon.filter(m=>!solid(m));p.mon=p.mon.filter(solid);const r=fn();p.mon.push(...h);return r};
const SAC=['sacd','duel','well1'];
const _cs=castS;castS=function(i,hi){const p=G.p[i],o=G.p[1-i],c=p.hand[hi];
 if(!c||c.t!='s'||!SP[c.k]){const r=c&&SAC.includes(c.k)?noTok(p,()=>_cs(i,hi)):_cs(i,hi);if(r){boost();R()}return r}
 if(p.lock>0||p.seal||p.sp.length>=99||p.mana<cost(c)||cond(c,p,o))return false;
 const choose=c.k=='rvlow'||c.k=='rvhp'||c.k=='rvbig';if(choose&&human(i)&&!G.pk){picker(i,hi,c);return false}
 const pk=G.pk;G.pk=null;p.mana-=cost(c);p.hand.splice(hi,1);p.sp.push({c:{...c,ev:1},t:1,cont:false,e:true});lg(`${i?'ศัตรู':'คุณ'}ใช้เวท ${c.n} (💧${cost(c)})`);
 eff(i,c,p,o,pk);boost();if(window.SFX)SFX.spell();if(i==0&&window.PV&&window.pvSend)pvSend({t:'c',hi,pk});return true};
const _xd=window.xdesc,_pd=window.pdesc,_sr=window.srule,_xw=window.xwhy;
window.xdesc=(c,b)=>c.t=='s'&&SP[c.k]?SP[c.k]+' · 💧'+cost(c):_xd(c,b);
window.pdesc=c=>c.t=='s'&&SP[c.k]?[xdesc(c),'ใช้ครั้งเดียว']:_pd(c);
window.srule=c=>c.t=='s'&&SP[c.k]?`มานา 💧${cost(c)} · ใช้ครั้งเดียว`:_sr(c);
window.xwhy=c=>{if(c.t=='s'&&SP[c.k]){const p=G.p[0];if(p.lock>0||p.seal)return'ถูกผนึกเวท';if(p.mana<cost(c))return`มานาไม่พอ (ต้องการ 💧${cost(c)} · มี 💧${p.mana})`;return cond(c,p,G.p[1])}
 if(c.t=='s'&&SAC.includes(c.k)&&!G.p[0].mon.some(solid))return'ต้องมีมอนจริง (ลูกน้องที่เสกสังเวยไม่ได้)';return _xw(c)};
// บอทประเมินเวทใหม่
window.XAI=(c,p,o,me)=>{const k=c.k;if(!SP[k]||cond(c,p,o))return 0;const t=top(o.mon);
 if(k=='ctrl1')return G.n>1?14+top(o.mon.filter(m=>m.c.s<=3)).c.a/80:0;if(k=='ctrl2')return p.hp>2000?22+top(o.mon.filter(m=>m.c.s<=3)).c.a/80:0;
 if(k.startsWith('rv')){if(LP[k]&&p.hp<LP[k]*2)return 0;return 8+Math.max(...graveOf(p,k).map(id=>worth(BY[id])))/110}
 if(k=='swap'){const g=[...p.mon].reduce((a,m)=>a+m.c.d-m.c.a,0);return g>1200?20:0}
 if(k=='bounce')return t&&(t.c.s>=2||(t.lv||1)>1)?12+t.c.a/110:0;if(k=='straw')return p.mon.length<=1&&o.mon.length?24:0;return 0};
// ---------- ต้นเทิร์น: คืนตัวที่ยืม, คืนค่าที่สลับ, เสกฝูง, ฟื้น HP ----------
const _ts=turnStart;turnStart=function(i){if(G.n>0){for(const pi of[0,1]){[...G.p[pi].mon].forEach(m=>{if(m.sw){m.c={...m.c,a:m.c.a-m.sw,d:m.c.d+m.sw};m.sw=0}
   if(m.ctl){m.ctl=0;const b=G.p[1-pi],mine=G.p[pi];mine.mon=mine.mon.filter(x=>x!==m);if(b.mon.length<G.Z)b.mon.push(m);else b.hand.push(BY[m.c.id])}})}}
 _ts(i);if(G.over)return;const t=G.t,p=G.p[t];
 [...p.mon].forEach(m=>{if(fv(m.c,'pack')&&!p.mon.some(x=>x.c.id=='tk2'))spawn(t,'tk2');const h=fv(m.c,'medic');if(h)p.mon.forEach(x=>{if(x!==m)x.hp=Math.min(x.c.h,x.hp+h)})});
 if(t==1)rally();boost();R()};
// ---------- บอส / การพลิกเกมของบอท ----------
const isBoss=()=>!window.PV&&(G.tw?G.tw%10==0:G.diff==3);
function boost(){if(!G||!isBoss())return;G.p[1].mon.forEach(m=>{if(m.bb||m.own!=null||m.c.token)return;m.bb=1;const f=v=>Math.round(v*1.05/10)*10,dh=f(m.c.h)-m.c.h;m.c={...m.c,a:f(m.c.a),d:f(m.c.d),h:m.c.h+dh};m.hp+=dh})}
const rally=()=>{if(window.PV)return;const p=G.p[1],o=G.p[0],r=p.hp/p.max,d=G.diff,more=n=>{for(let j=0;j<n;j++)draw(p)};
 if(isBoss()){p.mana=Math.min(cap(p),p.mana+5);const ph=r<=.35?3:r<=.65?2:1;
  if(ph>=2&&!(G.ph>=2)){G.ph=2;p.mana=cap(p);more(1);p.mon.forEach(m=>{m.hp=m.c.h;m.c={...m.c,a:m.c.a+300}});say('👑 บอสร่างที่ 2!','#ff5a3a');lg('👑 บอสร่างที่ 2: มานาเต็ม จั่ว 1 มอนฟื้น HP เต็ม ATK +300')}
  if(ph>=3&&G.ph<3){G.ph=3;p.mana=cap(p);more(2);p.hp=Math.min(p.max,p.hp+Math.round(p.max*.15));o.mon.forEach(m=>m.hp-=600);
   const j=p.deck.findIndex(c=>c.t=='m'&&c.s>=3);if(j>=0&&p.mon.length<G.Z){const m=mk(p.deck.splice(j,1)[0]);m.ha=9;p.mon.push(m)}
   say('🔥 บอสร่างสุดท้าย!','#ff3a2a');lg('🔥 ร่างสุดท้าย: มอนคุณเสีย HP 600 · บอสฟื้น LP 15% จั่ว 2 เรียกมอน 3★');clean();chk()}}
 else if(!G.tw&&!G.rl){if(d==2&&r<=.35){G.rl=1;p.mana=Math.min(cap(p),p.mana+40);more(2);say('⚡ บอทฮึดสู้!','#ff8a6a');lg('⚡ บอทฮึดสู้: มานา +40 จั่ว 2')}else if(d==1&&r<=.25){G.rl=1;more(2);lg('⚡ บอทฮึดสู้: จั่ว 2')}}};
// ---------- เด็คบอทตามความแข็งแรงของเด็คผู้เล่น ----------
const score=c=>c.t=='s'?c.r*10+5:worth(c)/100+c.f.length*4+X.skl(c).length*3+(c.r>=3?8:0);
const group=c=>c.t=='s'?ALL.filter(x=>x.t=='s'):ALL.filter(x=>x.t=='m'&&x.s==c.s);
let mineQ=.3,mine4=0;
const measure=d=>{const cache={},pos=c=>{const key=c.t+(c.s||'');const l=cache[key]||(cache[key]=group(c).map(score).sort((a,b)=>a-b));return l.filter(v=>v<score(c)).length/l.length};
 mineQ=d.reduce((a,c)=>a+pos(c),0)/(d.length||1);mine4=d.some(c=>c.s==4)?1:0};
const NO=['sanct','well1','well3','mfull','mfull2','cap1','cap2','cap3','mega1','mega2','mega3','lastbreath','s1x3','bpact','sacd','equal','redraw','bliz','laststand','mgain','blood'];
const build=diff=>{const q=Math.max(.08,Math.min(.9,diff==3?Math.max(.6,mineQ+.06):mineQ+[-.25,0,.15][diff])),maxR=diff==3?4:diff==2?3:mineQ>.55?3:diff+1,n={},ids=[];
 const take=(pool,k)=>{pool=pool.filter(c=>c.r<=maxR).sort((a,b)=>score(a)-score(b));if(!pool.length)return;const lo=Math.max(0,Math.floor((q-.15)*pool.length)),hi=Math.min(pool.length,Math.ceil((q+.15)*pool.length)+3),win=pool.slice(lo,hi);
  for(let j=0,g=0;j<k&&g<300;g++){const c=pick(g<150?win:pool);if((n[c.id]||0)<(c.r>=3?1:2)){n[c.id]=(n[c.id]||0)+1;ids.push(c.id);j++}}};
 const mon=s=>M.filter(c=>c.s==s),sp=S.filter(c=>!NO.includes(c.k)&&(diff>0||['heal','burn','draw','guard','aura'].includes(c.k)));
 const big=diff==0?2:diff==1?3:diff==2?4:5,four=mine4&&diff>=2?1:0;
 take(mon(1),14);take(mon(2),9);take(mon(3),big);take(mon(4),four);take(sp,40-ids.length);
 const a=shuf(ids),f=[];for(let k=0;k<2;k++){const j=a.findIndex(x=>BY[x].t=='m'&&BY[x].s==1);if(j>=0)f.push(a.splice(j,1)[0])}return[...f,...a].map(x=>BY[x])};
const _dk=deckOf;deckOf=function(own,diff){if(own){const d=_dk(own,diff);measure(d);return d}if(window.TW||window.PV)return _dk(own,diff);return build(diff)};
const _st=start;start=function(){_st();if(!G||window.PV||!isBoss())return;const e=G.p[1];if(!G.tw){e.max=Math.round(e.max*1/50)*50;e.hp=e.max}draw(e);R()};
})();
