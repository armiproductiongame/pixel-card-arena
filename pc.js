// PC UI + รูปจาก assets/ (ถ้าไม่มีไฟล์ จะใช้กราฟิกเดิม)
(()=>{
const scr=n=>{document.body.dataset.scr=n;document.body.classList.remove('night');const a=BG[n];if(a)document.body.style.setProperty('--art',`url(${a}) center/cover fixed`);else document.body.style.removeProperty('--art')};
const probe=(src,ok)=>{const i=new Image();i.onload=()=>ok(i);i.src=src};
// ---------- ภาพพื้นหลัง / การ์ด / เอฟเฟกต์ ----------
const BG={};['title','menu','play','pvp','shop','battle'].forEach(n=>['jpg','png'].forEach(x=>probe(`assets/bg/${n}.${x}`,()=>{BG[n]=`assets/bg/${n}.${x}`;if(document.body.dataset.scr==n)scr(n)})));
const FX={lpfire:8,hit:6,summon:6,heal:6,burn:6,bolt:4,poison:6,curse:6,mana:6,shield:4,levelup:6,death:6},READY={};
const SRC={};
const toAlpha=(k,i)=>{try{const n=FX[k],h=Math.min(256,i.naturalHeight),c=document.createElement('canvas');c.width=h*n;c.height=h;const x=c.getContext('2d');x.drawImage(i,0,0,c.width,h);
 const d=x.getImageData(0,0,c.width,h),a=d.data;for(let p=0;p<a.length;p+=4){let m=Math.max(a[p],a[p+1],a[p+2]);if(m<12){a[p+3]=0;continue}a[p]=a[p]*255/m;a[p+1]=a[p+1]*255/m;a[p+2]=a[p+2]*255/m;a[p+3]=Math.min(a[p+3],m)}
 x.putImageData(d,0,0);c.toBlob(b=>{if(b){SRC[k]=URL.createObjectURL(b);READY[k]=1}})}catch(e){SRC[k]=`assets/fx/${k}.png`;READY[k]=2}};
Object.keys(FX).forEach(k=>probe(`assets/fx/${k}.png`,i=>{FX[k]=Math.round(i.naturalWidth/i.naturalHeight)||FX[k];toAlpha(k,i)}));
const playFx=(k,r)=>{if(!READY[k])return false;const n=FX[k],d=document.createElement('div');d.className='fxs';d.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;background-image:url(${SRC[k]});${READY[k]==2?'mix-blend-mode:screen;':''}background-size:${n*100}% 100%`;document.body.appendChild(d);
 d.animate([{backgroundPositionX:'0%'},{backgroundPositionX:'100%'}],{duration:n*95,easing:`steps(${n},jump-none)`,fill:'forwards'}).onfinish=()=>d.remove();return true};
const BY_GLYPH=[['✚','heal'],['🔥','burn'],['⚡','bolt'],['☠','poison'],['🌀','curse'],['🔮','curse'],['💧','mana'],['🛡','shield'],['💀','death'],['⭐','levelup']];
window.playFx=(k,r)=>playFx(k,r)||(k=='lpfire'&&playFx('burn',r));
// อิโมจิเอฟเฟกต์แบบเก่าถูกซ่อนทั้งหมด ใช้ภาพจาก assets/fx แทน
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(e=>{const c=e.classList;if(!c)return;
 if(c.contains('fl')){e.style.display='none';return}
 let k=null;if(c.contains('tn'))k='hit';else if(c.contains('mc')||c.contains('bur')){const t=e.textContent;e.style.visibility='hidden';
  if(t.includes('💥')||(c.contains('mc')&&t.includes('🔥')))return;k=(BY_GLYPH.find(g=>t.includes(g[0]))||[0,'summon'])[1]}
 if(k&&playFx(k,e.getBoundingClientRect()))e.style.visibility='hidden'}))).observe(document.body,{childList:true});
// ---------- หน้าจอ ----------
const html=h=>{$('#app').innerHTML=h};
let started=0;
const logo='<div class="pn ttl-logo">PIXEL CARD<br>ARENA</div>';
loginScr=function(){U=null;scr('title');
 if(!started){html(`<div class="ctr" style="padding-top:8vh">${logo}<div class="press" onclick="pcStart()">PRESS START · CLICK TO START</div></div>`);return}
 html(`<div class="ctr">${logo}</div><div class="pn auth"><h2 class="ctr">เข้าสู่ระบบ</h2><input id="un" placeholder="ชื่อผู้ใช้ หรือ อีเมล"><input id="pw" type="password" placeholder="รหัสผ่าน"><button class="gbtn red" onclick="login(0)">เข้าสู่ระบบ</button><button class="gbtn" onclick="regScr()">สมัครสมาชิกใหม่</button><div id="msg" class="mut ctr"></div></div>`)};
window.pcStart=()=>{started=1;loginScr()};
window.regScr=()=>{scr('title');html(`<div class="ctr">${logo}</div><div class="pn auth"><h2 class="ctr">สมัครสมาชิก</h2><input id="em" type="email" placeholder="อีเมล"><input id="un" maxlength="16" placeholder="ชื่อผู้ใช้งาน (3–16 ตัว)"><input id="pw" type="password" placeholder="รหัสผ่าน (6 ตัวขึ้นไป)"><input id="pw2" type="password" placeholder="ยืนยันรหัสผ่าน"><button class="gbtn red" onclick="doReg()">สมัครสมาชิก</button><button class="gbtn" onclick="loginScr()">กลับหน้าเข้าสู่ระบบ</button><div id="msg" class="mut ctr"></div></div>`)};
window.doReg=async()=>{const e=$('#em').value.trim().toLowerCase(),n=$('#un').value.trim(),p=$('#pw').value,say=t=>$('#msg').textContent=t;
 if(!/^\S+@\S+\.\S+$/.test(e))return say('รูปแบบอีเมลไม่ถูกต้อง');if(!/^[^<>&"'@]{3,16}$/.test(n))return say('ชื่อผู้ใช้ต้องยาว 3–16 ตัว และห้ามมี @ < > & หรือเครื่องหมายคำพูด');if(p.length<6)return say('รหัสผ่านต้องยาวอย่างน้อย 6 ตัว');if(p!=$('#pw2').value)return say('รหัสผ่านไม่ตรงกัน');
 window.REGMAIL=e;await login(1);window.REGMAIL='';if(U&&!U.email){U.email=e}};
const _menu=menu;menu=function(){_menu();scr('menu');const t=($('#app .ttl')||{}).textContent||'',e=U.exp,L=lv(e),lo=(L-1)**2*100,hi=L*L*100;
 const b=(f,l,c='')=>`<button class="gbtn ${c}" onclick="${f}">${l}</button>`;
 html(`<div class="menu"><div class="pn prof"><div class="av">🧙</div><b style="font-size:19px">${UN}</b><br>LEVEL ${L}<br><small>${t}</small><div class="xp">EXP ${e} / ${hi}<i style="width:${Math.min(100,(e-lo)/(hi-lo)*100)}%"></i></div><p>💰 ${U.gold.toLocaleString()} &nbsp; 🏆 ${U.w} &nbsp; 💀 ${U.l}</p></div>
 <div class="logo-col">${logo}</div><div>${b('setup()','⚔️ PLAY','red')}${b('towerUI()','🏰 TOWER')}${b('pvpUI()','🗡️ PVP')}${b('shop()','🎁 PACKS')}${b('deckUI()','🃏 DECK')}${b('coll()','📚 CARDS')}${b('loginScr()','🚪 QUIT')}</div></div>`)};
// ---------- เลือกดวล / PVP ----------
const sel=(id,opts,cur)=>`<div class="opts">${opts.map(([v,t,s,c])=>`<div class="opt ${c||''} ${v==cur?'on':''}" onclick="pick1('${id}','${v}',this)">${t}${s?`<small>${s}</small>`:''}</div>`).join('')}</div><select id="${id}" hidden>${opts.map(([v])=>`<option value="${v}" ${v==cur?'selected':''}></option>`).join('')}</select>`;
window.pick1=(id,v,el)=>{$('#'+id).value=v;[...el.parentNode.children].forEach(x=>x.classList.toggle('on',x===el))};
const LP=[[5000,'❤️ 5,000 LP'],[10000,'❤️❤️ 10,000 LP'],[15000,'❤️❤️❤️ 15,000 LP'],[20000,'❤️❤️❤️❤️ 20,000 LP']],SL=[[3,'▯▯▯ 3 ช่อง','ดวลเร็ว'],[4,'▯▯▯▯ 4 ช่อง','สนามกลยุทธ์']];
const sec=(t,x)=>`<div class="pn sec"><h3>${t}</h3>${x}</div>`,head=(t,s)=>`<div class="wallet pn">💰 ${U.gold.toLocaleString()} · LV ${lv(U.exp)}</div><div class="ctr"><div class="ttl-logo pn" style="font-size:40px;padding:10px 60px">${t}</div><div>${s}</div></div>`;
window.setup=()=>{scr('play');const dk=(U.decks||[]).map((d,k)=>[k,d.n,d.c.length+'/40']);
 html(head('PLAY','PREPARE FOR BATTLE')+sec('⚔️ 1. ความยาก',sel('df',[[0,'🛡️ EASY','สำหรับมือใหม่'],[1,'⚔️ NORMAL','มาตรฐาน'],[2,'💀 HARD','บอทฉลาดขึ้น'],[3,'🔥 BOSS','ไร้ความปรานี','hot']],1))+sec('❤️ 2. LP เริ่มต้น',sel('hpo',LP,5000))+sec('🃏 3. ช่องการ์ด',sel('zn',SL,3))+(dk.length?sec('📚 4. เด็ค',sel('dk',dk,U.act||0)):'')+`<div class="bar2"><button class="gbtn" onclick="menu()">↩ กลับเมนู</button><button class="gbtn big" onclick="start()">⚔️ START GAME</button><span style="width:240px"></span></div>`)};
window.pvpUI=()=>{if(!window.RQ)return alert('PVP ต้องตั้งค่า Firebase หรือ API_URL ใน config.js ก่อน');scr('pvp');
 html(head('PVP ARENA','CHALLENGE ANOTHER PLAYER')+sec('❤️ 1. LP เริ่มต้น',sel('ph',LP,5000))+sec('🃏 2. ช่องการ์ด',sel('pz',SL,3))+sec('ใส่รหัสห้องของเพื่อน',`<div class="opts"><input id="pc" maxlength="5" placeholder="รหัสเชิญ" style="width:360px;text-transform:uppercase;font-size:22px;letter-spacing:6px"><button class="gbtn" style="width:200px;margin:0" onclick="pvJoin()">🔑 JOIN GAME</button></div>`)+`<div class="bar2"><button class="gbtn" onclick="menu()">↩ กลับเมนู</button><button class="gbtn big" onclick="pvCreate()">⚔️ CREATE ROOM</button><span style="width:240px"></span></div>`)};
const wrap=(f,n)=>function(...a){scr(n);return f.apply(this,a)};
start=wrap(start,'battle');shop=wrap(shop,'shop');coll=wrap(coll,'shop');window.deckUI=wrap(window.deckUI,'shop');window.towerUI=wrap(window.towerUI,'play');
loginScr();
})();
