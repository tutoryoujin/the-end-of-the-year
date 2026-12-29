'use strict';
const nowYear=new Date().getFullYear();
function localValue(key,fallback){
 try{return JSON.parse(localStorage.getItem('yearbook.'+key))??fallback}catch{return fallback}
}
function setLocal(key,value){
 try{localStorage.setItem('yearbook.'+key,JSON.stringify(value));return true}catch{return false}
}
const yearParam=Number(new URLSearchParams(location.search).get('year'));
const year=yearParam>=1900&&yearParam<=nowYear+1&&Number.isInteger(yearParam)?yearParam:nowYear;
const defaults={nickname:'',roles:[],size:40};
const savedProfile=localValue('profile.'+year,null);
const profile=savedProfile||{...defaults};
const displayName=profile.nickname?profile.nickname+'의':'나의';
const journalTitle=(profile.nickname?displayName+' ':'')+year+' 연말 회고';
const roleOptions=[
 ['직장 생활','함께 일하면서 배운 것 중 가장 오래 남을 한 가지는?','동료의 말이나 태도로 내 방식이 달라진 순간이 있나요?'],
 ['학업','성적과 관계없이 가장 재미있게 배운 것은?','스스로 더 알아보고 싶었던 주제를 떠올려 보세요.'],
 ['창업·프리랜서','내 이름으로 일을 맡으며 새로 세운 기준은?','다시 의뢰가 들어오면 받아들일 일과 거절할 일을 생각해 보세요.'],
 ['부업·사이드 프로젝트','여러 일을 병행하며 꼭 지키고 싶어진 것은?','일을 마치고 남은 시간과 체력을 어떻게 쓰고 싶었나요?'],
 ['취업·이직 준비','새로운 자리를 찾으며 알게 된 나의 우선순위는?','조건이 비슷한 두 곳 중 하나를 고를 때 무엇이 결정적일까요?'],
 ['육아·가족 돌봄','누군가를 돌보며 나 자신도 돌볼 수 있었던 순간은?','도움을 받았던 순간이나 잠깐 혼자 보낸 시간을 떠올려 보세요.'],
 ['휴식·재충전','내가 다시 움직일 힘을 얻은 순간은?','무엇을 내려놓았을 때 조금 편안해졌나요?']
];
function validCustom(q){return q&&/^u-[a-z0-9-]{1,60}$/.test(q.id)&&typeof q.prompt==='string'&&q.prompt.trim().length>0&&q.prompt.length<=160}
let custom=localValue('own.'+year,[]).filter(validCustom);
let skipped=new Set(localValue('skip.'+year,[]));
