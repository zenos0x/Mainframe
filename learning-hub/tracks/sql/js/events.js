// input, click and import handlers
/* ---------- events ---------- */
function setField(scope,id,key,v){
  if(scope==='topic')T(id)[key]=v;
  else if(scope==='week')W(id)[key]=v;
  else if(scope==='ex')X(id)[key]=v;
  else if(scope==='iv')Q(id)[key]=v;
  else if(scope==='set'){S[key]=v}
}
function refreshDerived(scope,id){
  paintHeader();
  if(tab==='topics'){
    document.querySelectorAll('.ghead[data-phase]').forEach(h=>{const p=D.phases.find(x=>x.name===h.dataset.phase);if(p)$('.gstat',h).innerHTML=gstat(phaseStats(p))});
    if(scope==='topic'){
      const st=T(id).status,d=document.getElementById('t-'+id);
      if(d){d.dataset.status=st;const pl=$('.pill',d);if(pl){pl.dataset.s=st;pl.textContent=label(st)}}
      const dot=document.querySelector('#toc a[data-id="'+id+'"] .tdot');if(dot)dot.dataset.s=st;
    }
  }
  if(tab==='practice'&&scope==='ex'){
    const st=X(id).status,d=document.getElementById('x-'+id);
    if(d){d.dataset.status=st;const pl=$('.pill',d);if(pl){pl.dataset.s=st;pl.textContent=label(st)}}
  }
  if(tab==='weekly'){const t=$('#wtot');if(t)t.innerHTML=weekTotals()}
  if(tab==='interview'&&scope==='iv'){const d=document.querySelector(`details[data-id="${id}"] .dot`);if(d)d.dataset.s=Q(id).status}
}
function onField(e){
  const el=e.target.closest('[data-f]');if(!el)return;
  const [scope,id,key]=el.dataset.f.split('|');
  const isChange=e.type==='change';
  if(scope==='set'){
    if(key==='name'){S.name=el.value.toUpperCase();storeSave();return}
    if(!isChange)return;
    if(key==='weekly')S.weekly=clamp(parseInt(el.value)||12,1,80);
    else if(key==='start'&&el.value)S.start=el.value;
    storeSave();render();return;
  }
  let v=el.value;
  if(el.type==='number')v=Math.max(0,parseFloat(v)||0);
  if(el.tagName==='SELECT'&&!isChange)return;
  setField(scope,id,key,v);
  if(key==='status'){el.dataset.s=v;const row=el.closest('[data-row]');if(row)row.dataset.status=v}
  storeSave();refreshDerived(scope,id);
}
document.addEventListener('input',e=>{
  const f=e.target.closest('[data-filter]');
  if(f){F[f.dataset.filter]=f.value;filterRender();return}
  onField(e);
});
document.addEventListener('change',e=>{
  const f=e.target.closest('[data-filter]');
  if(f){F[f.dataset.filter]=f.value;filterRender();return}
  if(e.target.id==='importFile'){doImport(e.target);return}
  onField(e);
});
function filterRender(){
  if(tab==='topics')learnRender();
  else if(tab==='practice')$('#xlist').innerHTML=exList();
  else if(tab==='interview')$('#qlist').innerHTML=interviewList();
  else if(tab==='reference'){const g=$('#glist');if(g)g.innerHTML=glossList()}
}
document.addEventListener('toggle',e=>{
  const d=e.target;
  if(d&&d.classList&&d.classList.contains('lt')){
    if(d.dataset.kind==='x'){if(d.open)fillEx(d)}
    else if(d.open){openSet.add(d.dataset.id);fillTopic(d)}else openSet.delete(d.dataset.id);
  }
},true);
let resetT=null;
function download(name,text,type){
  const blob=new Blob([text],{type});const l=document.createElement('a');
  l.href=URL.createObjectURL(blob);l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),1500);
}
function copyText(text,btn,done){
  const ok=()=>{if(btn){const o=btn.textContent;btn.textContent=done||'Copied';setTimeout(()=>{btn.textContent=o},1500)}};
  const fb=()=>{const t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(err){toast('Select the text and copy it manually')}t.remove()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(ok,fb);else fb();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-click]');if(!b)return;
  const a=b.dataset.click,id=b.dataset.id;
  if(a==='go')go(id);
  else if(a==='goPhase'){F.tp=id;F.ts='';F.tq='';go('topics')}
  else if(a==='openTopic'){e.preventDefault();openTopic(id)}
  else if(a==='openEx')openEx(id);
  else if(a==='continue')continueLearning();
  else if(a==='expandAll')document.querySelectorAll('#tlist details.lt').forEach(d=>{d.open=true});
  else if(a==='collapseAll')document.querySelectorAll('#tlist details.lt').forEach(d=>{d.open=false});
  else if(a==='cat'){F.ic=id;$('#chips').querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.id===id)));filterRender()}
  else if(a==='sheet'){refSheet=id;render()}
  else if(a==='markDone'){
    const sel=document.querySelector('select[data-f="'+b.dataset.scope+'|'+id+'|status"]');
    if(sel){sel.value='Completed';sel.dispatchEvent(new Event('change',{bubbles:true}));toast('Marked as completed')}
  }
  else if(a==='copy'){copyText($('code',b.closest('.code')).innerText,b,'Copied')}
  else if(a==='copySeed')copyText(D.db.seed,b,'Script copied');
  else if(a==='dlSeed'){download('shop_practice_db.sql',D.db.seed,'text/plain');toast('Script downloaded')}
  else if(a==='random'){
    const items=[...document.querySelectorAll('#qlist details')];if(!items.length)return;
    const pool=items.filter(d=>Q(d.dataset.id).status!=='Ready');const list=pool.length?pool:items;
    items.forEach(d=>d.open=false);const pick=list[Math.floor(Math.random()*list.length)];pick.open=true;pick.scrollIntoView({behavior:'smooth',block:'center'});
  }
  else if(a==='export'){download('sql-hub-progress.json',JSON.stringify(S,null,2),'application/json');toast('Progress exported')}
  else if(a==='import')$('#importFile').click();
  else if(a==='reset'){
    if(resetT){clearTimeout(resetT);resetT=null;S=defaults();storeSave();b.textContent='Reset';b.classList.remove('warn');heroPlayed=false;render();toast('Progress reset');}
    else{b.textContent='Click again to erase all progress';b.classList.add('warn');resetT=setTimeout(()=>{resetT=null;b.textContent='Reset';b.classList.remove('warn')},4000)}
  }
});
function doImport(input){
  const f=input.files&&input.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{try{const o=JSON.parse(r.result);if(typeof o!=='object'||!o||Array.isArray(o))throw 0;S=Object.assign(defaults(),o);storeSave();render();toast('Progress imported')}catch(err){toast('That file is not a valid progress export')}input.value=''};
  r.readAsText(f);
}
window.addEventListener('hashchange',()=>{const t=location.hash.slice(1);if(VIEWS[t]&&t!==tab)go(t)});
