'use strict';
// This page renders only the link payload. It never opens the journal data stores.
const $=id=>document.getElementById(id),busy=false;
let year,sharedItems=[];
function button(parent,cls,html,fn,label){
 const b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=fn;
 if(label){b.title=label;b.setAttribute('aria-label',label)}parent.append(b);return b
}
try{
 const encoded=location.hash.slice(1);
 if(encoded.length>8000||!/^v1\.[\w-]+$/.test(encoded))throw Error();
 const raw=atob(encoded.slice(3).replace(/-/g,'+').replace(/_/g,'/'));
 const obj=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0))));
 if(!Number.isInteger(obj.year)||obj.year<1900||obj.year>3000||!Array.isArray(obj.items)||obj.items.length<1||obj.items.length>12)throw Error();
 year=obj.year;
 sharedItems=obj.items.map(([prompt,text])=>{
 if(typeof prompt!=='string'||!prompt.trim()||prompt.length>180||typeof text!=='string'||!text.trim())throw Error();
 return {prompt,text,images:[],id:String(Math.random())}
 })
}catch{$('notice').textContent='링크가 잘렸거나 올바르지 않아요. 전체 주소를 다시 받아 주세요.'}
