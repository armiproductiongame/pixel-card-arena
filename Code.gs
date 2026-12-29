// Pixel Card Arena - Google Apps Script backend
const H={Users:['name','pw','gold','exp','wins','losses','created','decks','email'],UserCards:['name','cardId','count'],
 Monsters:['id','name','emoji','stars','atk','def','hp','rarity','effects'],Spells:['id','name','emoji','type','value','rarity']};
const SS=()=>SpreadsheetApp.getActive();
function setup(){for(const n in H){const s=SS().getSheetByName(n)||SS().insertSheet(n);
 s.getRange(1,1,1,H[n].length).setValues([H[n]]).setFontWeight('bold');s.setFrozenRows(1)}}
function doGet(){setup();return HtmlService.createHtmlOutputFromFile('Index').setTitle('Pixel Card Arena')
 .addMetaTag('viewport','width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)}
function doPost(e){return ContentService.createTextOutput(api(e.postData.contents)).setMimeType(ContentService.MimeType.JSON)}
function api(str){let q;try{q=JSON.parse(str)}catch(e){return JSON.stringify({err:'bad request'})}
 if(q.a==='rpoll')return JSON.stringify(longPoll(q));
 const l=LockService.getScriptLock();l.waitLock(20000);
 try{return JSON.stringify(route(q))}catch(e){return JSON.stringify({err:String(e)})}finally{l.releaseLock()}}
function longPoll(q){const t0=Date.now(),max=Math.min(q.maxms==null?5000:q.maxms,8000),o=q.who==='h'?'g':'h',C=CacheService.getScriptCache();
 C.put('b_'+q.code+q.who,String(Date.now()),600);let r,nl;
 for(;;){r=rget(q.code);if(!r)return{err:'ห้องหายไป'};if(q.n!==(q.who==='h'?r.h:r.g))return{err:'ไม่ใช่ผู้เล่นในห้องนี้'};
  nl=r.log.filter(x=>x.n>q.since&&x.w!==q.who);if(nl.length||(q.wj&&r.g&&r.gd)||Date.now()-t0>=max)break;Utilities.sleep(150)}
 const ts=+C.get('b_'+q.code+o)||0;
 return{g:r.g,gd:r.gd,room:{h:r.h,g:r.g,seed:r.seed,hp:r.hp,z:r.z,hd:r.hd,gd:r.gd},log:nl.map(x=>({n:x.n,a:x.a})),ob:ts?Date.now()-ts:0}}
function tbl(n){const v=SS().getSheetByName(n).getDataRange().getValues(),h=v.shift();
 return v.filter(r=>r[0]!=='').map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]])))}
function addRows(n,rows){if(rows.length){const s=SS().getSheetByName(n);s.getRange(s.getLastRow()+1,1,rows.length,rows[0].length).setValues(rows)}}
function rewrite(n,rows){const s=SS().getSheetByName(n);if(s.getLastRow()>1)s.getRange(2,1,s.getLastRow()-1,s.getLastColumn()).clearContent();if(rows.length)s.getRange(2,1,rows.length,rows[0].length).setValues(rows)}
const rget=c=>{const v=CacheService.getScriptCache().get('r_'+c);return v?JSON.parse(v):null};
const rput=(c,r)=>CacheService.getScriptCache().put('r_'+c,JSON.stringify(r),21600);
function findUser(n){const s=SS().getSheetByName('Users'),v=s.getDataRange().getValues();
 const m=String(n).toLowerCase();for(let i=1;i<v.length;i++)if(String(v[i][0])===n||(m.indexOf('@')>0&&String(v[i][8]||'').toLowerCase()===m))return{s,row:i+1,v:v[i]}}
