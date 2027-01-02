// Resizing and framing photos. Loaded with the albums, or when a photo is added to a new persona.
import {S,context,esc,icon,find,fail,setScreen,NOTICE,notify,report} from './index.js';

/* ---------- picture work, away from the screen's own thread ---------- */
// Runs inside a worker, and on the page itself where a worker cannot draw. It must not use anything from outside.
async function paint({file,size,frame},make){
 const [W,H]=size,FULL=1200,TINY=144;
 // frame: the part to show, in the photo's own pixels. Without it the whole photo is kept.
 const out=frame?Math.max(192,Math.min(640,Math.round(frame.w))):0;
 const scale=Math.min(1,frame?out/frame.w:Math.max(FULL/Math.max(W,H),TINY/Math.min(W,H)));
 let bitmap;
 // Decoded straight to the size we need. One side only, so the browser keeps the shape.
 if(scale<1)try{bitmap=await createImageBitmap(file,W>=H?{resizeWidth:Math.round(W*scale),resizeQuality:'high'}:{resizeHeight:Math.round(H*scale),resizeQuality:'high'})}catch{}
 bitmap??=await createImageBitmap(file);
 try{
  const k=bitmap.width/W;let full;
  if(frame){
   // SillyTavern keeps the middle 2:3 of a picture and round faces show the middle square of that,
   // so a square frame becomes the exact middle square of a 2:3 picture.
   const tall=frame.h>frame.w*1.2,z=out/frame.w/k,top=tall?frame.y:frame.y-frame.w*.25,high=tall?frame.h:frame.w*1.5;
   full=make(out,Math.round(out*1.5));const x=full.getContext('2d');x.imageSmoothingQuality='high';
   if(top<0||top+high>H+1){
    // Above or below the photo there is nothing to show: fill it with a soft blur of what is next to it.
    const soft=make(8,12),y0=Math.max(0,top),y1=Math.min(H,top+high);
    soft.getContext('2d').drawImage(bitmap,frame.x*k,y0*k,frame.w*k,(y1-y0)*k,0,0,8,12);
    x.drawImage(soft,0,0,full.width,full.height);
   }
   x.drawImage(bitmap,-frame.x*k*z,-top*k*z,bitmap.width*z,bitmap.height*z);
  }else{
   const f=Math.min(1,FULL/Math.max(bitmap.width,bitmap.height));
   full=make(Math.max(1,Math.round(bitmap.width*f)),Math.max(1,Math.round(bitmap.height*f)));
   full.getContext('2d').drawImage(bitmap,0,0,full.width,full.height);
  }
  const tiny=make(TINY,TINY),t=tiny.getContext('2d'),side=Math.min(full.width,full.height);t.imageSmoothingQuality='high';
  t.drawImage(full,(full.width-side)/2,(full.height-side)/2,side,side,0,0,TINY,TINY);
  // WebP is about a tenth of the same picture as PNG and keeps transparency; a browser that cannot write it gives PNG instead.
  const blob=(c,q)=>c.convertToBlob?c.convertToBlob({type:'image/webp',quality:q}):new Promise(ok=>c.toBlob(ok,'image/webp',q));
  const [a,b]=await Promise.all([blob(full,.9),blob(tiny,.87)]);
  return {full:a,tiny:b};
 }finally{bitmap.close()}
}
let worker=null,rest=0,turn=0;const waiting=new Map();
function inWorker(job){
 if(worker===false||typeof OffscreenCanvas!=='function'||typeof Worker!=='function')return Promise.reject(Error());
 if(!worker){
  const url=URL.createObjectURL(new Blob([paint+';onmessage=async({data})=>{try{postMessage({n:data.n,done:await paint(data.job,(w,h)=>new OffscreenCanvas(w,h))})}catch{postMessage({n:data.n})}}'],{type:'text/javascript'}));
  worker=new Worker(url);URL.revokeObjectURL(url);
  worker.onmessage=({data})=>{const w=waiting.get(data.n);waiting.delete(data.n);data.done?w?.[0](data.done):w?.[1](Error())};
  worker.onerror=()=>{worker?.terminate?.();worker=false;for(const w of waiting.values())w[1](Error());waiting.clear()};
 }
 clearTimeout(rest);
 const n=++turn;
 return new Promise((ok,no)=>{waiting.set(n,[ok,no]);worker.postMessage({n,job})})
  .finally(()=>{clearTimeout(rest);rest=setTimeout(()=>{if(worker&&!waiting.size){worker.terminate();worker=null}},20000)});
}
const element=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
// Reads only the picture's size, so a large photo is decoded once, straight to about the size we keep.
const sizeOf=file=>new Promise(resolve=>{
 const url=URL.createObjectURL(file),img=new Image();img.decoding='async';
 img.onload=img.onerror=()=>{URL.revokeObjectURL(url);resolve(img.naturalWidth&&img.naturalHeight?[img.naturalWidth,img.naturalHeight]:null)};
 img.src=url;
});
export async function convert(file,frame=null){
 if(file.size>32*1024*1024)fail('사진당 32MB까지 가능해요.');
 const size=await sizeOf(file);if(!size)fail('이 사진은 열 수 없어요. 다른 사진을 넣어 주세요.');
 const job={file,size,frame},made=await inWorker(job).catch(()=>paint(job,element)).catch(()=>null);
 if(!made?.full||!made.tiny)fail('이 사진은 열 수 없어요. 다른 사진을 넣어 주세요.');
 return {...made,size};
}

