
'use strict';
const $=s=>document.querySelector(s);
const floating=$('#floating-follow'),reading=$('#reading');
function updateScroll(){const y=Math.max(0,window.scrollY||0);const vh=window.innerHeight||1;floating.hidden=y>=vh;const max=document.documentElement.scrollHeight-vh;reading.style.width=(max>0?Math.min(100,y/max*100):0)+'%';}
window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll);window.addEventListener('pageshow',updateScroll);updateScroll();
const checks=Array.from(document.querySelectorAll('.checkrow input'));const key='resume-toolkit-checklist-v1';try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))checks.forEach((c,i)=>c.checked=saved[i]===true)}catch{}
function updateChecklist(){const count=checks.filter(c=>c.checked).length;$('#check-count').textContent=count+' of '+checks.length+' completed';$('#check-progress').value=count;try{localStorage.setItem(key,JSON.stringify(checks.map(c=>c.checked)))}catch{}}
checks.forEach(c=>c.addEventListener('change',updateChecklist));$('#reset').addEventListener('click',()=>{checks.forEach(c=>c.checked=false);updateChecklist()});updateChecklist();
let timer;function notify(s){$('#status').textContent=s;clearTimeout(timer);timer=setTimeout(()=>{$('#status').textContent=''},3000)}
async function copyPrompt(btn){const text=document.getElementById(btn.dataset.copy).textContent;let copied=false;try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(text);copied=true}}catch{}if(!copied){const field=document.createElement('textarea');field.value=text;field.setAttribute('readonly','');field.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none';document.body.append(field);field.select();field.setSelectionRange(0,text.length);try{copied=document.execCommand('copy')}catch{}field.remove();btn.focus()}if(copied){btn.textContent='Copied!';notify('Prompt copied');setTimeout(()=>btn.textContent='Copy prompt',1700)}else{const detail=btn.closest('.prompt').querySelector('details');detail.open=true;notify('Copy unavailable here. Select the prompt and copy manually.')}}document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyPrompt(b)));
document.querySelectorAll('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>{$('.mobile-nav').open=false}));
