// Practice tab
/* ---------- practice ---------- */
function visibleEx(){
  const q=F.xq.trim().toLowerCase();
  return D.exercises.filter(e=>(!F.xp||e.phase===F.xp)&&(!F.xs||X(e.id).status===F.xs)&&(!F.xd||e.diff===F.xd)&&(!q||(e.id+' '+e.title+' '+e.prompt).toLowerCase().includes(q)));
}
const diffCls=d=>d==='Hard'?'High':d==='Medium'?'Medium':'Low';
function exCard(e){
  const st=X(e.id);
  return `<details class="lt" id="x-${e.id}" data-kind="x" data-row data-id="${e.id}" data-status="${st.status}" style="--c:${phaseColor(e.phase)}">
  <summary><span class="tid">${e.id}</span><span class="ttl">${esc(e.title)}<span class="pri ${diffCls(e.diff)}">${e.diff}</span><span class="sum">${esc(e.prompt)}</span></span><span class="tm">Lesson ${e.topic}</span><span class="pill" data-s="${st.status}">${label(st.status)}</span></summary>
  <div class="lbody"></div></details>`;
}
function fillEx(d){
  const b=$('.lbody',d);if(!b||b.dataset.ready)return;
  const id=d.dataset.id,e=D.exercises.find(x=>x.id===id),st=X(id);
  b.innerHTML=`<div class="lesson"><p class="lead">${esc(e.prompt)}</p>
    <p class="src">Based on lesson <button class="link" type="button" data-click="openTopic" data-id="${e.topic}">${e.topic}: ${esc(D.lessons[e.topic].title)}</button>. Try it in your own SQL tool first.</p>
    <details class="qa"><summary>Hint</summary><p>${esc(e.hint)}</p></details>
    <details class="qa"><summary>Show a solution and the expected output</summary>${e.solution}</details></div>
  <div class="track">
    <div><label>Status</label>${statusSel('ex',id,st.status)}</div>
    <div class="tn" style="grid-column:span 2"><label for="xn-${id}">Notes</label><input id="xn-${id}" class="txt" type="text" value="${esc(st.notes)}" placeholder="Your approach, or a link to your solution" data-f="ex|${id}|notes"></div>
    <div><button class="btn" type="button" data-click="markDone" data-id="${id}" data-scope="ex">Mark as solved</button></div>
  </div>`;
  b.dataset.ready='1';
}
function exList(){
  const rows=visibleEx();
  if(!rows.length)return empty('No problems match these filters','Choose another phase, status or difficulty.');
  return D.phases.map(p=>{const r=rows.filter(e=>e.phase===p.name);if(!r.length)return '';
    const all=D.exercises.filter(e=>e.phase===p.name),dn=all.filter(e=>X(e.id).status==='Completed').length;
    return `<div class="ghead"><i class="sw" style="background:${phaseColor(p.name)}"></i><h3>${esc(p.name)}</h3><div class="gstat"><span>${dn}/${all.length} solved</span></div></div>`+r.map(exCard).join('')}).join('');
}
function viewPractice(){
  return `<section class="pagehead"><div><h1>Practice problems</h1><p>${D.exercises.length} problems on the practice database, from easy to interview-hard. Write your own answer first, then compare with the solution and its real output.</p></div></section>${CFG.labs}
  <div class="toolbar">
    <input type="search" placeholder="Search problems" value="${esc(F.xq)}" data-filter="xq" aria-label="Search problems">
    <select data-filter="xp" aria-label="Filter by phase"><option value="">All phases</option>${D.phases.map(p=>`<option${F.xp===p.name?' selected':''}>${esc(p.name)}</option>`).join('')}</select>
    <select data-filter="xd" aria-label="Filter by difficulty"><option value="">Any difficulty</option>${['Easy','Medium','Hard'].map(v=>`<option${F.xd===v?' selected':''}>${v}</option>`).join('')}</select>
    <select data-filter="xs" aria-label="Filter by status"><option value="">Any status</option>${STATUS3.map(v=>`<option value="${v}"${F.xs===v?' selected':''}>${label(v)}</option>`).join('')}</select>
  </div><div id="xlist">${exList()}</div>`;
}
function openEx(id){
  F.xp='';F.xs='';F.xd='';F.xq='';
  go('practice',false);
  const d=document.getElementById('x-'+id);
  if(d){d.open=true;fillEx(d);d.scrollIntoView({block:'start'})}
}
