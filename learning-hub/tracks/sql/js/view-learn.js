// Learn tab: lesson list and lesson body
/* ---------- learn ---------- */
function groupHead(p,s){
  return `<div class="ghead" data-phase="${esc(p.name)}"><i class="sw" style="background:${phaseColor(p.name)}"></i><h3>${esc(p.name)}</h3><div class="gstat">${gstat(s)}</div></div>`;
}
const gstat=s=>`<span>${s.done}/${s.n} done</span><div class="mini"><i style="width:${s.pct*100}%"></i></div><b>${pctTxt(s.pct)}</b>`;
const openSet=new Set();
const TXT={};
function topicText(t){
  if(!TXT[t.id]){const L=D.lessons[t.id];TXT[t.id]=(t.id+' '+t.topic+' '+L.summary+' '+L.html.replace(/<[^>]+>/g,' ')).toLowerCase()}
  return TXT[t.id];
}
function visibleTopics(){
  const q=F.tq.trim().toLowerCase();
  return D.topics.filter(t=>(!F.tp||t.phase===F.tp)&&(!F.ts||T(t.id).status===F.ts)&&(!q||topicText(t).includes(q)));
}
function topicCard(t){
  const st=T(t.id),L=D.lessons[t.id];
  return `<details class="lt" id="t-${t.id}" data-kind="t" data-row data-id="${t.id}" data-status="${st.status}" style="--c:${phaseColor(t.phase)}"${openSet.has(t.id)?' open':''}>
  <summary><span class="tid">${t.id}</span><span class="ttl">${esc(t.topic)}<span class="pri ${t.priority}">${t.priority}</span><span class="sum">${esc(L.summary)}</span></span><span class="tm">${L.mins} min read · ${t.hours} h</span><span class="pill" data-s="${st.status}">${label(st.status)}</span></summary>
  <div class="lbody"></div></details>`;
}
function fillTopic(d){
  const b=$('.lbody',d);if(!b||b.dataset.ready)return;
  const id=d.dataset.id,t=D.topics.find(x=>x.id===id),L=D.lessons[id],st=T(id);
  const quiz=(D.quiz[id]||[]).map(([q,a])=>`<details class="qa"><summary>${q}</summary><p>${a}</p></details>`).join('');
  const exs=D.exercises.filter(e=>e.topic===id);
  b.innerHTML=`<div class="lesson"><p class="lead">${L.lead}</p>${L.html}</div>
  ${quiz?`<div class="quiz"><h3>Quick check</h3><p class="qh">Answer in your head first, then open each question to compare.</p>${quiz}</div>`:''}
  ${exs.length?`<p class="src">Practice problems for this lesson: ${exs.map(e=>`<button class="link" type="button" data-click="openEx" data-id="${e.id}">${e.id} ${esc(e.title)}</button>`).join(', ')}</p>`:''}
  <div class="track">
    <div><label>Status</label>${statusSel('topic',id,st.status)}</div>
    <div><label for="h-${id}">Hours spent (est. ${t.hours})</label><input id="h-${id}" class="num" type="number" min="0" step="0.5" value="${st.hours||0}" data-f="topic|${id}|hours"></div>
    <div class="tn"><label for="n-${id}">Notes</label><input id="n-${id}" class="txt" type="text" value="${esc(st.notes)}" placeholder="Add a note" data-f="topic|${id}|notes"></div>
    <div><button class="btn" type="button" data-click="markDone" data-id="${id}" data-scope="topic">Mark as completed</button></div>
  </div>`;
  b.dataset.ready='1';
}
function learnList(){
  const rows=visibleTopics();
  if(!rows.length)return empty('No lessons match these filters','Clear the search or choose another phase or status to see the full list.');
  return D.phases.map(p=>{const r=rows.filter(t=>t.phase===p.name);return r.length?groupHead(p,phaseStats(p))+r.map(topicCard).join(''):''}).join('');
}
function tocHtml(){
  const rows=visibleTopics();
  return D.phases.map(p=>{const r=rows.filter(t=>t.phase===p.name);if(!r.length)return '';
    return `<div class="tg" style="--c:${phaseColor(p.name)}"><div class="tgh"><i></i>${esc(p.name)}</div>${r.map(t=>`<a href="#t-${t.id}" data-click="openTopic" data-id="${t.id}"><i class="tdot" data-s="${T(t.id).status}"></i><span class="id">${t.id}</span>${esc(t.topic)}</a>`).join('')}</div>`}).join('');
}
function learnRender(){$('#tlist').innerHTML=learnList();$('#toc').innerHTML=tocHtml()}
function viewTopics(){
  return `<section class="pagehead"><div><h1>Learn</h1><p>Each lesson explains the idea, shows verified examples with real results, adds a real-world scenario, lists common mistakes and interview points, and ends with a quick check. Open a lesson, then set its status and log your hours.</p></div></section>
  <div class="toolbar">
    <input type="search" placeholder="Search lessons, for example LEFT JOIN, window or NULL" value="${esc(F.tq)}" data-filter="tq" aria-label="Search lessons">
    <select data-filter="tp" aria-label="Filter by phase"><option value="">All phases</option>${D.phases.map(p=>`<option${F.tp===p.name?' selected':''}>${esc(p.name)}</option>`).join('')}</select>
    <select data-filter="ts" aria-label="Filter by status"><option value="">Any status</option>${STATUS3.map(v=>`<option value="${v}"${F.ts===v?' selected':''}>${label(v)}</option>`).join('')}</select>
    <button class="tbtn" type="button" data-click="expandAll">Expand all</button><button class="tbtn" type="button" data-click="collapseAll">Collapse all</button>
  </div>
  <div class="learn"><nav class="toc" id="toc" aria-label="Lessons">${tocHtml()}</nav><div id="tlist">${learnList()}</div></div>`;
}
function openTopic(id){
  F.tp='';F.ts='';F.tq='';openSet.add(id);
  go('topics',false);
  const d=document.getElementById('t-'+id);
  if(d){d.open=true;fillTopic(d);d.scrollIntoView({block:'start'})}
}
function continueLearning(){
  const t=D.topics.find(x=>T(x.id).status==='In Progress')||D.topics.find(x=>T(x.id).status==='Not Started')||D.topics[0];
  openTopic(t.id);
}
