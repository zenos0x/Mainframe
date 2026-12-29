// loads each track in an iframe and routes tabs
/* ---------- frames ---------- */
const frames={},loaded={},pending={};
const wrap=$('#frames');
function ensureFrame(k){
  if(frames[k])return frames[k];
  const ldEl=document.createElement('div');ldEl.className='loading';ldEl.id='ld-'+k;ldEl.textContent='Loading '+TRACKS[k].name+'...';
  const f=document.createElement('iframe');
  f.title=TRACKS[k].name;f.id='fr-'+k;f.setAttribute('allow','clipboard-write');f.hidden=true;
  f.addEventListener('load',()=>{loaded[k]=true;const l=$('#ld-'+k);if(l)l.remove();flush(k)});
  wrap.appendChild(f);wrap.appendChild(ldEl);
  f.src=TRACKS[k].url;
  frames[k]=f;return f;
}
function flush(k){const p=pending[k];if(p){delete pending[k];post(k,p)}}
function post(k,msg){
  if(!loaded[k]){pending[k]=msg;return}
  try{frames[k].contentWindow.postMessage(msg,'*')}catch(e){}
}
let current='home';
function show(k,noHash){
  current=k;
  $('#home').hidden=k!=='home';
  wrap.hidden=k==='home';
  if(k!=='home'){ensureFrame(k);for(const x in frames){frames[x].hidden=x!==k;const l=$('#ld-'+x);if(l)l.hidden=x!==k}}
  document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-current',t.dataset.go===k?'page':'false'));
  if(k==='home')renderCards();
  if(!noHash){try{history.replaceState(null,'','#'+k)}catch(e){}}
  document.title=k==='home'?'Learning hub: Mainframe, SQL and DevOps':TRACKS[k].name+' | Learning hub';
}
function openLesson(k,id){show(k);post(k,{type:'open',id:id})}
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){show(g.dataset.go);return}
  const o=e.target.closest('[data-open]');if(o){const [k,id]=o.dataset.open.split('|');openLesson(k,id);return}
  const c=e.target.closest('[data-cont]');if(c){const k=c.dataset.cont;show(k);post(k,{type:'continue'});return}
});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h==='home'||TRACKS[h])show(h,true)});
