'use strict';
const paths={
share:'M20 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8.5 10.5l6-4M8.5 13.5l6 4',
sliders:'M3 7h4m6 0h8M3 17h8m6 0h4M13 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM17 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
plus:'M12 4v16M4 12h16',
image:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 5-6 4 5M11 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
spark:'M10 3Q10 11 2 12Q10 13 10 21Q11 13 18 12Q11 11 10 3ZM19 2v6m-3-3h6m-3 12v4m-2-2h4',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M19 5l-1.4 1.4M5 19l1.4-1.4M19 19l-1.4-1.4',
sprout:'M3 21h18M12 21q0-6-5-9M11 16Q2 17 3 8q8 0 8 8Zm1 3q-1-8 5-12m-4 5q-1-9 8-9 1 9-8 9Z',
case:'M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM8 7V5q0-2 2-2h4q2 0 2 2v2M2 12q10 4 20 0m-10 1v3',
wallet:'M20 9V7H5a2 2 0 0 1 0-4h13v4M3 5v13q0 2 2 2h15v-4m1-5h-5a2.5 2.5 0 0 0 0 5h5Z',
heart:'M12 21 4 13C-3 5 7 0 12 7 17 0 27 5 20 13Z',
people:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21v-1q0-5 7-5t7 5v1m1-17q6 4 0 8m1 3q4 1 4 6',
user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21q0-6 8-6t8 6',
camera:'M4 7h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
flag:'M5 22V4q4-3 8-1t7 0v11q-3 2-7 0t-8 1',
mail:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 7l9 6 9-6',
bookmark:'M6 21V5q0-2 2-2h8q2 0 2 2v16l-6-4Z',
expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
bulb:'M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4ZM10 21h4',
down:'m6 9 6 6 6-6',close:'M5 5l14 14M19 5 5 19',menu:'M3 6h18M3 12h18M3 18h18',
check:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7.7 12l3 3 5.8-6',
file:'M6 2h8l5 5v15H5V2Zm8 0v6h5M9 13h6m-6 4h6',
upload:'M12 15V3M7 8l5-5 5 5M3 16v4h18v-4',
pen:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',
alert:'M12 3 2 21h20ZM12 10v4m0 3v.3'
};
const $=id=>document.getElementById(id);
const svg=k=>'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=svg(el.dataset.i));
const ns='yearbook.records.'+year+'.',find=id=>allQuestions.find(q=>q.id===id),a=$('answer'),d=$('modal'),box=$('inside');
let healthy=true,answers={},pins=new Set(),cur=questions[0],mode='all',timer;
function storage(key,val){
 try{if(val===undefined)return localStorage.getItem(ns+key);localStorage.setItem(ns+key,val)}
 catch{healthy=false}
}
function refreshData(){
 for(const {id} of allQuestions){
 answers[id]=storage('answer'+id)||'';
 if(storage('pin'+id)==='1')pins.add(id);else pins.delete(id);
 }
}
refreshData();cur=questions.find(q=>q.id===storage('position'))||cur;
mode=storage('mode')||'all';
if(mode!=='special'||!special.includes(cur.id)) mode='all';
const photos=new Map();
const pictures=id=>photos.get(id)||[];
const filled=q=>!!answers[q.id]?.trim()||pictures(q.id).length>0;
function say(msg){
 $('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(timer);
 timer=setTimeout(()=>$('toast').classList.remove('show'),2400)
}
function savePosition(){storage('position',cur.id);storage('mode',mode);statusUI()}
function statusUI(){
 $('status').classList.toggle('bad',!healthy);
 const label=healthy?'이 브라우저에 자동 저장':'저장 불가 · 백업 필요';
 $('status').innerHTML=svg(healthy?'check':'alert')+'<span>'+label+'</span>';
 $('status').setAttribute('aria-label',label+' 안내');
 if(!healthy&&!$('warning')){
 const w=document.createElement('p');w.id='warning';w.style.color='#a83221';w.textContent='저장이 차단되었어요. 창을 닫기 전에 내보내기에서 백업 파일을 저장해 주세요.';$('sheet').prepend(w)
 }
}
function button(parent,cls,html,fn,label){
 const b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=fn;
 if(label){b.title=label;b.setAttribute('aria-label',label)}parent.append(b);return b
}
function modal(title,wide=false){
 $('modalTitle').textContent=title;box.replaceChildren();d.classList.toggle('wide',wide);if(!d.open)d.showModal();d.scrollTop=0;
}
function option(icon,title,sub,fn){
 const btn=button(box,'option',svg(icon),fn),span=document.createElement('span');
 span.textContent=title;if(sub){const note=document.createElement('small');note.textContent=sub;span.append(note)}btn.append(span);return btn
}
$('close').onclick=()=>d.close();
d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
function listFor(s){return s==='special'?special.map(find).filter(q=>!skipped.has(q.id)):questions.filter(q=>q.s===s)}
function pick(s){
 const list=listFor(s);go(list.find(q=>!filled(q))||list[0],s==='special'?'special':'all')
}
function topics(parent){
 parent.replaceChildren();
 const row=(s,name,icon)=>{
 const list=listFor(s);if(!list.length)return;const btn=button(parent,'topic',svg(icon)+name+'<small>'+list.filter(filled).length+' / '+list.length+'</small>',()=>pick(s));
 btn.setAttribute('aria-current',mode==='special'?s==='special':cur.s===s)
 };
 order.forEach(i=>row(i,sections[i][0],sections[i][1]));parent.append(document.createElement('hr'));
 row('special','깊이 생각할 질문','spark');
 button(parent,'topic',svg('plus')+'내 질문 추가',()=>addQuestion());
 if(skipped.size)button(parent,'topic',svg('flag')+'건너뛴 질문<small>'+skipped.size+'</small>',()=>restoreSkipped());
 button(parent,'topic',svg('bookmark')+'북마크<small>'+pins.size+'</small>',()=>showList(true))
}
function metrics(){
 const n=questions.filter(filled).length,total=questions.length,pct=Math.round(n*100/total);
 $('percent').textContent=pct+'%';$('tally').textContent=total+'개 중 '+n+'개 작성';
 const bar=$('meter').querySelector('progress');bar.max=total;bar.value=n;
 $('smallProgress').replaceChildren(bar.cloneNode(),n+' / '+total+' · '+pct+'%');
 topics($('topics'));
 $('recapLabel').textContent=n===total?year+' 리캡 보기':n?'리캡 미리보기':year+' 리캡';
 $('celebrate').hidden=n!==total;
 $('congrats').textContent=total+'개 질문에 모두 답했어요!';
 $('skip').hidden=filled(cur)||!questions.includes(cur)||total===1;
 if(savedProfile)setLocal('count.'+year,{n,total})
}
function activeList(){return mode==='extra'?[cur]:listFor(mode==='special'?mode:cur.s)}
function showList(bookmarked=false){
 const list=bookmarked?allQuestions.filter(q=>pins.has(q.id)&&!skipped.has(q.id)):activeList();
 modal(bookmarked?'북마크':mode==='special'?'깊이 생각할 질문':sections[cur.s][0]);
 if(!list.length)box.innerHTML='<p>다시 보고 싶은 질문의 오른쪽 위에서 북마크를 눌러 보세요.</p>';
 list.forEach((q,i)=>{
 const b=option(filled(q)?'check':'pen',(i+1)+'. '+q.prompt,bookmarked?sections[q.s][0]:'',()=>go(q,bookmarked?'all':mode));
 b.setAttribute('aria-current',q===cur)
 })
}
function steps(){
 const list=activeList(),idx=list.indexOf(cur);$('steps').replaceChildren();
 $('chapter').innerHTML=svg(mode==='special'?'spark':sections[cur.s][1])+(mode==='special'?'깊이 생각할 질문':sections[cur.s][0])+'<small>'+(idx+1)+' / '+list.length+'</small>';
 $('chapter').setAttribute('aria-label',$('chapter').textContent+' · 질문 목록 열기');
 if(list.length<=7)list.forEach(q=>{
 const b=button($('steps'),'',filled(q)?'<span class="done"></span>':'<span></span>',()=>go(q,mode),q.prompt);b.setAttribute('aria-current',q===cur)
 });else button($('steps'),'quiet',svg('menu'),()=>showList(),'질문 목록');
 const seq=sequence(),last=seq.at(-1)===cur;
 $('prev').disabled=seq.indexOf(cur)===0;
 $('finishRecap').hidden=last;
 $('next').textContent=last?(questions.every(filled)?'리캡 보기':'모아보기'):idx===list.length-1?'다음 주제':'다음 질문'
}
function sequence(){return mode==='extra'?[cur]:mode==='special'?listFor(mode):questions}
function count(){
 $('count').textContent=Array.from(a.value).length.toLocaleString('ko-KR')+'자';
 a.style.height='';if(!document.body.classList.contains('focus')&&a.scrollHeight>a.clientHeight+2)a.style.height=Math.min(a.scrollHeight+2,Math.max(410,innerHeight*.65))+'px';
}
function render(){
 $('prompt').textContent=cur.prompt;a.value=answers[cur.id]||'';a.scrollTop=0;
 a.placeholder=cur.s===9?'나에게 전하고 싶은 말을 써 보세요.':'떠오르는 생각을 자유롭게 적어보세요.';
 $('pin').setAttribute('aria-pressed',pins.has(cur.id));$('hint').hidden=true;$('hint').textContent=cur.hint;$('tip').setAttribute('aria-expanded','false');
 metrics();steps();count();statusUI();displayPhotos()
}
function go(q,m='all'){
 if(!q)return;if(d.open)d.close();cur=q;mode=m==='all'&&!questions.includes(q)?'extra':m;savePosition();render();
 $('prompt').focus({preventScroll:true});$('sheet').scrollTop=0;
 if($('sheet').getBoundingClientRect().top<0||$('prompt').getBoundingClientRect().top>innerHeight*.65)$('sheet').scrollIntoView({block:'start'})
}
$('chapter').onclick=()=>showList();
$('menu').onclick=()=>{modal('회고 목차');topics(box)};
$('tip').onclick=()=>{$('hint').hidden=!$('hint').hidden;$('tip').setAttribute('aria-expanded',!$('hint').hidden)};
$('pin').onclick=()=>{
 const id=cur.id,on=!pins.has(id);if(on)pins.add(id);else pins.delete(id);
 storage('pin'+id,on?'1':'0');$('pin').setAttribute('aria-pressed',on);statusUI();metrics();say(on?'북마크에 추가했어요.':'북마크에서 삭제했어요.')
};
$('prev').onclick=()=>{const seq=sequence();go(seq[seq.indexOf(cur)-1],mode)};
$('next').onclick=()=>{const seq=sequence(),q=seq[seq.indexOf(cur)+1];if(q)go(q,mode);else if(questions.every(filled))openRecap();else read()};
$('focusMode').onclick=()=>{
 const on=document.body.classList.toggle('focus'),btn=$('focusMode');
 btn.title=on?'집중 모드 닫기':'집중 모드';btn.setAttribute('aria-label',btn.title);btn.innerHTML=svg(on?'close':'expand');
 document.querySelector('header').inert=on;document.querySelectorAll('aside,.mobile,.banner').forEach(el=>el.inert=on);count();if(on)a.focus()
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&document.body.classList.contains('focus'))$('focusMode').click()});
a.oninput=()=>{
 const was=filled(cur);answers[cur.id]=a.value;storage('answer'+cur.id,a.value);statusUI();count();if(was!==filled(cur)){metrics();steps()}
};
window.addEventListener('resize',count);
window.addEventListener('storage',e=>{
 if(!healthy||!e.key?.startsWith(ns)||e.key===ns+'position'||e.key===ns+'mode')return;
 refreshData();if(a.value!==answers[cur.id]){a.value=answers[cur.id];count();say('다른 탭의 변경 사항을 반영했어요.')}
 $('pin').setAttribute('aria-pressed',pins.has(cur.id));metrics();steps()
});
function buildEntries(where,printing=false){
 let last=-1;
 for(const q of recorded()){
 if(q.s!==last){const h=document.createElement('h3');h.textContent=sections[q.s][0];where.append(h);last=q.s}
 const el=document.createElement('div');el.className='entry';
 if(printing){const h=document.createElement('strong');h.textContent=q.prompt;el.append(h)}
 else button(el,'quiet',svg('pen'),()=>go(q),'수정 · '+q.prompt).prepend(document.createTextNode(q.prompt));
 if(answers[q.id].trim()){const p=document.createElement('p');p.textContent=answers[q.id];el.append(p)}
 if(pictures(q.id).length){const gallery=document.createElement('div');gallery.className='photos';drawPhotos(gallery,q.id,printing?'print':'read');el.append(gallery)}
 where.append(el)
 }
}
function read(){
 const n=recorded().length;modal(displayName+' '+year+'년 · '+n+'개 기록',true);
 if(!n){box.innerHTML='<p>아직 작성한 답변이 없어요. 글을 쓰거나 사진을 추가하면 이곳에서 볼 수 있어요.</p>';button(box,'solid','작성하러 가기',()=>d.close());return}
 const blank=questions.find(q=>!filled(q));
 if(blank)option('pen','빈 질문부터 이어 쓰기',blank.prompt,()=>go(blank));
 else box.innerHTML='<p>모든 질문에 답했어요. 한 해의 기록을 천천히 읽어 보세요.</p>';
 option('spark',blank?'리캡 미리보기':year+' 리캡 보기','남긴 글과 사진으로 한 해를 돌아봐요.',openRecap);
 buildEntries(box);
}
$('read').onclick=read;
function download(data,suffix,type){
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([data],{type}));link.download=year+'_연말회고'+suffix;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000);d.close()
}
function markdown(){
 let last=-1,out='# '+journalTitle+'\n';recorded().filter(q=>answers[q.id].trim()).forEach(q=>{
 if(q.s!==last){out+='\n## '+sections[q.s][0]+'\n';last=q.s}
 out+='\n### '+q.prompt+'\n\n'+answers[q.id]+'\n'
 });download(out,'.md','text/markdown;charset=utf-8')
}
async function printView(){$('print').innerHTML='<h1></h1>';$('print').firstChild.textContent=journalTitle;buildEntries($('print'),true);await Promise.all([document.fonts.ready,...Array.from($('print').querySelectorAll('img'),img=>img.decode())]);d.close();window.print()}
function exportMenu(){
 modal('내보내기 및 불러오기');const empty=!recorded().length;
 if(empty)box.innerHTML='<p>글이나 사진을 하나 이상 남기면 회고록을 저장할 수 있어요.</p>';
 option('file','PDF 저장 및 인쇄','사진과 글을 함께 담아요. 인쇄 창에서 PDF 저장을 선택하세요.',printView).disabled=empty;
 option('download','글로 저장하기 (.md)','사진을 제외한 글만 주제별로 정리해요.',markdown).disabled=!recorded().some(q=>answers[q.id].trim());
 box.append(document.createElement('hr'));
 option('download','백업 파일 저장 (.json)','답변, 사진, 북마크와 마지막으로 본 질문을 담아요.',saveBackup).disabled=!photoReady||busy;
 option('upload','백업 불러오기','이 사이트에서 저장한 백업 파일을 선택하세요.',()=>$('backup').click()).disabled=busy
}
$('export').onclick=exportMenu;
$('status').onclick=()=>{
 modal('내 기록은 어디에 저장되나요?');
 box.innerHTML='<p>답변과 사진은 이 브라우저에만 저장되고 서버에 업로드되지 않아요. 리캡 링크를 만들면 직접 선택한 질문과 글이 주소에 포함돼요.</p><p>사진은 긴 변 기준 최대 1,600px의 JPEG 사본으로 저장해요. 원본은 그대로 유지돼요.</p><p>사이트 데이터를 지우거나 비공개 창을 닫으면 기록이 사라질 수 있어요. 백업 파일을 개인 공간에 보관해 주세요.</p>';
 button(box,'solid','백업 관리',exportMenu)
};
$('backup').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value='';
 try{
 const data=JSON.parse(await file.text());
 if(data?.version!=='yearbook-v1'||!Array.isArray(data.custom)||!data.custom.every(validCustom)||!Array.isArray(data.pins)||!data.answers||!Array.isArray(data.skipped))throw Error();
 if(data.year!==year){modal('연도 확인');box.textContent='같은 연도의 회고 설정을 연 후 해당 연도의 백업을 불러와 주세요.';return}
 const added=data.custom.filter(c=>!find(c.id)).map(({id,prompt})=>({id,prompt}));
 const source=catalog.concat(data.custom.map(ownRecord));
 const isKnown=id=>source.some(q=>q.id===id);
 if(!source.every(q=>typeof data.answers[q.id]==='string')||!data.pins.every(isKnown)||!data.skipped.every(isKnown)||!isKnown(data.position)||new Set(source.map(q=>q.id)).size!==source.length)throw Error();
 const attached=await parseBackupPhotos(data.photos,isKnown);
 const incoming=source.filter(q=>data.answers[q.id].trim()),conflicts=incoming.filter(q=>answers[q.id]?.trim()&&answers[q.id]!==data.answers[q.id]);
 const fresh=!allQuestions.some(filled)&&!custom.length&&!pins.size;
 const config=data.profile;
 if(!config||typeof config.nickname!=='string'||config.nickname.length>24||![15,40,89].includes(config.size)||!Array.isArray(config.roles)||!config.roles.every(i=>Number.isInteger(i)&&roleOptions[i]))throw Error();
 modal('백업 불러오기');box.innerHTML='<p>백업에 답변 '+incoming.length+'개, 사진 '+attached.length+'장, 북마크 '+data.pins.length+'개가 있어요. 현재 사진과 북마크는 유지하고 중복 사진은 건너뛰어요.</p>';if(fresh)box.insertAdjacentHTML('beforeend','<p>비어 있는 회고에 백업의 설정도 함께 복원해요.</p>');
 async function merge(replace){
 if(busy)return;
 if(added.length){
 if(!setLocal('own.'+year,custom.concat(added))){box.textContent='저장 공간을 확인해 주세요.';return}
 for(const item of added){allQuestions.push(ownRecord(item,custom.length));custom.push(item);answers[item.id]=''}
 }
 if(attached.length){
 try{setBusy(true);await storePhotos(attached)}catch{modal('사진을 저장하지 못했어요');box.innerHTML='<p>브라우저 저장 공간과 권한을 확인한 뒤 다시 시도해 주세요. 기존 답변은 그대로예요.</p>';return}finally{setBusy(false)}
 }
 for(const q of incoming)if(replace||!answers[q.id].trim()){answers[q.id]=data.answers[q.id];storage('answer'+q.id,answers[q.id])}
 for(const id of data.pins){pins.add(id);storage('pin'+id,'1')}
 if(fresh){setLocal('profile.'+year,{nickname:config.nickname,roles:config.roles,size:config.size});skipped=new Set(data.skipped)}
 for(const q of incoming)skipped.delete(q.id);for(const pic of attached)skipped.delete(pic.id);
 setLocal('skip.'+year,[...skipped]);storage('position',data.position);
 if(healthy)location.reload();else box.textContent='저장 공간이 부족해요. 백업을 보관해 주세요.'
 }
 if(conflicts.length){
 box.innerHTML+='<p>기존 답변과 다른 항목이 '+conflicts.length+'개 있어요.</p>';option('check','기존 답변 유지','빈 질문만 채워요.',()=>merge(false));
 option('upload','백업 답변으로 덮어쓰기',conflicts.length+'개 기존 답변이 바뀌어요.',()=>merge(true))
 }else button(box,'solid','불러오기',()=>merge(false))
 }catch{modal('파일 확인');box.innerHTML='<p>이 사이트에서 만든 연말 회고 백업 파일을 선택해 주세요.</p>';button(box,'line','다시 선택',()=>$('backup').click())}
};
// Photos are kept in a separate IndexedDB store. Existing text keys never change.
let photoDb,photoReady=false,busy=false;
const viewer=$('viewer'),photoNote=$('photoStatus');
function setBusy(value){
 busy=value;$('addPhoto').disabled=busy||!photoReady;
 $('addPhoto').innerHTML=svg('image')+(busy?'저장 중…':'사진 추가');
 $('settings').disabled=busy;$('skip').disabled=busy;$('export').disabled=busy;$('read').disabled=busy;$('recapLaunch').disabled=busy;$('finishRecap').disabled=busy
}
function dbRequest(action){
 return new Promise((resolve,reject)=>{
 const tx=photoDb.transaction('pictures',action?'readwrite':'readonly'),table=tx.objectStore('pictures');
 const request=action?action(table):table.getAll();
 tx.oncomplete=()=>resolve(request?.result);tx.onabort=()=>reject(tx.error);tx.onerror=()=>reject(tx.error)
 })
}
async function loadPhotos(){
 const all=await dbRequest();
 const old=new Map([...photos.values()].flat().map(p=>[p.key,p.url]));
 photos.clear();
 for(const row of all.sort((x,y)=>x.time-y.time)){
 if(!find(row.id))continue;
 row.url=old.get(row.key)||URL.createObjectURL(row.blob);old.delete(row.key);
 if(!photos.has(row.id))photos.set(row.id,[]);
 photos.get(row.id).push(row)
 }
 old.forEach(url=>URL.revokeObjectURL(url));displayPhotos();metrics();steps()
}
async function initPhotos(){
 try{
 photoDb=await new Promise((resolve,reject)=>{
 const req=indexedDB.open(ns+'media',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('pictures',{keyPath:'key'});
 req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result)
 });
 await loadPhotos();photoReady=true;
 }catch{photoNote.textContent='사진 저장소를 열 수 없어요. 브라우저의 사이트 데이터 저장 권한을 확인해 주세요.'}
 finally{setBusy(false)}
}
async function identify(id,blob,time){
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()));
 return {id,blob,time,key:id+'-'+Array.from(hash,x=>x.toString(16).padStart(2,'0')).join('')}
}
async function storePhotos(rows){
 if(!photoReady)throw Error();
 const known=new Set([...photos.values()].flat().map(p=>p.key));
 const added=rows.filter(row=>{if(known.has(row.key))return false;known.add(row.key);return true});
 if(added.length){
 await dbRequest(table=>{for(const row of added)table.put(row)});
 await loadPhotos();storage('picturesChanged',String(Date.now()))
 }
 return added.length
}
function drawPhotos(parent,id,context){
 parent.replaceChildren();const list=pictures(id);
 list.forEach((row,i)=>{
 const img=document.createElement('img');img.alt=find(id).prompt+' · 사진 '+(i+1);img.src=row.url;
 if(context==='print'){parent.append(img);return}
 img.loading='lazy';const tile=document.createElement('div');tile.className='thumb';
 button(tile,'preview','',()=>viewPhoto(id,i,false,context),'사진 '+(i+1)+' 크게 보기').append(img);
 if(context==='edit')button(tile,'remove',svg('close'),()=>viewPhoto(id,i,true,context),'사진 '+(i+1)+' 삭제');
 parent.append(tile)
 })
}
function displayPhotos(){drawPhotos($('photos'),cur.id,'edit')}
$('closePhoto').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.onclose=()=>$('largePhoto').removeAttribute('src');
function viewPhoto(id,i,remove,context){
 const list=pictures(id),row=list[i];if(!row)return;
 $('photoTitle').textContent=remove?'이 사진을 회고에서 삭제할까요?':'사진 '+(i+1)+' / '+list.length;
 $('largePhoto').src=row.url;const actions=$('photoActions');actions.replaceChildren();
 if(remove){
 button(actions,'line','취소',()=>viewer.close());
 button(actions,'solid danger','사진 삭제',async()=>{
 try{await dbRequest(table=>table.delete(row.key));await loadPhotos();storage('picturesChanged',String(Date.now()));viewer.close();say('회고에서 사진을 삭제했어요.')}
 catch{viewer.close();photoNote.textContent='삭제하지 못했어요. 새로고침 후 다시 시도해 주세요.'}
 })
 }else if(list.length>1){
 button(actions,'line','이전 사진',()=>viewPhoto(id,(i+list.length-1)%list.length,false,context));
 button(actions,'line','다음 사진',()=>viewPhoto(id,(i+1)%list.length,false,context))
 }else button(actions,'line','닫기',()=>viewer.close());
 if(!viewer.open)viewer.showModal()
}
async function resizePicture(file){
 if(!/^image\/(jpeg|png|webp|avif|heic|heif)$/i.test(file.type)&&!(!file.type&&/\.(jpe?g|png|webp|avif|heic|heif)$/i.test(file.name)))throw Error();
 const img=new Image(),url=URL.createObjectURL(file);
 try{
 img.src=url;await img.decode();
 const ratio=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
 const canvas=document.createElement('canvas');
 canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.drawImage(img,0,0,canvas.width,canvas.height);
 return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error()),'image/jpeg',.87))
 }finally{URL.revokeObjectURL(url)}
}
async function attachPhotos(files){
 if(!files.length||busy||!photoReady)return;
 const id=cur.id,rows=[];let bad=0;photoNote.textContent='';setBusy(true);
 try{
 for(const file of files){
 try{rows.push(await identify(id,await resizePicture(file),Date.now()))}catch{bad++}
 }
 const total=await storePhotos(rows);
 if(total)say(total+'장의 사진을 추가했어요.');
 if(bad)photoNote.textContent=bad+'장을 읽을 수 없어요. JPG, PNG 또는 WebP 파일로 시도해 주세요.';
 if(total<rows.length)photoNote.textContent+=' 이미 첨부한 사진은 제외했어요.'
 }catch{photoNote.textContent='사진을 저장하지 못했어요. 브라우저의 저장 공간을 확인해 주세요.'}
 finally{setBusy(false)}
}
$('addPhoto').onclick=()=>$('files').click();
$('files').onchange=e=>{const files=Array.from(e.target.files);e.target.value='';attachPhotos(files)};
const sheet=$('sheet');
sheet.ondragover=e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();sheet.classList.add('dragging')}};
sheet.ondragleave=e=>{if(!sheet.contains(e.relatedTarget))sheet.classList.remove('dragging')};
sheet.ondrop=e=>{sheet.classList.remove('dragging');if(e.dataTransfer.files.length){e.preventDefault();attachPhotos([...e.dataTransfer.files])}};
a.addEventListener('paste',e=>{if(e.clipboardData.files.length){e.preventDefault();attachPhotos([...e.clipboardData.files])}});
window.addEventListener('storage',e=>{if(e.key===ns+'picturesChanged'&&photoReady)loadPhotos().catch(()=>say('사진을 새로고침해 주세요.'))});
function toData(blob){
 return new Promise((resolve,reject)=>{
 const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob)
 })
}
async function saveBackup(){
 if(busy)return;
 setBusy(true);
 try{
 const payload={version:'yearbook-v1',year,custom,profile,skipped:[...skipped],answers:{...answers},pins:[...pins],position:cur.id,mode,photos:[]};
 for(const row of [...photos.values()].flat())payload.photos.push({id:row.id,time:row.time,data:await toData(row.blob)});
 download(JSON.stringify(payload),'_백업.json','application/json')
 }catch{modal('백업 저장 실패');box.textContent='사진을 읽지 못했어요. 새로고침한 뒤 다시 시도해 주세요.'}
 finally{setBusy(false)}
}
async function parseBackupPhotos(list=[],known=find){
 if(!Array.isArray(list))throw Error();
 const rows=[];
 for(const row of list){
 if(!known(row.id)||!Number.isSafeInteger(row.time)||typeof row.data!=='string'||!row.data.startsWith('data:image/jpeg;base64,'))throw Error();
 const bytes=Uint8Array.from(atob(row.data.slice(23)),c=>c.charCodeAt(0));
 if(bytes[0]!==255||bytes[1]!==216)throw Error();
 const blob=new Blob([bytes],{type:'image/jpeg'}),img=new Image();img.src=row.data;await img.decode();
 rows.push(await identify(row.id,blob,row.time))
 }
 return rows
}
$('export').disabled=true;$('read').disabled=true;
function recorded(){return allQuestions.filter(q=>!skipped.has(q.id)&&filled(q))}
render();initPhotos();
