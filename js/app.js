'use strict';
const find=selector=>document.querySelector(selector);
const copy=key=>(key==='name'?gift.name:gift.text[key]).replaceAll('{name}',gift.name);
document.title=copy('title');
document.querySelectorAll('[data-t]').forEach(el=>el.textContent=copy(el.dataset.t));
document.querySelectorAll('[data-lines]').forEach(el=>{
  gift.text[el.dataset.lines].forEach(line=>{
    const p=document.createElement('p');
    p.textContent=line.replaceAll('{name}',gift.name);
    el.append(p);
  });
});
effects.init();
const album=[];
let index=0, changing=false;
if(gift.gallery) gift.photos.forEach((item,i)=>{
  if(!item.path.startsWith('assets/images/memories/'))return;
  const img=new Image();
  img.alt=item.alt||item.caption;
  img.onload=()=>{album.push({...item,img,i});album.sort((a,b)=>a.i-b.i);};
  img.src=item.path;
});
let slides=[];
function showPhoto(delta){
  if(changing||!slides.length)return;
  changing=true;
  index=(index+delta+slides.length)%slides.length;
  const current=slides[index], box=find('#photo');
  const before=box.lastElementChild;
  if(before){before.classList.add('fade');before.alt='';}
  const img=current.img.cloneNode();
  box.append(img);
  find('figcaption').textContent=current.caption;
  find('#number').textContent=[index+1,slides.length].map(n=>n.toLocaleString('bn-BD')).join(' / ');
  find('#previous').hidden=find('#next').hidden=slides.length===1;
  setTimeout(()=>{before?.remove();changing=false;},330);
}
find('#previous').onclick=()=>showPhoto(-1);
find('#next').onclick=()=>showPhoto(1);
const mic=find('#mic');
let listening=false,failed='';
function report(key){
  listening=['waiting','quiet','listen'].includes(key);
  if(!listening && key!=='privacy')failed=key;
  find('#status').textContent=copy(key);
  mic.hidden=!!failed;
  mic.textContent=copy(listening?'cancel':'mic');
  mic.classList.toggle('pulse',listening);
}
const story=createStory(album,id=>{
  if(id==='cake')report(failed||'privacy');
  if(id==='memories'){slides=album.slice();index=0;showPhoto(0);}
  if(id==='finalLetter')find('#photo').replaceChildren();
});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=story.nextScene);
find('#reset').onclick=story.resetExperience;
find('#dessert').setAttribute('aria-label',copy('tap'));
find('#dessert').onclick=find('#tap').onclick=story.handleCandlesExtinguished;
function cancel(){
  listener.stop();
  if(listening)report('privacy');
}
mic.onclick=()=>{
  if(!story.canLight())return;
  if(listening)return cancel();
  if(!failed)listener.start(report,story.handleCandlesExtinguished);
};
window.addEventListener('pagehide',cancel);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();});
