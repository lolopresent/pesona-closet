// Photo albums, backups, deletion and restoring. Loaded the first time one of them is used.
import {P,S,settings,library,context,power,esc,token,safe,desc,nameOf,thumb,icon,btn,find,fail,save,blocked,header,NOTICE,setScreen,notify,flash,report,openList,armed,invalidate,extraBooks,setExtras,pausedBooks,setPaused,reloadFace,healFaces,personaFiles,syncPersonas,markDirty,faces,leaving,hide,unhide} from './index.js';
import {convert,frameScreen} from './photo.js';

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
// Kept for this visit so the album opens at once; opening it always checks the server again as well.
const albums=new Map(),fulls=new Map();
const known=async id=>albums.get(id)||albumRead(id);
export async function albumRead(id){
 const prefix='pc-links-'+albumName(id)+'-',[base,files]=await Promise.all([io('album/'+id),records(prefix)]);
 const set=new Set(base||[]),drop=new Set();
 for(const f of files){const m=f.slice(prefix.length).match(/^(add|drop)-([0-9a-f]{32})\.txt$/);if(m)(m[1]==='add'?set:drop).add(m[2])}
 const keys=[...set].filter(k=>!drop.has(k));albums.set(id,keys);return keys;
}
async function linkPhoto(id,k,op='add'){
 const r=await post('/api/files/upload',{name:'pc-links-'+albumName(id)+'-'+op+'-'+k+'.txt',data:btoa(op)});
 if(!r.ok)fail('사진을 보관함에 연결하지 못했어요.');
 const keys=albums.get(id);if(keys)albums.set(id,op==='add'?[...keys.filter(x=>x!==k),k]:keys.filter(x=>x!==k));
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
// Photos are named .png whatever they hold, so albums from every version share one naming rule; readers go by content.
async function store(k,{full,tiny}){
 fulls.set(k,full);if(fulls.size>8)fulls.delete(fulls.keys().next().value);
 await Promise.all([io('full/'+k,full),io('tiny/'+k,tiny)]);return k;
}
const fullPhoto=async k=>{let b=fulls.get(k);if(!b){b=await io('full/'+k);fulls.set(k,b);if(fulls.size>8)fulls.delete(fulls.keys().next().value)}return b};
const tinyURL=k=>'/user/files/'+fileName('tiny/'+k);
const tile=k=>button('replace',`<img alt="" loading="lazy" decoding="async" src="${tinyURL(k)}">`,'',`data-photo="${k}"`,'이 사진으로 바꾸기');
const galleryOf=id=>S.screen==='gallery'&&S.active===id?find('.gallery'):null;
export async function gallery(id){
 S.active=id;
 setScreen('gallery',header(nameOf(id)+' · 사진','back')+NOTICE+`<div class="gallery">${button('frame',`<span><img id="nowPhoto" alt="" src="${esc(thumb(id))}"><i>${icon('scan-face')}</i></span><small>지금 사진</small>`,'now','','현재 사진 위치 조정')}</div><input type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" hidden style="display:none"><div class="pair">${button('frame',icon('scan-face')+'사진 위치 조정','line')}${button('add',icon('image-plus')+'사진 넣기','key')}</div><div class="wipe">${button('manage',icon('trash')+'사진 삭제','line')}</div><div class="pair wiping" hidden>${button('manage','취소','line')}${button('wipe','','key wipeBtn')}</div>`);
 notify('눌러서 바꿔요. 얼굴이 잘리면 「사진 위치 조정」을 누르세요.');
 find('input[type=file]').onchange=e=>{const files=[...e.target.files];e.target.value='';if(files.length===1)frameNew(id,files[0]);else addFiles(id,files).catch(report)};
 const page=S.epoch,box=find('.gallery'),now=box.firstElementChild;
 const fill=keys=>{
  for(const b of box.querySelectorAll('[data-photo]'))if(!keys.includes(b.dataset.photo))b.remove();
  now.insertAdjacentHTML('afterend',keys.filter(k=>!box.querySelector(`[data-photo="${k}"]`)).map(tile).join(''));
 };
 if(albums.has(id))fill(albums.get(id));
 const read=albums.get(id);await albumRead(id);if(page!==S.epoch)return;
 // Anything added or taken out here while the server was answering is newer than its answer.
 if(!read||!touched.has(id))fill(albums.get(id));
 const album=albums.get(id),old=settings().albumSlots?.[id]?null:await localRead('album/'+id).catch(()=>null);
 if(page===S.epoch&&old?.some(k=>!album.includes(k)))S.panel.insertAdjacentHTML('beforeend',button('migrate','이 기기에 있던 예전 사진 가져오기','line'));
}
// Personas whose album is being changed right now.
const touched=new Map();
async function touching(id,work){
 touched.set(id,(touched.get(id)||0)+1);
 try{return await work()}finally{const n=touched.get(id)-1;if(n)touched.set(id,n);else touched.delete(id)}
}
// The new photo appears as soon as it is resized; the upload goes on behind it.
function preview(id,tiny){
 const box=galleryOf(id);if(!box)return null;
 const url=URL.createObjectURL(tiny),el=document.createElement('div');el.className='wait';el.innerHTML=`<img alt="" src="${url}">`;box.append(el);
 return {url,el};
}
async function put(id,made,shown,k=token()){
 try{
  await store(k,made);await linkPhoto(id,k);
  const box=galleryOf(id);
  if(box&&!box.querySelector(`[data-photo="${k}"]`)){
   const holder=document.createElement('div');holder.innerHTML=tile(k);const b=holder.firstElementChild;
   if(shown)b.querySelector('img').src=shown.url;
   if(shown?.el.parentNode===box)shown.el.replaceWith(b);else box.append(b);
  }
  return k;
 }finally{shown?.el.remove();if(shown)setTimeout(()=>URL.revokeObjectURL(shown.url),60000)}
}
// The picture a persona had before its first album photo is kept in the album too.
async function keepFirst(id){if(!(await known(id)).length&&!isDefault(id,await photoTag(id)))await put(id,await convert(await original(id)))}
const addFiles=(id,files)=>touching(id,async()=>{
 if(!files.length)return;
 let done=0,bad=0;const say=t=>{if(galleryOf(id))notify(t)},going=new Set(),first=keepFirst(id).catch(()=>{});
 say('사진 넣는 중…');
 for(const f of files){
  if(blocked.has(id))break;
  let made;try{made=await convert(f)}catch{bad++;continue}
  // Resizing goes one by one to save memory; up to three uploads run beside it.
  const job=put(id,made,preview(id,made.tiny)).then(()=>done++,()=>bad++).then(()=>{going.delete(job);if(done+bad<files.length)say((done+bad)+' / '+files.length+'장 넣는 중…')});
  going.add(job);if(going.size>2)await Promise.race(going);
 }
 await Promise.all([first,...going]);
 flash(done+'장 넣었어요'+(bad?'. '+bad+'장은 넣지 못했어요. 파일 형식과 저장 공간을 확인하세요.':galleryOf(id)?'. 쓸 사진을 누르세요.':''));
});

/* ---------- framing ---------- */
function frameNew(id,file){
 const go=use=>frame=>{gallery(id).catch(report);framed(id,{file,frame,use}).catch(report)};
 return frameScreen({title:'사진 위치 조정',source:file,back:()=>gallery(id).catch(report),choices:[['보관함에만','line',go(false)],['이 사진 사용','key',go(true)]]});
}
// Adjusting the photo in use starts from the uncropped picture whenever we still have it.
async function frameNow(id){
 const page=S.epoch;notify('사진을 여는 중…');
 const [tag,album]=await Promise.all([photoTag(id),known(id)]),old=albumPhoto(id,tag,album),saved=library().photoFrames?.[old];
 let file=saved&&await fullPhoto(saved.from).catch(()=>null),start=file?saved:null,from=file?saved.from:old;
 if(!file)file=old?await fullPhoto(old).catch(()=>null):null;
 if(!file){file=await original(id);from=''}
 if(page!==S.epoch)return;
 await frameScreen({title:'사진 위치 조정',source:file,start,back:()=>gallery(id).catch(report),choices:[['이대로 사용','key',frame=>{gallery(id).catch(report);framed(id,{file,frame,use:true,from,old:saved?old:''}).catch(report)}]]});
}
const framed=(id,{file,frame,use,from='',old=''})=>touching(id,async()=>{
 notify('사진을 맞추는 중…');
 const k=token(),first=keepFirst(id).catch(()=>{}),made=await convert(file,frame),shown=preview(id,made.tiny),url=URL.createObjectURL(made.tiny);
 fulls.set(k,made.full);
 // The picture is shown from memory first and sent to the persona while the album copy is still being stored.
 const stored=put(id,made,shown,k).then(async()=>{
  if(faces.get(id)===url)faces.set(id,tinyURL(k));
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  // Keep the uncropped photo too, so the frame can be moved again later without losing anything.
  const whole=await convert(file),src=from||token();if(!from)await io('full/'+src,whole.full);
  const w=whole.size[0],ref=await sizeRatio(from,whole,w);
  (library().photoFrames??={})[k]={from:src,x:frame.x*ref,y:frame.y*ref,w:frame.w*ref};save();
 });
 if(use)choose(id,k,url);
 await Promise.all([stored,first]);
 if(use){
  await jobs.get(id);
  // An earlier crop of the same photo is replaced instead of piling up.
  if(old&&library().photoNow?.[id]?.k===k){await linkPhoto(id,old,'drop');find(`[data-photo="${old}"]`)?.remove()}
 }else flash('보관함에 넣었어요');
});
// Frames are remembered in the pixels of the copy we keep, which may be smaller than the file that was picked.
async function sizeRatio(from,whole,w){if(from)return 1;const b=await createImageBitmap(whole.full),r=b.width/w;b.close();return r}
// Which album photo a persona shows now. The server's file tag proves that nobody has replaced the picture since,
// and then the old picture is already safe in the album and needs no backup.
const photoTag=async id=>{const r=await fetch(photoURL(id),{method:'HEAD',cache:'no-store'});if(!r.ok||blocked.has(id))fail('이 페르소나가 더 이상 없어요.');return r.headers.get('etag')||''};
const albumPhoto=(id,tag,album)=>{const now=library().photoNow?.[id];return now&&tag&&now.tag===tag&&album.includes(now.k)?now.k:''};
// After its photo is deleted a persona shows SillyTavern's default picture, which needs no copy or backup.
const isDefault=(id,tag)=>{const now=library().photoNow?.[id];return !!(now&&tag&&now.tag===tag&&now.k==='default')};
async function markPhoto(id,k){
 const tag=await photoTag(id).catch(()=>''),s=library();if(blocked.has(id))return;
 if(tag)(s.photoNow??={})[id]={k,tag};else if(s.photoNow)delete s.photoNow[id];
 save();
}
// One change at a time for each persona; when several photos are tapped quickly only the last one is sent.
const jobs=new Map(),wanted=new Map();
function show(id,src){
 if(src)faces.set(id,src);else faces.delete(id);
 if(id===P.user_avatar)reloadFace();
 if(galleryOf(id))find('#nowPhoto').src=thumb(id);
}
function choose(id,k,now=''){
 const want={k,before:wanted.get(id)?.before??(faces.get(id)||'')};wanted.set(id,want);
 show(id,now||tinyURL(k));notify('사진을 바꾸는 중…');
 const job=(jobs.get(id)||Promise.resolve()).then(async()=>{
  if(wanted.get(id)!==want)return;
  try{
   await change(id,k,()=>{wanted.get(id).before=tinyURL(k);if(wanted.get(id)===want)flash('사진을 바꿨어요')});
  }catch(e){
   if(wanted.get(id)===want&&!blocked.has(id))show(id,want.before);
   report(e);
  }finally{if(wanted.get(id)===want)wanted.delete(id)}
 });
 jobs.set(id,job);job.finally(()=>{if(jobs.get(id)===job)jobs.delete(id)});
}
async function change(id,k,done){
 const [file,tag,album]=await Promise.all([fullPhoto(k),photoTag(id),known(id)]);
 if(!albumPhoto(id,tag,album)&&!isDefault(id,tag))await backup(id,'사진');
 await sendPhoto(file,id);done();await markPhoto(id,k);
 redraw(id).catch(()=>{});
}
// Show the new picture in SillyTavern's own chat and persona list without rebuilding either.
async function redraw(id){
 const url=context().getThumbnailUrl('persona',id);
 await fetch(url,{cache:'reload'});
 const part='type=persona&file='+encodeURIComponent(id);
 for(const img of document.querySelectorAll('.mes .avatar img,#user_avatar_block img')){
  const src=img.getAttribute('src')||'';if(src.includes(part)&&(src.split(part)[1]||'&')[0]==='&')img.src=url+'&t='+Date.now();
 }
 healFaces(0);
}
/* ---------- deleting photos ---------- */
const picks=box=>[...box.querySelectorAll('[aria-pressed=true]')];
function wipeCount(box){
 const on=picks(box),now=box.querySelector('.now').getAttribute('aria-pressed')==='true',twin=!!box.querySelector('[data-photo][data-now][aria-pressed=true]'),n=on.length-(now&&twin?1:0),b=find('.wipeBtn');
 b.dataset.n=n;b.disabled=!n;b.innerHTML=icon('trash')+(n?n+'장 삭제':'삭제');
 notify(!n?'삭제할 사진을 선택하세요. 여러 장도 가능해요.':now?'현재 사진을 삭제하면 기본 이미지로 바뀌어요. 되돌릴 수 없어요.':'삭제하면 되돌릴 수 없어요.');
}
function manage(id){
 const box=find('.gallery'),on=box.classList.toggle('manage');
 S.panel.querySelector('.pair:not(.wiping)').hidden=on;find('.wipe').hidden=on;find('.wiping').hidden=!on;
 for(const b of box.querySelectorAll('button')){delete b.dataset.now;if(on)b.setAttribute('aria-pressed','false');else b.removeAttribute('aria-pressed')}
 if(!on)return notify('쓸 사진을 누르세요.');
 wipeCount(box);
 // The photo in use is shown twice, on its own and in the album: picking one picks the other.
 Promise.all([photoTag(id),known(id)]).then(([tag,album])=>{
  const k=albumPhoto(id,tag,album),twin=k&&box.querySelector(`[data-photo="${k}"]`);if(!twin||!box.classList.contains('manage'))return;
  twin.dataset.now='1';const now=box.querySelector('.now');
  if(twin.getAttribute('aria-pressed')!==now.getAttribute('aria-pressed')){twin.setAttribute('aria-pressed','true');now.setAttribute('aria-pressed','true');wipeCount(box)}
 }).catch(()=>{});
}
function pick(b){
 const box=find('.gallery'),on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);
 const twin=box.querySelector('[data-photo][data-now]');
 if(twin&&(b===twin||b.classList.contains('now')))for(const x of [twin,box.querySelector('.now')])x.setAttribute('aria-pressed',on);
 wipeCount(box);
}
const wipe=id=>touching(id,async()=>{
 const box=find('.gallery'),on=picks(box),keys=on.map(b=>b.dataset.photo).filter(Boolean),now=on.some(b=>b.classList.contains('now')),total=Number(find('.wipeBtn').dataset.n);
 if(!on.length)return;
 manage(id);for(const b of on)if(b.dataset.photo)b.remove();
 notify(total+'장 삭제하는 중…');
 const before=faces.get(id)||'';let bad=0;
 if(now){
  show(id,DEFAULT);
  try{
   await jobs.get(id);
   const r=await fetch(DEFAULT);if(!r.ok)fail('기본 이미지를 불러오지 못했어요.');
   await sendPhoto(await r.blob(),id);await markPhoto(id,'default');redraw(id).catch(()=>{});
  }catch(e){
   // Without the default picture in place nothing is removed, so the persona never loses the photo it shows.
   show(id,before);const back=galleryOf(id);if(back)back.insertAdjacentHTML('beforeend',keys.filter(k=>!back.querySelector(`[data-photo="${k}"]`)).map(tile).join(''));
   fail('사진을 삭제하지 못했어요. '+(e?.plain?e.message:'연결을 확인하고 다시 눌러 주세요.'));
  }
 }
 const gone=[];
 for(let i=0;i<keys.length;i+=4)await Promise.all(keys.slice(i,i+4).map(async k=>{
  try{await linkPhoto(id,k,'drop');gone.push(k)}
  catch{bad++;const back=galleryOf(id);if(back&&!back.querySelector(`[data-photo="${k}"]`))back.insertAdjacentHTML('beforeend',tile(k))}
 }));
 flash(bad?bad+'장은 삭제하지 못했어요. 연결을 확인하고 다시 눌러 주세요.':total+'장 삭제했어요'+(now?'. 지금은 기본 이미지예요':''));
 // The photos are already out of the album; freeing the space goes on behind it and may safely fail.
 discard(gone).catch(e=>console.warn('[persona-closet] 사진 파일 정리를 건너뛰었어요',e));
});
const DEFAULT='/img/user-default.png';
const inSixes=async(list,work)=>{const out=[];for(let i=0;i<list.length;i+=6)out.push(...await Promise.all(list.slice(i,i+6).map(work)));return out};
const readText=async name=>{const r=await fetch('/user/files/'+name,{cache:'no-store'});if(r.status===404)return null;if(!r.ok)fail('실리태번 보관함을 불러올 수 없어요.');return r.json()};
// Which photos each backup would need again. Backup records never change, so each is read once per visit.
const backupAlbums=new Map();
async function backupAlbum(ref){
 if(!backupAlbums.has(ref))backupAlbums.set(ref,(await readText(fileName(ref)))?.album||[]);
 return backupAlbums.get(ref);
}
// Deletes photo files that nothing uses any more. Copies of a persona share its photo files and backups point to them,
// so every album and backup is checked first; if any of them cannot be read, nothing is deleted.
let sweeping=Promise.resolve();
const discard=keys=>sweeping=sweeping.catch(()=>{}).then(async()=>{
 if(!keys.length)return;
 const [ids,bases,links,backups]=await Promise.all([personaFiles(true),records('pc-album-'),records('pc-links-'),allBackups()]);
 const owners=new Set(ids.map(albumName)),used=new Set(),dropped=new Set();
 for(const f of links){const m=f.match(/^pc-links-(.+)-(add|drop)-([0-9a-f]{32})\.txt$/);if(m&&m[2]==='drop')dropped.add(m[1]+'/'+m[3])}
 const add=(owner,k)=>{if(!dropped.has(owner+'/'+k))used.add(k)};
 for(const f of links){const m=f.match(/^pc-links-(.+)-add-([0-9a-f]{32})\.txt$/);if(m&&owners.has(m[1]))add(m[1],m[2])}
 await inSixes(bases,async f=>{const owner=f.slice(9,-4);if(owners.has(owner))for(const k of (await readText(f))?.keys||[])add(owner,k)});
 // A backup made before a photo switch keeps that one picture by itself; only a deleted persona needs its whole album back.
 await inSixes(backups.filter(x=>x.kind!=='사진'),async x=>{for(const k of await backupAlbum(x.ref))used.add(k)});
 // The uncropped original goes with the last crop made from it.
 const frames=library().photoFrames||{},loose=new Set();
 for(const k of keys)if(!used.has(k)){loose.add(k);if(frames[k]){loose.add(frames[k].from);delete frames[k]}}
 for(const k in frames)loose.delete(frames[k].from);
 for(const k of used)loose.delete(k);
 if(!loose.size)return;
 save();
 await inSixes([...loose],async k=>{fulls.delete(k);await io('full/'+k,null);await io('tiny/'+k,null)});
});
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
 // A picture that came from the album is backed up from there: the server's own copy of it is many times larger.
 const s=library(),[tag,album]=await Promise.all([photoTag(id),albumRead(id)]),from=albumPhoto(id,tag,album);
 const blob=(from&&await io('full/'+from).catch(()=>null))||await original(id),hash=await fingerprint(blob),image=hash+'.'+(EXT[blob.type]||'png');
 // A photo switch keeps one backup per persona and picture, so switching back and forth adds nothing new.
 const photo=kind==='사진',ref=photo?await fingerprint(new TextEncoder().encode(id+'\n'+hash)):token();
 const picture=stored('image/'+image);
 if(photo&&(await Promise.all([stored(ref),stored('info/'+ref),picture])).every(Boolean))return false;
 const record={id,name:nameOf(id),...structuredClone(desc(id)),closetExtraBooks:extraBooks(id),closetPaused:pausedBooks(id),closetNote:s.notes[id],closetOrigin:s.origins[id],closetParent:s.parents[id],family:s.families[id]||id,folder:s.locations[id],text:desc(id).description||'',album,image,hash};
 // The entry that makes a backup visible is written last, once everything it points to is stored.
 backupAlbums.set(ref,album);
 await Promise.all([io(ref,record),picture.then(has=>has?null:io('image/'+image,blob))]);
 await io('info/'+ref,{ref,name:record.name,kind,date:Date.now(),id,image});
 return true;
}
// The persona leaves the screen at once. Nothing is removed from the settings until the backup is stored and
// the server has deleted the file, so if anything fails the persona simply comes back.
export async function remove(id){
 if(!id||blocked.has(id)||leaving.has(id))return;
 if(P.user_avatar===id)fail('먼저 다른 페르소나로 바꿔 주세요.');
 const name=nameOf(id),ctx=context();
 hide(id);flash('「'+name+'」 삭제하는 중…');
 try{
  await jobs.get(id);
  await backup(id,'삭제');
  if(P.user_avatar===id)fail('지금 쓰고 있는 페르소나예요.');
  const r=await post('/api/avatars/delete',{avatar:id});if(!r.ok&&r.status!==404)fail('백업은 남아 있어요.');
 }catch(e){
  unhide(id);fail('「'+name+'」 삭제하지 못했어요. '+(e?.plain?e.message:'연결을 확인하고 다시 눌러 주세요.'));
 }
 const p=power();delete p.personas[id];delete p.persona_descriptions[id];if(p.default_persona===id)p.default_persona=null;
 const chat=context().chatMetadata,pinned=chat?.persona===id;if(pinned)delete chat.persona;
 markDirty();invalidate(id);albums.delete(id);save();
 const event=ctx.eventTypes.PERSONA_DELETED;if(event)await ctx.eventSource.emit(event,{avatarId:id,name});
 if(pinned)await ctx.saveMetadata();
 await syncPersonas();
 flash('「'+name+'」 삭제했어요. 설정에서 복구할 수 있어요');
}
export async function bin(known){
 setScreen('bin',header('복구','preferences')+NOTICE);notify('불러오는 중…');
 const page=S.epoch,list=known||await allBackups();if(page!==S.epoch)return;
 S.panel.insertAdjacentHTML('beforeend',list.map(x=>`<div class="backup" data-ref="${esc(x.ref)}"><div>${esc(x.name)}<small>${x.kind==='사진'?'사진 바꾸기 전':'지움'} · ${new Date(x.date).toLocaleString('ko',{dateStyle:'medium',timeStyle:'short'})}</small></div>${button('restore','복구','line')}${button('purge',icon('trash'),'ic quiet','','백업 영구 삭제')}</div>`).join(''));
 notify(list.length?'복구하면 새 페르소나로 추가돼요.':'삭제한 페르소나가 없어요.');
}
async function restore(ref){
 const entry=await io(ref);
 // Photos deleted from the album since then stay deleted.
 if(entry.album?.length){const there=await inSixes(entry.album,k=>stored('full/'+k));entry.album=entry.album.filter((k,i)=>there[i])}
 const id=await create(entry,entry.blob),s=library();
 s.families[id]=entry.family||entry.id;
 if(Array.isArray(entry.closetExtraBooks))setExtras(id,entry.closetExtraBooks);
 if(Array.isArray(entry.closetPaused)&&entry.closetPaused.length)setPaused(id,entry.closetPaused);
 if(typeof entry.closetNote==='string')s.notes[id]=entry.closetNote;
 if(entry.closetOrigin)s.origins[id]=entry.closetOrigin;else delete s.origins[id];
 if(entry.closetParent&&safe(entry.closetParent)&&power().personas[entry.closetParent])s.parents[id]=entry.closetParent;
 if(entry.folder&&s.folders[entry.folder])s.locations[id]=entry.folder;
 s.recent[id]=Date.now();save();openList();flash('「'+entry.name+'」 복구했어요');
}
// The record goes first and the list entry last, so a half-finished purge can simply be pressed again.
// A picture file is deleted only when no other backup still uses it.
async function purge(ref){
 const list=await allBackups(),image=list.find(x=>x.ref===ref)?.image,album=await backupAlbum(ref).catch(()=>[]);
 await io(ref,null);
 backupAlbums.delete(ref);
 if(typeof image==='string'&&IMAGE.test(image)&&!list.some(x=>x.ref!==ref&&x.image===image))await io('image/'+image,null);
 const index=await io('index')||[];
 if(index.some(x=>x.ref===ref))await io('index',index.filter(x=>x.ref!==ref));else await io('info/'+ref,null);
 await bin(list.filter(x=>x.ref!==ref));
 discard(album).catch(()=>{});
}
export async function act(a,b,id){
 const ref=b.closest('[data-ref]')?.dataset.ref;
 if(a==='add')find('input[type=file]').click();
 else if(a==='frame'){if(find('.gallery').classList.contains('manage'))pick(b);else frameNow(id).catch(report)}
 else if(a==='manage')manage(id);
 else if(a==='wipe')wipe(id).catch(report);
 else if(a==='replace'){if(find('.gallery').classList.contains('manage'))pick(b);else choose(id,b.dataset.photo)}
 else if(a==='migrate')await migrate(id);
 else if(a==='restore'){b.disabled=true;notify('복구하는 중…');await restore(ref)}
 else if(a==='purge'&&armed(b,'완전히'))await purge(ref);
}
