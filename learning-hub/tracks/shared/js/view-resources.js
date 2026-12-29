// Resources tab
function viewResources(){
  return `<section class="pagehead"><div><h1>Resources</h1><p>Where to learn each phase. Free programs can change, so confirm availability on the provider's site.</p></div></section>
  <div>${D.resources.map(r=>{const st=R(r.id);return `
  <div class="row rrow" data-row data-status="${st.status}">
    <div><div class="tt">${esc(r.name)}</div><div class="td">${esc(r.notes)}</div></div>
    <div class="td" style="margin:0">${esc(r.type)}<br>${esc(r.covers)}<br><span class="cost ${r.cost}">${r.cost}</span></div>
    <div><label>My status</label>${statusSel('resource',r.id,st.status)}</div>
  </div>`}).join('')}</div>`;
}
