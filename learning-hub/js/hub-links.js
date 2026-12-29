// cross-track lesson table
/* ---------- home: connections ---------- */
function titleOf(id){const it=INDEX.find(x=>x.id===id);return it?it.title:id}
$('#links').innerHTML=LINKS.map(l=>{const c=(k,id)=>id?`<button class="link" type="button" data-open="${k}|${id}">${id}: ${esc(titleOf(id))}</button>`:'<span style="color:var(--ink2)">&ndash;</span>';return `<tr><td><b>${esc(l.idea)}</b></td><td>${c('sql',l.sql)}</td><td>${c('mf',l.mf)}</td><td>${c('devops',l.devops)}</td></tr>`}).join('');
