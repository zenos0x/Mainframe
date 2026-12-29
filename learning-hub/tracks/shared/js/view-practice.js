// Practice tab
function practiceList(){
  let out='',shown=0;
  D.phases.forEach(p=>{
    if(F.pp&&F.pp!==p.name)return;
    const rows=D.exercises.filter(e=>e.phase===p.name&&(!F.ps||P(e.id).status===F.ps));
    if(!rows.length)return;shown+=rows.length;
    const done=D.exercises.filter(e=>e.phase===p.name&&P(e.id).status==='Completed').length,tot=D.exercises.filter(e=>e.phase===p.name).length;
    out+=`<div class="ghead"><i class="sw" style="background:${phaseColor(p.name)}"></i><h3>${esc(p.name)}</h3><div class="gstat"><span>${done}/${tot} done</span></div></div>`+rows.map(e=>{const st=P(e.id);return `
    <div class="row prow" data-row data-status="${st.status}">
      <div><div class="tt">${esc(e.title)}<span class="pri ${e.diff==='Hard'?'High':e.diff==='Medium'?'Medium':'Low'}">${e.diff}</span></div><div class="td">${esc(e.desc)}</div></div>
      <div><label>Status</label>${statusSel('practice',e.id,st.status)}</div>
      <div><label for="d-${e.id}">Date done</label><input id="d-${e.id}" class="dt" type="date" value="${esc(st.date)}" data-f="practice|${e.id}|date"></div>
      <div><label for="pn-${e.id}">Notes or repo link</label><input id="pn-${e.id}" class="txt" type="text" value="${esc(st.notes)}" placeholder="Add a note" data-f="practice|${e.id}|notes"></div>
    </div>`}).join('');
  });
  return shown?out:empty('No exercises match these filters','Choose another phase or status to see more.');
}
function viewPractice(){
  return `<section class="pagehead"><div><h1>Practice exercises</h1><p>${CFG.practiceLede}</p></div></section>${CFG.labs}
  <div class="toolbar">
    <select data-filter="pp" aria-label="Filter by phase"><option value="">All phases</option>${D.phases.map(p=>`<option${F.pp===p.name?' selected':''}>${esc(p.name)}</option>`).join('')}</select>
    <select data-filter="ps" aria-label="Filter by status"><option value="">Any status</option>${STATUS3.map(v=>`<option value="${v}"${F.ps===v?' selected':''}>${label(v)}</option>`).join('')}</select>
  </div><div id="plist">${practiceList()}</div>`;
}
