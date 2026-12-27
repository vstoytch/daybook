/* Word by word under a sentence: tap a word to see the other sentences that use it.
   Needs sentences.js and topics.js. The page sets THAIWORDS.say=(text)=>... for the sound. */
window.THAIWORDS=(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* every sentence once, then word -> sentences, shortest first */
const seen=new Set(),uses=new Map();
for(const s of[...THAITOPICS.topics.flatMap(t=>t.lines),...THAI.all,...THAITOPICS.more]){
  const id=s.th.replace(/ /g,'');if(seen.has(id))continue;seen.add(id);
  for(const k of new Set(s.words.map(w=>w.th))){if(!uses.has(k))uses.set(k,[]);uses.get(k).push(s)}}
for(const a of uses.values())a.sort((x,y)=>x.words.length-y.words.length);
const others=(w,self)=>(uses.get(w)||[]).filter(s=>s.th.replace(/ /g,'')!==self.replace(/ /g,''));
const FEW=5;
const html=(words,self)=>`<div class="wb" data-self="${esc(self)}"><div class="wbc" role="group" aria-label="Word by word">${words.map(w=>`<button type="button" aria-expanded="false" data-w="${esc(w.th)}" data-s="${esc(w.say)}" data-e="${esc(w.en)}"><b lang="th">${esc(w.th)}</b><span>${esc(w.say)}</span><small>${esc(w.en)}</small></button>`).join('')}</div><div class="wbp" hidden></div></div>`;
function panel(b,all){
  const box=b.closest('.wb'),p=box.querySelector('.wbp'),{w,s,e}=b.dataset,list=others(w,box.dataset.self),shown=all?list:list.slice(0,FEW);
  p.innerHTML=`<p class="wbh"><b lang="th">${esc(w)}</b> ${esc(s)}: ${esc(e)}</p>`+(list.length?`<p class="wbn">${box.dataset.self?'In other sentences':'In sentences'}. Tap one to hear it.</p><ul>${shown.map(x=>{
    const g=x.words.find(y=>y.th===w).en;
    return`<li><button type="button" data-hear="${esc(x.th)}"><b lang="th">${x.words.map(y=>y.th===w?`<mark>${esc(y.th)}</mark>`:esc(y.th)).join('')}</b><span>${x.words.map(y=>y.th===w?`<mark>${esc(y.say)}</mark>`:esc(y.say)).join(' ')}</span><i>${esc(x.en)}</i>${g.replace(/^to /,'')!==e.replace(/^to /,'')?`<small>Here it means: ${esc(g)}</small>`:''}</button></li>`}).join('')}</ul>${shown.length<list.length?`<button type="button" class="wbm">Show all ${list.length}</button>`:''}`:`<p class="wbn">No ${box.dataset.self?'other ':''}sentence uses this word yet.</p>`);
  p.hidden=false;
}
const api={html,others,say:()=>{}};
document.addEventListener('click',ev=>{
  const b=ev.target.closest('.wb button');if(!b)return;
  if(b.dataset.hear)return api.say(b.dataset.hear);
  const box=b.closest('.wb');
  if(b.classList.contains('wbm')){panel(box.querySelector('[aria-expanded=true]'),true);const n=box.querySelectorAll('[data-hear]')[FEW];if(n)n.focus({preventScroll:true});return}
  const was=b.getAttribute('aria-expanded')==='true';
  for(const x of box.querySelectorAll('[aria-expanded]'))x.setAttribute('aria-expanded','false');
  if(was){box.querySelector('.wbp').hidden=true;return}
  b.setAttribute('aria-expanded','true');panel(b);api.say(b.dataset.w);
});
const css=document.createElement('style');css.textContent=`
.wb{width:100%;text-align:left}.wbc{display:flex;flex-wrap:wrap;gap:6px}
.wbc button{min-height:44px;padding:5px 11px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:inherit;font:inherit;text-align:left;cursor:pointer}
.wbc b{display:block;font-size:18px;line-height:1.5}.wbc span,.wbc small{display:block;font-size:14px;line-height:1.4}.wbc small{color:var(--mute)}
.wbc button[aria-expanded=true]{border-color:light-dark(#1d3fbb,#9fb3ff);box-shadow:inset 0 0 0 1px light-dark(#1d3fbb,#9fb3ff)}
.wbp{margin-top:8px;padding:14px 16px;border:1px solid var(--line);border-radius:12px;background:var(--bg)}
.wbp p{margin:0}.wbh b{font-size:20px}.wbp .wbn{font-size:15px;color:var(--mute)}
.wbp ul{list-style:none;margin:8px 0 0;padding:0}.wbp li{border-top:1px solid var(--line);padding:0}
.wbp li button{display:block;width:100%;padding:10px 0;background:none;border:0;color:inherit;font:inherit;text-align:left;cursor:pointer}
.wbp li b{display:block;font-size:19px;line-height:1.6;overflow-wrap:anywhere}.wbp li span{display:block;font-size:15px;color:var(--mute)}.wbp li i{display:block;font-style:normal;font-size:16px}.wbp li small{display:block;font-size:14px;color:var(--mute)}
.wbp mark{background:none;color:light-dark(#1d3fbb,#9fb3ff);font-weight:700}
.wbm{min-height:44px;padding:0;background:none;border:0;color:light-dark(#1d3fbb,#9fb3ff);font:inherit;font-weight:600;cursor:pointer}`;
document.head.append(css);
return api;
})();
