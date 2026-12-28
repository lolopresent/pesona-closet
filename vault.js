// Photo albums, backups, deletion and restoring. Loaded the first time one of them is used.
import {P,S,settings,library,context,power,esc,token,pause,safe,desc,nameOf,thumb,icon,btn,find,fail,save,blocked,header,NOTICE,setScreen,notify,flash,report,openList,armed,invalidate,extraBooks,setExtras,reloadFace,personaFiles,syncPersonas,markDirty} from './index.js';

const button=(action,html,cls='',extra='',label='')=>btn(action,html,cls,label).replace('<button ',`<button data-vault="1" ${extra} `);
const photoURL=id=>P.getUserAvatar(encodeURIComponent(id));
const post=(url,body)=>fetch(url,{method:'POST',headers:context().getRequestHeaders(),body:JSON.stringify(body)});

/* ---------- files in the SillyTavern account ---------- */
function albumName(id){
 const slot=settings().albumSlots?.[id];
 if(typeof slot==='string'&&/^[a-f0-9]{32}$/.test(slot))return 'new-'+slot;
 const bytes=new TextEncoder().encode(id),code=Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
 if(code.length<=180)return code;
 let a=17,b=31;
 for(const x of bytes){a=Math.imul(a^x,16777619);b=Math.imul(b+x,65599)}
 return code.slice(0,140)+'-'+(a>>>0)+'-'+(b>>>0);
}
function fileName(k){
 if(k==='index')return 'pc-v1-index.txt';
 if(/^info\/[0-9a-f]{32}$/.test(k))return 'pc-info-'+k.slice(5)+'.txt';
 if(k.startsWith('album/'))return 'pc-album-'+albumName(k.slice(6))+'.txt';
 if(k.startsWith('image/')){if(!IMAGE.test(k.slice(6)))fail('보관함 키 오류');return 'pc-bimg-'+k.slice(6)}
 if(!/^(?:full\/|tiny\/)?[0-9a-f]{32}$/.test(k))fail('보관함 키 오류');
 if(k.startsWith('full/'))return 'pc-photo-'+k.slice(5)+'.png';
 if(k.startsWith('tiny/'))return 'pc-thumb-'+k.slice(5)+'.webp';
 return 'pc-backup-'+k+'.txt';
}
// Backup pictures are stored once per content (hash.ext) and shared by the backups that hold the same picture.
const IMAGE=/^[0-9a-f]{32}\.(?:png|jpg|webp|gif|avif)$/;
const EXT={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif','image/avif':'avif'};
const hex=bytes=>Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
// SHA-256 where the page allows it (https or localhost); on a plain-http server, four 32-bit running sums instead.
async function fingerprint(data){
 const bytes=data instanceof Blob?new Uint8Array(await data.arrayBuffer()):data;
 if(crypto.subtle)return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).slice(0,32);
 let a=0x811c9dc5,b=bytes.length|0,c=17,d=31;
 for(let i=0;i<bytes.length;i++){const x=bytes[i];a=Math.imul(a^x,16777619);b=Math.imul(b^x,0x5bd1e995)^(b>>>13);c=Math.imul(c+x,65599);d=Math.imul(d^x,0x27d4eb2d)+i|0}
 return [a,b,c,d].map(n=>(n>>>0).toString(16).padStart(8,'0')).join('');
}
const stored=async k=>(await fetch('/user/files/'+fileName(k),{method:'HEAD',cache:'no-store'}).catch(()=>null))?.ok===true;
const dataURL=blob=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.readAsDataURL(blob)});
async function io(k,v){
 const name=fileName(k),path='/user/files/'+name,optional=k==='index'||k.startsWith('info/')||k.startsWith('album/');
 if(v===undefined){
  const r=await fetch(path,{cache:'no-store'});
  if(r.status===404&&optional)return undefined;
  if(!r.ok)fail('실리태번 보관함을 불러올 수 없어요.');
  if(!name.endsWith('.txt'))return r.blob();
  const data=await r.json();
  if(k.startsWith('album/')){
   if(data.owner!==k.slice(6)||!Array.isArray(data.keys)||!data.keys.every(x=>/^[0-9a-f]{32}$/.test(x)))fail('사진 목록을 확인하세요.');
   return data.keys;
  }
  if(optional)return data;
  if(typeof data.image==='string'){
   if(!IMAGE.test(data.image))fail('백업 형식 오류');
   data.blob=await io('image/'+data.image);return data;
  }
  // Backups made before 1.2.1 keep the picture inside the record.
  if(!/^data:image\/(?:png|jpeg|webp|gif|avif);base64,/i.test(data.blob))fail('백업 형식 오류');
  data.blob=await (await fetch(data.blob)).blob();return data;
 }
 let payload={path};
 if(v!==null){
  if(k.startsWith('album/'))v={owner:k.slice(6),keys:v};
  const blob=v instanceof Blob?v:new Blob([JSON.stringify(v)],{type:'text/plain'});
  payload={name,data:(await dataURL(blob)).split(',')[1]};
 }
 const r=await post('/api/files/'+(v===null?'delete':'upload'),payload);
 if(v===null&&r.status===404)return; // already gone: nothing left to delete
 if(!r.ok)fail('실리태번 파일 저장 실패 ('+r.status+').');
 if(v!==null&&(await r.json()).path.replace(/^\/?/,'/')!==path)fail('실리태번 파일 경로가 달라요.');
}
async function records(prefix){
 const r=await post('/api/files/list',{prefix});
 if(!r.ok)fail('계정 파일 목록을 확인할 수 없어요. 실리태번 버전을 확인하세요.');
 const names=await r.json();if(!Array.isArray(names))fail('잘못된 파일 목록이에요.');
 return names.filter(n=>typeof n==='string'&&n.startsWith(prefix));
}
// Photos added on this device by version 1.0.0.
async function localRead(k){
 const db=await new Promise((resolve,reject)=>{
  const req=indexedDB.open('persona-closet-'+settings().space,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('files');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
 try{return await new Promise((resolve,reject)=>{const r=db.transaction('files').objectStore('files').get(k);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
 finally{db.close()}
}

/* ---------- albums ---------- */
export async function albumRead(id){
 const prefix='pc-links-'+albumName(id)+'-',[base,files]=await Promise.all([io('album/'+id),records(prefix)]);
 const set=new Set(base||[]),drop=new Set();
 for(const f of files){const m=f.slice(prefix.length).match(/^(add|drop)-([0-9a-f]{32})\.txt$/);if(m)(m[1]==='add'?set:drop).add(m[2])}
 return [...set].filter(k=>!drop.has(k));
}
async function linkPhoto(id,k,op='add'){
 const r=await post('/api/files/upload',{name:'pc-links-'+albumName(id)+'-'+op+'-'+k+'.txt',data:btoa(op)});
 if(!r.ok)fail('사진을 보관함에 연결하지 못했어요.');
}
export async function original(id){
 const r=await fetch(photoURL(id),{cache:'no-store'});if(!r.ok)fail('기존 사진을 불러오지 못했어요.');
 const b=await r.blob();if(!b.type.startsWith('image/'))fail('사진 파일을 확인해 주세요.');return b;
}
async function sendPhoto(blob,id){
 const body=new FormData();body.append('avatar',blob,'avatar.png');body.append('overwrite_name',id);
 const r=await fetch('/api/avatars/upload',{method:'POST',headers:context().getRequestHeaders({omitContentType:true}),body});
 if(!r.ok||(await r.json()).path!==id)fail('사진 저장을 확인하지 못했어요.');
}
export async function live(id){
 const files=await personaFiles(true);
 if(!files.includes(id)||blocked.has(id))fail('이 페르소나가 더 이상 없어요.');
}
export async function create(data,blob){
 const id='pc-'+token()+'.png';
 await sendPhoto(blob,id);
 await P.initPersona(id,data.name,data.text,data.title||'',{position:data.position,depth:data.depth,role:data.role,lorebook:typeof data.lorebook==='string'?data.lorebook:''});
 if(data.connections)desc(id).connections=structuredClone(data.connections);
 if(data.album?.length)try{await io('album/'+id,data.album)}catch{toastr.warning('페르소나는 만들었지만 사진 보관함은 복사하지 못했어요.')}
 save();await syncPersonas(id);return id;
}
// Read only the picture's size first, so a large photo is decoded straight to about the size we keep.
const sizeOf=file=>new Promise(resolve=>{
 const url=URL.createObjectURL(file),img=new Image();img.decoding='async';
 img.onload=img.onerror=()=>{URL.revokeObjectURL(url);resolve(img.naturalWidth&&img.naturalHeight?[img.naturalWidth,img.naturalHeight]:null)};
 img.src=url;
});
async function decode(file){
 const size=await sizeOf(file);
 if(size){
  // Long side 1200 for the photo, short side at least 144 for the thumbnail. One side only, so the browser keeps the shape.
  const [w,h]=size,scale=Math.min(1,Math.max(1200/Math.max(w,h),144/Math.min(w,h)));
  if(scale<1)try{return await createImageBitmap(file,w>=h?{resizeWidth:Math.round(w*scale),resizeQuality:'high'}:{resizeHeight:Math.round(h*scale),resizeQuality:'high'})}catch{}
 }
 return createImageBitmap(file);
}
async function convert(file){
 if(file.size>32*1024*1024)fail('사진당 32MB까지 가능해요.');
 const bitmap=await decode(file).catch(()=>fail('이 사진은 열 수 없어요. 다른 사진을 넣어 주세요.'));
 try{
  const scale=Math.min(1,1200/Math.max(bitmap.width,bitmap.height));
  const draw=(w,h,type,q,crop)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
   crop?x.drawImage(bitmap,(bitmap.width-crop)/2,(bitmap.height-crop)/2,crop,crop,0,0,w,h):x.drawImage(bitmap,0,0,w,h);return new Promise(ok=>c.toBlob(ok,type,q))};
  const full=await draw(Math.max(1,Math.round(bitmap.width*scale)),Math.max(1,Math.round(bitmap.height*scale)),'image/png');
  const tiny=await draw(144,144,'image/webp',.87,Math.min(bitmap.width,bitmap.height));
  if(!full||!tiny)fail('이미지 변환에 실패했어요.');
  return {full,tiny};
 }finally{bitmap.close()}
}
export const portrait=async file=>(await convert(file)).full;
async function keep(file){
 const {full,tiny}=await convert(file),k=token();await io('full/'+k,full);await io('tiny/'+k,tiny);return k;
}
export async function gallery(id){
 S.active=id;
 setScreen('gallery',header(nameOf(id)+' · 사진','back')+NOTICE+`<div class="gallery"><div><img alt="지금 사진" src="${esc(thumb(id))}"><small>지금 사진</small></div></div><input type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" hidden style="display:none">${button('add',icon('image-plus')+'사진 넣기','key')}`);
 notify('사진을 여러 장 넣어 두고, 눌러서 바꿔요.');
 const page=S.epoch,album=await albumRead(id);if(page!==S.epoch)return;
 find('.gallery').insertAdjacentHTML('beforeend',album.map(k=>button('replace',`<img alt="" loading="lazy" decoding="async" src="/user/files/${fileName('tiny/'+k)}">`,'',`data-photo="${k}"`,'이 사진으로 바꾸기')).join(''));
 if(album.length)S.panel.insertAdjacentHTML('beforeend',button('manage','보관함에서 빼기','line'));
 find('input[type=file]').onchange=e=>addFiles(id,[...e.target.files]).catch(report);
 const old=settings().albumSlots?.[id]?null:await localRead('album/'+id).catch(()=>null);
 if(page===S.epoch&&old?.some(k=>!album.includes(k)))S.panel.insertAdjacentHTML('beforeend',button('migrate','이 기기에 있던 예전 사진 가져오기','line'));
}
async function addFiles(id,files){
 if(!files.length)return;
 const album=await albumRead(id);let done=0;
 if(!album.length)await linkPhoto(id,await keep(await original(id)));
 for(const f of files){
  if(blocked.has(id))break;
  try{await linkPhoto(id,await keep(f));done++}catch{break}
  if(S.active===id)notify(done+' / '+files.length+'장 저장 중…');
  await pause();
 }
 if(S.active===id&&S.screen==='gallery'){await gallery(id);flash(done+'장 넣었어요'+(done<files.length?'. 나머지는 파일 형식과 저장 공간을 확인하세요.':'. 쓸 사진을 누르세요.'))}
}
async function choose(id,k){
 if(!(await albumRead(id)).includes(k))return;
 if(find('.gallery').classList.contains('manage')){await linkPhoto(id,k,'drop');await gallery(id);flash('보관함에서 뺐어요. 지금 쓰는 사진은 그대로예요.');return}
 const file=await io('full/'+k);if(await backup(id,'사진'))await live(id);await sendPhoto(file,id);
 // Only the small picture is waited for; the full-size one and SillyTavern's own list catch up in the background.
 await fetch(thumb(id),{cache:'reload'}).catch(()=>{});reloadFace();
 fetch(photoURL(id),{cache:'reload'}).catch(()=>{});syncPersonas(id);
 if(S.screen==='gallery'&&S.active===id){await gallery(id);flash('사진을 바꿨어요')}
}
async function migrate(id){
 const legacy=await localRead('album/'+id)||[],album=await albumRead(id);let n=0;
 for(const k of legacy){
  if(album.includes(k))continue;
  const full=await localRead('full/'+k),tiny=await localRead('tiny/'+k);if(!full||!tiny)continue;
  await io('full/'+k,full);await io('tiny/'+k,tiny);await linkPhoto(id,k);n++;
 }
 await gallery(id);flash(n+'장 가져왔어요');
}

/* ---------- backups ---------- */
async function allBackups(){
 const [legacy,files]=await Promise.all([io('index'),records('pc-info-')]),entries=(legacy||[]).slice();
 const refs=files.map(f=>f.match(/^pc-info-([0-9a-f]{32})\.txt$/)?.[1]).filter(Boolean);
 for(let i=0;i<refs.length;i+=6)entries.push(...(await Promise.all(refs.slice(i,i+6).map(r=>io('info/'+r)))).filter(Boolean));
 return entries.sort((a,b)=>b.date-a.date);
}
// Returns false when nothing was stored because this persona already has a backup of the same picture.
async function backup(id,kind){
 await live(id);
 const s=library(),blob=await original(id),hash=await fingerprint(blob),image=hash+'.'+(EXT[blob.type]||'png');
 // A photo switch keeps one backup per persona and picture, so switching back and forth adds nothing new.
 const photo=kind==='사진',ref=photo?await fingerprint(new TextEncoder().encode(id+'\n'+hash)):token();
 const picture=stored('image/'+image);
 if(photo&&(await Promise.all([stored(ref),stored('info/'+ref),picture])).every(Boolean))return false;
 if(!(await picture))await io('image/'+image,blob);
 const record={id,name:nameOf(id),...structuredClone(desc(id)),closetExtraBooks:extraBooks(id),closetNote:s.notes[id],closetOrigin:s.origins[id],closetParent:s.parents[id],family:s.families[id]||id,folder:s.locations[id],text:desc(id).description||'',album:await albumRead(id),image,hash};
 await io(ref,record);await io('info/'+ref,{ref,name:record.name,kind,date:Date.now(),id,image});
 if(!(await io('info/'+ref))?.ref)fail('백업을 확인할 수 없어요.');
 return true;
}
export async function remove(id){
 if(!id||blocked.has(id))return;
 if(P.user_avatar===id)fail('먼저 다른 페르소나로 바꿔 주세요.');
 const name=nameOf(id),ctx=context(),chat=ctx.chatMetadata,turn=S.epoch;
 notify('백업하고 지우는 중…');
 await backup(id,'삭제');
 if(turn!==S.epoch||blocked.has(id)||nameOf(id)!==name||chat!==context().chatMetadata)fail('그사이 화면이 바뀌어서 지우지 않았어요.');
 if(P.user_avatar===id)fail('지금 쓰고 있는 페르소나예요.');
 const r=await post('/api/avatars/delete',{avatar:id});if(!r.ok)fail('지우지 못했어요. 백업은 남아 있어요.');
 const p=power();delete p.personas[id];delete p.persona_descriptions[id];if(p.default_persona===id)p.default_persona=null;
 const locked=chat===context().chatMetadata&&chat.persona===id;if(locked)delete chat.persona;
 markDirty();invalidate(id);save();
 const event=ctx.eventTypes.PERSONA_DELETED;if(event)await ctx.eventSource.emit(event,{avatarId:id,name});
 if(locked)await ctx.saveMetadata();
 await syncPersonas();
 if(S.screen==='list')flash('「'+name+'」 지웠어요. 설정에서 되살릴 수 있어요');
}
export async function bin(known){
 setScreen('bin',header('되살리기','preferences')+NOTICE);notify('불러오는 중…');
 const page=S.epoch,list=known||await allBackups();if(page!==S.epoch)return;
 S.panel.insertAdjacentHTML('beforeend',list.map(x=>`<div class="backup" data-ref="${esc(x.ref)}"><div>${esc(x.name)}<small>${x.kind==='사진'?'사진 바꾸기 전':'지움'} · ${new Date(x.date).toLocaleString('ko',{dateStyle:'medium',timeStyle:'short'})}</small></div>${button('restore','되살리기','line')}${button('purge',icon('trash'),'ic quiet','','백업 완전히 지우기')}</div>`).join(''));
 notify(list.length?'되살리면 새 페르소나로 돌아와요.':'지운 페르소나가 없어요.');
}
async function restore(ref){
 const entry=await io(ref),id=await create(entry,entry.blob),s=library();
 s.families[id]=entry.family||entry.id;
 if(Array.isArray(entry.closetExtraBooks))setExtras(id,entry.closetExtraBooks);
 if(typeof entry.closetNote==='string')s.notes[id]=entry.closetNote;
 if(entry.closetOrigin)s.origins[id]=entry.closetOrigin;else delete s.origins[id];
 if(entry.closetParent&&safe(entry.closetParent)&&power().personas[entry.closetParent])s.parents[id]=entry.closetParent;
 if(entry.folder&&s.folders[entry.folder])s.locations[id]=entry.folder;
 s.recent[id]=Date.now();save();openList();flash('「'+entry.name+'」 되살렸어요');
}
// The record goes first and the list entry last, so a half-finished purge can simply be pressed again.
// A picture file is deleted only when no other backup still uses it.
async function purge(ref){
 const list=await allBackups(),image=list.find(x=>x.ref===ref)?.image;
 await io(ref,null);
 if(typeof image==='string'&&IMAGE.test(image)&&!list.some(x=>x.ref!==ref&&x.image===image))await io('image/'+image,null);
 const index=await io('index')||[];
 if(index.some(x=>x.ref===ref))await io('index',index.filter(x=>x.ref!==ref));else await io('info/'+ref,null);
 await bin(list.filter(x=>x.ref!==ref));
}
export async function act(a,b,id){
 const ref=b.closest('[data-ref]')?.dataset.ref;
 if(a==='add')find('input[type=file]').click();
 else if(a==='manage'){const on=find('.gallery').classList.toggle('manage');b.textContent=on?'다 뺐어요':'보관함에서 빼기';notify(on?'뺄 사진을 누르세요.':'쓸 사진을 누르세요.')}
 else if(a==='replace')await choose(id,b.dataset.photo);
 else if(a==='migrate')await migrate(id);
 else if(a==='restore'){b.disabled=true;notify('되살리는 중…');await restore(ref)}
 else if(a==='purge'&&armed(b,'완전히'))await purge(ref);
}
