/* Phones keep an old copy of a page for a while. When a page opens (or you come back to it),
   ask the server for its date and reload once if a newer version is out. */
(()=>{
let last=0;
async function check(){
  /* never interrupt practice or an exercise */
  if(/^#(practise|exercise|check|guitar)/.test(location.hash)||Date.now()-last<30000)return;last=Date.now();
  try{
    const r=await fetch(location.pathname+location.search,{cache:'no-cache'}),m=r.headers.get('last-modified');
    if(!r.ok||!m||Date.parse(m)-Date.parse(document.lastModified)<2000)return;
    await r.text();
    if(sessionStorage.getItem('fresh')===location.pathname+m)return;
    sessionStorage.setItem('fresh',location.pathname+m);
    if(!/^#(practise|exercise|check|guitar)/.test(location.hash))location.reload();
  }catch(e){}
}
check();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
addEventListener('pageshow',e=>{if(e.persisted)check()});
})();