/* ---------- framing a face ---------- */
// source: the photo. start: the frame used last time. choices: [label, class, run(frame)]. back: where the arrow goes.
export async function frameScreen({title,source,start,choices,back}){
 const tall=Number(context().powerUserSettings.avatar_style)===1; // SillyTavern's rectangular avatars show all of the 2:3 picture
 setScreen('frame',`<header><button type="button" class="ic" id="frameBack" aria-label="뒤로" title="뒤로">${icon('arrow-left')}</button><b><span>${esc(title)}</span></b><button type="button" data-action="close" class="ic" aria-label="닫기" title="닫기">${icon('x')}</button></header>`+NOTICE+
 `<div class="stage${tall?' tall':''}" tabindex="0" role="group" aria-label="사진 위치 조정. 화살표로 옮기고 더하기와 빼기로 확대해요"><img alt="" draggable="false"><i></i></div><label class="zoom">${icon('zoom-out')}<input type="range" min="0" max="100" step="any" value="0" aria-label="확대">${icon('zoom-in')}</label><div class="pair">${choices.map((c,i)=>`<button type="button" data-n="${i}" class="${c[1]}" disabled>${c[0]}</button>`).join('')}</div>`);
 const page=S.epoch,stage=find('.stage'),img=stage.querySelector('img'),range=find('.zoom input'),buttons=[...S.panel.querySelectorAll('[data-n]')];
 find('#frameBack').onclick=back;notify('사진을 여는 중…');
 let look;
 try{look=await convert(source)}catch(e){if(page===S.epoch){back();report(e)}return}
 if(page!==S.epoch)return;
 const [W,H]=look.size,url=URL.createObjectURL(look.full);
 img.src=url;await img.decode().catch(()=>{});URL.revokeObjectURL(url);if(page!==S.epoch)return;
 // The frame in the photo's own pixels. The image is only moved by transform, so dragging never lays the page out again.
 const ratio=tall?1.5:1,most=Math.min(W,H/ratio),least=Math.min(most,Math.max(most/8,Math.min(most,96)));
 const hole=stage.querySelector('i').getBoundingClientRect(),box=stage.getBoundingClientRect(),hx=hole.left-box.left,hy=hole.top-box.top,hw=hole.width;
 // Faces are usually in the upper part of a tall photo.
 let w=most,x=(W-w)/2,y=(H-w*ratio)*(H>W?.12:.5),raf=0;
 if(start&&start.w>0){w=start.w;x=start.x;y=start.y}
 img.style.width=W+'px';img.style.height=H+'px';
 const draw=()=>{raf=0;const z=hw/w;img.style.transform=`translate3d(${hx-x*z}px,${hy-y*z}px,0) scale(${z})`};
 const settle=()=>{
  w=Math.max(least,Math.min(most,w));x=Math.max(0,Math.min(W-w,x));y=Math.max(0,Math.min(H-w*ratio,y));
  if(!raf)raf=requestAnimationFrame(draw);
 };
 const slide=()=>{range.value=most>least?Math.log(most/w)/Math.log(most/least)*100:0};
 // Zoom around a point of the hole (0..1), so what is under the fingers stays there.
 const zoom=(next,px=.5,py=.5)=>{next=Math.max(least,Math.min(most,next));x+=(w-next)*px;y+=(w-next)*ratio*py;w=next;settle()};
 const points=new Map();let last=null;
 const grab=()=>{const p=[...points.values()];return p.length?{x:(p[0].x+(p[1]||p[0]).x)/2,y:(p[0].y+(p[1]||p[0]).y)/2,d:p[1]?Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y):0}:null};
 stage.onpointerdown=e=>{if(e.button||points.size>1)return;stage.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY});last=grab()};
 stage.onpointermove=e=>{
  if(!points.has(e.pointerId))return;
  points.set(e.pointerId,{x:e.clientX,y:e.clientY});const now=grab(),r=w/hw;
  x-=(now.x-last.x)*r;y-=(now.y-last.y)*r;
  if(now.d&&last.d){const b=stage.getBoundingClientRect();zoom(w*last.d/now.d,(now.x-b.left-hx)/hw,(now.y-b.top-hy)/(hw*ratio));slide()}
  last=now;settle();
 };
 stage.onpointerup=stage.onpointercancel=e=>{points.delete(e.pointerId);last=grab()};
 stage.onwheel=e=>{e.preventDefault();zoom(w*Math.exp(e.deltaY*.0015));slide()};
 stage.onkeydown=e=>{
  const step=w*.03,move={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];
  if(move){x+=move[0];y+=move[1];settle()}else if(e.key==='+'||e.key==='='){zoom(w*.92);slide()}else if(e.key==='-'){zoom(w/.92);slide()}else return;
  e.preventDefault();
 };
 range.oninput=()=>zoom(most*Math.pow(least/most,range.value/100));
 settle();slide();stage.classList.add('ready');notify('끌어서 옮기고, 두 손가락이나 슬라이더로 확대해요. 밝은 곳만 보여요.');
 buttons.forEach((b,i)=>{b.disabled=false;b.onclick=()=>{for(const o of buttons)o.disabled=true;choices[i][2]({x,y,w,h:w*ratio})}});
}