function route(q){
 if(q.a==='cards')return{m:tbl('Monsters'),s:tbl('Spells'),ver:PropertiesService.getScriptProperties().getProperty('ver')||''};
 if(q.a==='seed'){const mr=q.m.map(c=>[c.id,c.n,c.e,c.s,c.a,c.d,c.h,c.r,c.f]),sr=q.s.map(c=>[c.id,c.n,c.e,c.k,c.v,c.r]);
  if(q.force&&PropertiesService.getScriptProperties().getProperty('ver')!=='2'){rewrite('Monsters',mr);rewrite('Spells',sr);PropertiesService.getScriptProperties().setProperty('ver',String(q.ver||'1'));return{ok:1}}
  const hm=new Set(tbl('Monsters').map(r=>String(r.id))),hs=new Set(tbl('Spells').map(r=>String(r.id)));
  addRows('Monsters',mr.filter(r=>!hm.has(r[0])));addRows('Spells',sr.filter(r=>!hs.has(r[0])));return{ok:1}}
 if(q.a==='rsend'){const r=rget(q.code);if(!r)return{err:'ห้องหายไป'};if(q.n!==r.h&&q.n!==r.g)return{err:'ไม่ใช่ผู้เล่นในห้องนี้'};
  (q.acts||[q.act]).forEach(a=>r.log.push({n:r.log.length+1,w:q.who,a}));rput(q.code,r);return{ok:1}}
 const u=findUser(q.n);
 if(q.a==='register'){if(u)return{err:'ชื่อนี้ถูกใช้แล้ว'};const em=String(q.email||'').toLowerCase();if(!/^[^\s@=]+@\S+\.\S+$/.test(em))return{err:'กรุณาใส่อีเมลให้ถูกต้อง'};if(/^[=+\-]/.test(em))return{err:'กรุณาใส่อีเมลให้ถูกต้อง'};if(findUser(em))return{err:'อีเมลนี้ถูกใช้แล้ว'};if(/^[=+\-]|@/.test(q.n))return{err:'ชื่อผู้ใช้ไม่ถูกต้อง'};
  addRows('Users',[[q.n,q.p,1000,0,0,0,new Date(),'',em]]);return{u:{gold:1000,exp:0,w:0,l:0,col:{}}}}
 if(!u||String(u.v[1])!==q.p)return{err:'ชื่อหรือรหัสผ่านไม่ถูกต้อง'};
 if(q.a==='login'){const col={};q.n=String(u.v[0]);tbl('UserCards').filter(r=>String(r.name)===q.n).forEach(r=>col[r.cardId]=+r.count);
  let dj={};try{dj=JSON.parse(u.v[7]||'{}')}catch(e){}
  return{name:String(u.v[0]),u:{gold:+u.v[2],exp:+u.v[3],w:+u.v[4],l:+u.v[5],col,decks:dj.d,act:dj.a||0,tw:dj.t}}}
 if(q.a==='save'){u.s.getRange(u.row,3,1,4).setValues([[q.gold,q.exp,q.w,q.l]]);u.s.getRange(u.row,8).setValue(JSON.stringify({d:q.decks||[],a:q.act||0,t:q.tw||null}));
  const s=SS().getSheetByName('UserCards'),v=s.getDataRange().getValues();
  const keep=v.filter((r,i)=>i===0||String(r[0])!==q.n).concat(Object.keys(q.col).map(k=>[q.n,k,q.col[k]]));
  s.clearContents();s.getRange(1,1,keep.length,3).setValues(keep);return{ok:1}}

 if(q.a==='rnew'){let c;do{c=Math.random().toString(36).slice(2,6).toUpperCase()}while(rget(c));
  rput(c,{h:q.n,g:null,seed:Math.floor(Math.random()*1e9),hp:q.hp,z:q.z,hd:q.deck,gd:null,log:[],b:{}});return{code:c}}
 if(q.a==='rjoin'){const r=rget(q.code);if(!r)return{err:'ไม่พบห้อง'};if(r.g&&r.g!==q.n)return{err:'ห้องเต็มแล้ว'};if(r.h===q.n)return{err:'เข้าห้องของตัวเองไม่ได้'};
  r.g=q.n;r.gd=q.deck;rput(q.code,r);return{room:{h:r.h,g:r.g,seed:r.seed,hp:r.hp,z:r.z,hd:r.hd,gd:r.gd}}}
 return{err:'unknown action'}}
