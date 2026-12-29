'use strict';
const baseURL=new URL('./',location.href);
async function copyLink(url,source){
 try{await navigator.clipboard.writeText(url);source.textContent='복사 완료';setTimeout(()=>source.textContent='링크 복사',2000)}
 catch{
 const input=make(source.parentElement,'input','input');input.readOnly=true;input.value=url;input.setAttribute('aria-label','복사할 주소');input.select();
 source.textContent='주소를 직접 복사해 주세요'
 }
}
function shareMenu(){
 modal('공유하기');
 const home=make(box,'div','shareBox');make(home,'h3','','회고 사이트 공유');
 make(home,'p','','누구나 자기 회고를 시작할 수 있어요. 내 답변과 사진은 전혀 포함되지 않아요.');
 const line=make(home,'div','linkRow');const copy=button(line,'solid','사이트 링크 복사',()=>copyLink(baseURL.href,copy));
 if(navigator.share)button(line,'line','공유하기',async()=>{try{await navigator.share({title:'한 해의 기록',url:baseURL.href})}catch(e){if(e.name!=='AbortError')copyLink(baseURL.href,copy)}});
 box.append(document.createElement('hr'));
 const saved=recorded();
 option('spark','내 리캡 링크 만들기','선택한 질문과 글만 보여주는 읽기 전용 링크예요.',sharePicker).disabled=!saved.some(q=>qText(q));
 option('image','스토리 이미지 저장','글이나 사진으로 9:16 세로 카드를 만들어요.',()=>createStory()).disabled=!saved.length;
 if(!saved.length)make(box,'p','notice','기록을 남기면 공유할 항목을 직접 고를 수 있어요.');
 else if(!saved.some(q=>qText(q)))make(box,'p','notice','사진은 스토리 이미지로 저장할 수 있어요. 리캡 링크에는 글이 필요해요.')
}
$('share').onclick=shareMenu;
const qText=q=>(answers[q.id]||'').trim();
function sharePicker(){
 modal('공유할 질문과 글 선택',true);
 const available=recorded().filter(q=>qText(q));
 if(!available.length){make(box,'p','','링크로 공유할 글이 없어요. 사진은 스토리 이미지로 저장할 수 있어요.');button(box,'solid','공유 방법 보기',shareMenu);return}
 make(box,'p','notice','닉네임, 사진, 선택하지 않은 글은 빠져요. 글 안에 이름이나 개인 정보가 있는지 확인해 주세요.');
 const choices=make(box,'div','choices');
 const selected=new Set();
 const rows=available.map(q=>{
 const label=make(choices,'label','shareRow');const check=make(label,'input','');check.type='checkbox';
 const content=make(label,'span','');make(content,'strong','',q.prompt);make(content,'span','',qText(q));
 check.onchange=()=>{if(check.checked)selected.add(q);else selected.delete(q);update()};return [q,check]
 });
 const bottom=make(box,'div','shareFoot');
 const note=make(bottom,'p','');
 const go=button(bottom,'solid','선택 내용 확인',()=>previewShare([...selected]));
 function update(){
 const n=selected.size;note.textContent=n+'개 선택 · 최대 12개';go.disabled=n===0;
 rows.forEach(([q,ch])=>ch.disabled=n>=12&&!selected.has(q))
 }
 update()
}
function previewShare(selection){
 modal('링크에 담길 내용',true);
 make(box,'p','notice','링크에 아래 질문과 글이 그대로 담겨요. 주소를 가진 누구나 볼 수 있고, 보낸 뒤에는 회수하거나 수정할 수 없어요.');
 const items=selection.map(q=>[q.prompt,qText(q)]);
 const body=make(box,'div','choices');
 items.forEach(([question,text])=>{
 const item=make(body,'div','reviewLine');make(item,'strong','',question);make(item,'p','',text)
 });
 const controls=make(box,'div','shareFoot');button(controls,'line','다시 선택',sharePicker);
 const bytes=new TextEncoder().encode(JSON.stringify({year,items}));
 if(bytes.length>5600){
 make(controls,'span','notice','주소가 너무 길어요. 글을 줄이거나 더 적은 항목을 선택해 주세요.');return
 }
 const url=new URL('view.html',baseURL);
 url.hash='v1.'+btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const preview=make(controls,'a','previewLink','미리보기');preview.href=url.href;preview.target='_blank';preview.rel='noopener noreferrer';
 const copy=button(controls,'solid','링크 복사',()=>copyLink(url.href,copy));
}
function createStory(startItem){
 modal('스토리 이미지 만들기',true);
 const all=recorded();let q=startItem||all[0];if(!q)return;
 const wrap=make(box,'div','storyDesigner');
 const panel=make(wrap,'div','designerControls');
 const heading=make(panel,'label','field','기록 선택');const select=make(heading,'select','input');
 all.forEach((row,i)=>select.add(new Option(row.prompt,i,false,q===row)));
 const imageLabel=make(panel,'label','field','사진 선택');
 const pic=make(imageLabel,'select','input');
 const caption=make(panel,'label','field','카드에 쓸 글');
 const text=make(caption,'textarea','input');text.setAttribute('aria-label','카드에 쓸 글');text.maxLength=140;
 make(panel,'small','','카드의 문구를 바꿔도 원래 답변은 그대로예요. 긴 글은 미리보기에 맞춰 줄여요.');
 const save=button(panel,'solid',svg('download')+'이미지 저장',()=>{
 save.disabled=true;canvas.toBlob(blob=>{if(blob)download(blob,'_story.png','image/png');else save.disabled=false},'image/png')
 });
 const canvas=make(wrap,'canvas','storyImage');canvas.width=1080;canvas.height=1920;
 canvas.setAttribute('aria-label','저장할 스토리 이미지 미리보기');
 const ctx=canvas.getContext('2d');
 let revision=0;
 function wrapLines(value,y,max,width,step){
 let lines=[],line='';
 for(const c of value){
 if(c==='\n'||ctx.measureText(line+c).width>width){lines.push(line);line=c==='\n'?'':c}
 else line+=c
 }
 if(line)lines.push(line);
 lines.slice(0,max).forEach((str,i)=>{if(i===max-1&&lines.length>max)str=Array.from(str).slice(0,-1).join('')+'…';ctx.fillText(str,540,y+i*step,width)})
 }
 async function paint(){
 const run=++revision;save.disabled=true;
 const usePhoto=pic.value!=='none',img=new Image();
 img.src=usePhoto?pictures(q.id)[Number(pic.value)].url:'winter.png';
 try{
 await Promise.all([img.decode(),document.fonts.load('400 45px MaruBuri'),document.fonts.load('600 45px MaruBuri')]);
 if(run!==revision)return;
 ctx.fillStyle='#f2f7fd';ctx.fillRect(0,0,1080,1920);
 ctx.fillStyle='#274674';ctx.textAlign='center';ctx.font='600 36px MaruBuri';ctx.fillText('한 해의 기록    ✦    '+year,540,120);
 const w=932,h=usePhoto?770:500;
 const ratio=Math.max(w/img.width,h/img.height);
 ctx.save();ctx.beginPath();ctx.roundRect(74,200,w,h,44);ctx.clip();
 ctx.drawImage(img,540-(usePhoto?.5:.72)*img.width*ratio+(usePhoto?0:w*.22),200+(h-img.height*ratio)/2,img.width*ratio,img.height*ratio);ctx.restore();
 ctx.font='600 56px MaruBuri';wrapLines(q.prompt,305+h,3,916,76);
 ctx.font='400 45px MaruBuri';ctx.fillStyle='#233957';wrapLines(text.value,555+h,usePhoto?7:11,890,65);
 ctx.fillStyle='#426089';ctx.font='600 32px MaruBuri';ctx.fillText('YEAR  IN  REVIEW',540,1840);
 save.disabled=false
 }catch{if(run===revision)make(panel,'p','notice','이미지를 만들지 못했어요. 다른 사진을 선택해 주세요.')}
 }
 function reset(){
 q=all[Number(select.value)];pic.replaceChildren(new Option('겨울 풍경 사용','none'));
 pictures(q.id).forEach((_,i)=>pic.add(new Option('첨부 사진 '+(i+1),i)));
 text.value=Array.from(qText(q)).slice(0,135).join('');paint()
 }
 pic.onchange=paint;text.oninput=paint;select.onchange=reset;reset()
}
