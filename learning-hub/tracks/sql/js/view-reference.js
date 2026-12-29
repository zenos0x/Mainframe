// Reference tab: cheat sheets and glossary
/* ---------- reference ---------- */
let refSheet='query';
function glossList(){
  const q=F.gq.trim().toLowerCase();
  const rows=D.glossary.filter(([t,d])=>!q||(t+' '+d).toLowerCase().includes(q));
  return rows.length?`<dl class="gloss">${rows.map(([t,d])=>`<dt>${esc(t)}</dt><dd>${d}</dd>`).join('')}</dl>`:empty('No terms match','Try a shorter word or clear the search.');
}
function viewReference(){
  const chips=D.cheats.map(c=>`<button type="button" class="chip" aria-pressed="${refSheet===c.id}" data-click="sheet" data-id="${c.id}">${esc(c.title)}</button>`).join('')
    +`<button type="button" class="chip" aria-pressed="${refSheet==='glossary'}" data-click="sheet" data-id="glossary">Glossary<small>${D.glossary.length}</small></button>`
    +`<button type="button" class="chip" aria-pressed="${refSheet==='resources'}" data-click="sheet" data-id="resources">Resources</button>`;
  let body;
  if(refSheet==='glossary'){
    body=`<div class="toolbar" style="margin-bottom:6px"><input type="search" placeholder="Search terms" value="${esc(F.gq)}" data-filter="gq" aria-label="Search glossary"></div><div id="glist">${glossList()}</div>`;
  }else if(refSheet==='resources'){
    body=`<div class="card"><h2>Resources</h2><p class="sub" style="margin:6px 0 10px">Free options are marked. Availability and content change, so check each provider's site.</p>${D.resources.map(r=>`<div class="rrow2"><div><b>${esc(r.name)}</b><div class="td">${esc(r.notes)}</div></div><div class="td">${esc(r.type)}</div><div><span class="cost ${r.cost.startsWith('Free')?'':'Paid'}">${esc(r.cost)}</span></div></div>`).join('')}</div>`;
  }else{
    const c=D.cheats.find(x=>x.id===refSheet)||D.cheats[0];
    body=`<div class="lesson card"><h2>${esc(c.title)}</h2><p class="lead">${c.lead}</p>${c.html}</div>`;
  }
  return `<section class="pagehead"><div><h1>Reference</h1><p>One-page cheat sheets, a glossary and a list of resources.</p></div></section>
  <div class="refnav">${chips}</div>${body}`;
}
