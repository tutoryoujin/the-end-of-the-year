'use strict';
const welcome=$('welcome');
const make=(parent,tag,cls,text)=>{
 const el=document.createElement(tag);el.className=cls;if(text!=null)el.textContent=text;
 parent.append(el);return el
};
function goYear(y){
 const url=new URL(location.href);url.search='';url.hash='';url.searchParams.set('year',y);
 if(Number(y)===year)location.reload();else location.assign(url.href)
}
function showSettings(first=false){
 if(!first)modal('회고 설정',true);
 const place=first?welcome:box;
 place.replaceChildren();
 const form=make(place,'form','config');
 if(first){
 const heading=make(form,'div','formHeading');make(heading,'h2','','나의 회고 시작하기');
 const quick=button(heading,'quiet','설정 건너뛰기',()=>start({...defaults},year));quick.type='button'
 }
 const fields=make(form,'div','fields');
 const nickLabel=make(fields,'label','field','닉네임 ');
 make(nickLabel,'small','','선택');
 const nick=make(nickLabel,'input','input');nick.maxLength=16;nick.value=profile.nickname;
 nick.placeholder='어떻게 불러드릴까요?';nick.autocomplete='off';
 const yearLabel=make(fields,'label','field','회고 연도');
 const choose=make(yearLabel,'select','input');
 for(let i=nowYear+1;i>=1900;i--)choose.add(new Option(i+'년',i,false,i===year));
 const roles=make(form,'fieldset','block');
 const legend=make(roles,'legend','','올해 내 일상은 어땠나요? ');
 make(legend,'small','','여러 개 선택 가능');
 const chips=make(roles,'div','chips');
 roleOptions.forEach(([name],i)=>{
 const label=make(chips,'label','chip'),check=make(label,'input','');check.type='checkbox';check.value=i;
 check.checked=profile.roles.includes(i);make(label,'span','',name)
 });
 const length=make(form,'fieldset','block');
 make(length,'legend','','얼마나 돌아보고 싶나요?');
 const grid=make(length,'div','lengthGrid');
 [[15,'가볍게','15문항 · 약 15분'],[40,'차근차근','40문항 · 약 40분'],[89,'깊이 있게','전체 · 1시간 이상']].forEach(([value,name,info])=>{
 const label=make(grid,'label','lengthChoice'),radio=make(label,'input','');
 radio.type='radio';radio.name='size';radio.value=value;radio.checked=profile.size===value;
 const card=make(label,'span','');make(card,'strong','',name);make(card,'small','',info)
 });
 const info=make(form,'p','configNote');
 const foot=make(form,'div','foot');
 const privacy=make(foot,'span','privacy');privacy.innerHTML=svg('check')+'기록은 이 브라우저에만 저장돼요.';
 const submit=make(foot,'button','solid');submit.type='submit';
 function reflect(){
 const y=Number(choose.value),saved=localValue('profile.'+y,null);
 const other=y!==year&&!!saved;
 submit.textContent=other?y+'년 회고 열기':first||y!==year?'회고 시작하기':'변경 사항 저장';
 info.textContent=other?'이미 작성한 연도예요. 저장된 설정과 기록을 불러와요.':'선택한 일상에 맞춰 질문이 달라져요. 나중에 설정을 바꿔도 쓴 글은 모아보기에 남아요.';
 roles.disabled=length.disabled=nick.disabled=other;
 }
 choose.onchange=reflect;reflect();
 form.onsubmit=e=>{
 e.preventDefault();
 const y=Number(choose.value);
 if(y!==year&&localValue('profile.'+y,null)){goYear(y);return}
 start({nickname:nick.value.trim(),roles:Array.from(chips.querySelectorAll('input:checked'),ch=>Number(ch.value)),size:Number(form.elements.size.value)},y)
 };
 const years=localValue('years',[]).filter(y=>y!==year||!first);
 if(years.length){
 const archive=make(place,'section','archive');
 make(archive,'h3','','연도별 기록');
 for(const y of years.sort((x,z)=>z-x)){
 const stats=localValue('count.'+y,null);
 const b=button(archive,'option',svg('book'),()=>goYear(y));
 make(b,'span','',y+'년 회고');make(b,'small','',stats?stats.n+' / '+stats.total+' 작성':'열기');
 if(y===year){b.disabled=true;make(b,'small','','현재 연도')}
 }
 }
}
function start(config,y){
 const ok=setLocal('profile.'+y,config);
 if(!ok){
 if(d.open)d.close();document.body.classList.remove('newJournal');welcome.hidden=true;
 say('설정을 저장할 수 없어 기본 질문으로 시작해요. 기록은 파일로 백업해 주세요.');return
 }
 setLocal('years',[...new Set([...localValue('years',[]),y])]);
 goYear(y)
}
function addQuestion(){
 modal('내 질문 추가');
 const form=make(box,'form','ownForm');
 make(form,'p','','올해의 나에게 꼭 묻고 싶은 질문을 적어보세요.');
 const field=make(form,'textarea','input');field.maxLength=160;field.required=true;field.setAttribute('aria-label','내 질문');field.placeholder='예를 들어, 올해 가장 용기 낸 대화는?';
 const add=make(form,'button','solid','질문 추가');add.type='submit';field.focus();
 form.onsubmit=e=>{
 e.preventDefault();const prompt=field.value.trim();if(!prompt)return;
 const item={id:'u-'+crypto.randomUUID(),prompt};
 if(!setLocal('own.'+year,custom.concat(item))){make(form,'p','','저장 공간을 확인해 주세요.');return}
 const q=ownRecord(item,custom.length);custom.push(item);allQuestions.push(q);answers[q.id]='';
 questions=planned().filter(q=>!skipped.has(q.id));go(q)
 }
}
function restoreSkipped(){
 modal('건너뛴 질문');make(box,'p','','질문을 누르면 다시 작성할 수 있어요.');
 allQuestions.filter(q=>skipped.has(q.id)).forEach(q=>option('plus',q.prompt,sections[q.s][0],()=>{
 skipped.delete(q.id);setLocal('skip.'+year,[...skipped]);questions=planned().filter(x=>!skipped.has(x.id));go(q)
 }))
}
$('skip').onclick=()=>{
 if(filled(cur)||questions.length<2||!questions.includes(cur))return;
 const index=questions.indexOf(cur);skipped.add(cur.id);setLocal('skip.'+year,[...skipped]);
 questions=questions.filter(q=>q!==cur);go(questions.slice(index).find(q=>!filled(q))||questions.find(q=>!filled(q))||questions.at(-1));
 say('진행률에서 제외했어요. 목차에서 다시 추가할 수 있어요.')
};
$('settings').onclick=()=>showSettings(false);
$('yearTitle').textContent=year+' 연말 회고';
document.title=year+' 연말 회고 · 한 해의 기록';
if(savedProfile)$('hello').textContent=(profile.nickname?profile.nickname+'님, ':'')+(year===nowYear?'올해는':year+'년은')+' 어떤 한 해였나요?';
else{
 document.body.classList.add('newJournal');welcome.hidden=false;
 showSettings(true)
}
