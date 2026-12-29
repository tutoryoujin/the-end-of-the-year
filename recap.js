'use strict';
// Build every story on demand from this browser's answers. Never write back excerpts.
const openRecap=(()=>{
 const shared=document.body.hasAttribute('data-reader');
 const shell=$('recap'),stage=$('scene'),player=$('player'),detail=$('recapDetail');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const play='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3v18l15-9z"/></svg>';
 const pause='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3h5v18H5zm9 0h5v18h-5z"/></svg>';
 let slides=[],index=0,paused=false,elapsed=0,frame,start,example=false,complete=false,records=[],touch=null;
 const examples=[
 ['0-0','망설이던 일에 한 걸음 내디딘 해.'],
 ['0-1','시작, 용기, 그리고 여유'],
 ['1-1','한 달에 한 번은 혼자서 낯선 동네를 걸었다.'],
 ['7-7','첫눈이 내리던 날, 창밖으로 보이던 풍경.'],
 ['8-8','나만의 속도']
 ];
 function node(parent,tag,cls,txt){
 const el=document.createElement(tag);el.className=cls;if(txt!==undefined)el.textContent=txt;parent.append(el);return el
 }
 function data(){
 if(shared){example=false;complete=true;return sharedItems}
 const list=recorded();
 example=!list.length;complete=isComplete();
 if(example)return examples.map(([id,text])=>({...find(id),text,images:id==='7-7'?['winter.png']:[]}));
 return list.map(q=>({...q,text:answers[q.id].trim(),images:pictures(q.id).map(p=>p.url)}))
 }
 const len=t=>Array.from(t).length;
 function shorten(t,n){
 const plain=t.replace(/\s+/g,' ').trim();
 return len(plain)>n?Array.from(plain).slice(0,n).join('').trimEnd()+'…':plain
 }
 function build(){
 records=data();
 const scenes=[],used=new Set();
 const push=(type,label,palette,info={})=>scenes.push({type,label,palette,...info});
 const chars=records.reduce((n,q)=>n+len(q.text.replace(/\s/g,'')),0);
 const album=records.flatMap(q=>q.images.map(url=>({url,q})));
 const pick=(q,title,palette)=>{
 if(!q||used.has(q.id))return;
 used.add(q.id);push('quote',title,palette,{q,duration:Math.min(13000,6200+len(q.text)*78)})
 };
 const byId=id=>records.find(q=>q.id===id);
 push('cover','한 해의 시작','blue',{duration:4800});
 if(shared){
 records.forEach((q,i)=>pick(q,'한 해의 기록', ['lemon','pink','mint','orange','blue'][i%5]));
 push('end','한 해의 끝','blue');return scenes
 }
 pick(byId('0-0'),'한 문장으로 남긴 올해','lemon');
 push('numbers','숫자로 본 나의 기록','night',{chars,photos:album.length});
 pick(byId('0-1'),'나를 표현하는 키워드','pink');
 function highlight(s,ids,title,theme){
 const candidates=records.filter(q=>q.s===s&&!used.has(q.id));
 const chosen=(!example&&candidates.find(q=>pins.has(q.id)))||candidates.find(q=>q.images.length)||ids.map(i=>candidates.find(q=>q.i===i)).find(Boolean)||candidates[0];
 pick(chosen,title,theme)
 }
 highlight(0,[2,4,5],'기억에 남은 순간','mint');
 highlight(1,[0,1,3],'한 뼘 더 자란 나','orange');
 highlight(2,[2,0,10],'일하는 나의 모습','blue');
 highlight(10,[],'내가 보낸 시간','pink');
 highlight(3,[0,2,5],'돈과 나의 선택','lemon');
 if(album.length>1){
 const shots=album.length<=6?album:Array.from({length:6},(_,i)=>album[Math.round(i*(album.length-1)/5)]);
 push('album','사진으로 남긴 순간','night',{shots,duration:8500})
 }
 highlight(4,[3,6,1],'내 몸과 마음','mint');
 highlight(5,[0,3,1],'곁에 있던 사람들','pink');
 highlight(6,[9,0,10],'내가 알게 된 나','blue');
 const faves=[2,0,1,3,4,5,6,9,10,11,12].map(i=>byId('7-'+i)).filter(q=>q?.text).slice(0,3);
 if(faves.length>=2){
 faves.forEach(q=>used.add(q.id));
 push('list','올해의 취향','lemon',{rows:faves,duration:9500})
 }
 highlight(7,[7,8,13,0],'나의 추억 한 조각','orange');
 highlight(11,[],'내가 남긴 질문','lemon');
 highlight(8,[8,3,9],(year+1)+'년을 그리며','mint');
 highlight(9,[2,1,0],'나에게 쓰는 편지','pink');
 push('end','한 해의 끝','blue');
 return scenes
 }
 function decorate(){
 const art=node(stage,'div','art');art.setAttribute('aria-hidden','true');
 for(const cls of ['ripple','burst','glint a','glint b','glint c','ring'])node(art,'i',cls)
 }
 function showDetail(q){
 setPaused(true);$('originalPrompt').textContent=q.prompt;
 const area=$('originalText');area.replaceChildren();
 if(q.text)node(area,'p','',q.text);
 for(const url of q.images){const img=node(area,'img','');img.src=url;img.alt=q.prompt}
 detail.showModal();detail.scrollTop=0
 }
 function write(mode){
 if(shared){location.assign('./');return}
 shell.close();if(!shared&&d.open)d.close();
 if(!savedProfile){welcome.scrollIntoView({block:'start'});return}
 if(mode==='read')read();
 else{go(questions.find(q=>!filled(q))||cur);a.focus()}
 }
 function renderSlide(){
 const s=slides[index];stage.replaceChildren();stage.className='scene '+s.type;
 player.dataset.theme=s.palette;stage.dataset.theme=s.palette;decorate();
 const card=node(stage,'section','storyContent');
 if(s.type==='cover'||s.type==='end'){
 const last=s.type==='end';
 node(card,'div','sticker',last?'SEE YOU IN '+(year+1):'MY YEAR IN REVIEW');
 if(!last){
 node(card,'h2','heroYear',String(year));
 node(card,'div','heroScript','Recap');
 node(card,'p','introLine',shared?'나누고 싶은 '+records.length+'개의 이야기':example?'이런 리캡을 만들 수 있어요':displayName+' 기록, '+records.length+'개의 이야기');
 if(example)node(card,'p','demoInfo','지금은 예시예요. 첫 기록을 남기면 내 이야기로 바뀌어요.')
 }else{
 node(card,'h2','outro',shared?'함께 읽어 줘서\n고마워요.':example?'이제 내 이야기를\n남겨볼까요?':complete?(profile.nickname?profile.nickname+'님, ':'')+'올해도\n수고 많았어요!':'여기까지가 지금의\n나의 이야기예요.');
 node(card,'p','outroNote',shared?'당신의 한 해는 어땠나요?':example?'글 한 줄이나 사진 한 장이면 충분해요.':complete?year+'년의 회고를 완성했어요.':'기록을 더 남기면 리캡도 달라져요.');
 const links=node(card,'div','storyLinks');
 button(links,'primary',shared?'나도 회고 쓰기':example?'첫 기록 남기기':complete?'모든 기록 읽기':'이어서 쓰기',()=>write(complete?'read':'write'));
 if(!shared&&!example)button(links,'again','공유할 기록 고르기',()=>{shell.close();sharePicker()});
 button(links,'again','다시 재생',()=>{paused=false;show(0)})
 }
 }else if(s.type==='numbers'){
 node(card,'h2','storyTitle','내가 남긴 한 해');
 const stats=node(card,'div','stats');
 const counts=[['기록한 질문',records.length,'개'],['직접 쓴 글자',s.chars,'자'],['남긴 사진',s.photos,'장']];
 for(const [label,n,unit] of counts){
 const line=node(stats,'div','statLine');node(line,'span','',label);
 const large=node(line,'b','',n.toLocaleString('ko-KR'));node(large,'span','',unit)
 }
 node(card,'p','finePrint','글자 수는 공백을 제외했어요.')
 }else if(s.type==='album'){
 node(card,'h2','storyTitle',s.label);
 const grid=node(card,'div','frames');grid.dataset.count=s.shots.length;
 s.shots.forEach(({q,url},i)=>{
 const frame=button(grid,'snap','',()=>showDetail(q),'사진 '+(i+1)+' 기록 보기');
 const img=node(frame,'img','');img.src=url;img.alt=q.prompt
 })
 }else if(s.type==='list'){
 node(card,'h2','storyTitle',s.label);
 for(const q of s.rows){
 const row=button(card,'favorite','',()=>showDetail(q));
 node(row,'span','',q.prompt.replace(/[은는]\?$/,''));node(row,'strong','',shorten(q.text,22))
 }
 }else{
 const q=s.q,hasPhoto=!!q.images.length;
 node(card,'div','chapterTag',s.label);
 if(hasPhoto){
 const frame=button(card,'photoStory','',()=>showDetail(q),'첨부 사진과 원문 보기');
 const img=node(frame,'img','');img.src=q.images[0];img.alt=q.prompt;
 if(q.images.length>1)node(frame,'span','morePhotos','+'+(q.images.length-1))
 }
 node(card,'h2','promptStory',q.prompt);
 if(q.text){
 const snippet=shorten(q.text,hasPhoto?57:105);
 const size=len(snippet)<16?'large':len(snippet)<46?'medium':'compact';
 node(card,'blockquote',size,snippet);
 }
 if(hasPhoto||len(q.text)>90||q.text.includes('\n'))button(card,'seeMore',hasPhoto?'사진과 원문 보기':'원문 보기',()=>showDetail(q))
 }
 $('sceneIndex').textContent=(index+1)+' / '+slides.length;$('sceneLabel').textContent=s.label;
 $('scenePrev').disabled=index===0;$('sceneNext').disabled=index===slides.length-1;
 [...$('tracks').children].forEach((b,i)=>{b.setAttribute('aria-current',i===index);b.firstChild.style.transform='scaleX('+(i<index||s.type==='end'?1:0)+')'});
 // Keep long Korean answers readable on short screens, with access to the full entry.
 const quote=card.querySelector('blockquote');
 if(quote){
 let n=len(quote.textContent);
 while(n>12&&card.scrollHeight>stage.clientHeight-24){n-=5;quote.textContent=shorten(s.q.text,n)}
 if(n<len(s.q.text)&&!card.querySelector('.seeMore'))button(card,'seeMore','원문 보기',()=>showDetail(s.q))
 }
 stage.scrollTop=0
 }
 function refreshButton(){
 const control=$('toggleStory'),ended=index===slides.length-1;
 control.innerHTML=ended||paused?play:pause;
 control.title=ended?'처음부터 재생':paused?'재생':'일시정지';
 control.setAttribute('aria-label',control.title)
 }
 function tick(now){
 if(!shell.open||paused||index===slides.length-1)return;
 const total=elapsed+now-start,limit=slides[index].duration||7200;
 if(total>=limit){show(index+1);return}
 $('tracks').children[index].firstChild.style.transform='scaleX('+Math.max(0,total/limit)+')';
 frame=requestAnimationFrame(tick)
 }
 function setPaused(value){
 if(paused===value)return;
 if(value)elapsed+=performance.now()-start;
 paused=value;cancelAnimationFrame(frame);refreshButton();
 if(!paused){start=performance.now();frame=requestAnimationFrame(tick)}
 }
 function show(i){
 if(i<0||i>=slides.length)return;
 cancelAnimationFrame(frame);index=i;elapsed=0;renderSlide();refreshButton();
 start=performance.now();if(!paused)frame=requestAnimationFrame(tick)
 }
 function toggle(){
 if(index===slides.length-1){paused=false;show(0)}else setPaused(!paused)
 }
 function launch(){
 if(busy)return;
 if(!shared&&d.open)d.close();
 slides=build();paused=reduced.matches;
 $('storyName').textContent=shared?year+' 공유 리캡':example?'예시 리캡':complete?displayName+' '+year+' 리캡':year+' 리캡 미리보기';
 const bar=$('tracks');bar.replaceChildren();
 slides.forEach((s,i)=>button(bar,'track','<span></span>',()=>show(i),(i+1)+'번째 장면 · '+s.label));
 shell.showModal();show(0);$('toggleStory').focus({preventScroll:true})
 }
 if(!shared)$('recapLaunch').onclick=$('finishRecap').onclick=launch;
 $('scenePrev').onclick=()=>show(index-1);$('sceneNext').onclick=()=>show(index+1);
 $('toggleStory').onclick=toggle;$('exitStory').onclick=()=>shell.close();
 $('detailClose').onclick=()=>detail.close();
 shell.onclose=()=>{if(shared){$('notice').textContent='공유받은 리캡을 닫았어요.';$('replay').hidden=false;}cancelAnimationFrame(frame);stage.replaceChildren();slides=[];records=[];touch=null};
 shell.onclick=e=>{if(e.target===shell)shell.close()};
 shell.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
 else if(e.code==='Space'&&!e.repeat){e.preventDefault();toggle()}
 };
 stage.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
 stage.addEventListener('touchend',e=>{
 if(!touch)return;
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 touch=null;if(Math.abs(dx)>45&&Math.abs(dx)>1.4*Math.abs(dy)){e.preventDefault();show(index+(dx<0?1:-1))}
 },{passive:false});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&shell.open)setPaused(true)});
 return launch
})();
