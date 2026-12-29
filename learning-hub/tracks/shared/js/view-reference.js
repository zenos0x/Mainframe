// Reference tab: cheat sheets and glossary
/* ----- reference: cheat sheets and glossary ----- */
let refSheet=CFG.firstSheet;
function glossList(){
  const q=F.gq.trim().toLowerCase();
  const rows=D.glossary.filter(([t,d])=>!q||(t+' '+d).toLowerCase().includes(q));
  return rows.length?`<dl class="gloss">${rows.map(([t,d])=>`<dt>${esc(t)}</dt><dd>${d}</dd>`).join('')}</dl>`:empty('No terms match','Try a shorter word or clear the search.');
}
function viewReference(){
  const chips=D.cheats.map(c=>`<button type="button" class="chip" aria-pressed="${refSheet===c.id}" data-click="sheet" data-id="${c.id}">${esc(c.short)}</button>`).join('')
    +`<button type="button" class="chip" aria-pressed="${refSheet==='glossary'}" data-click="sheet" data-id="glossary">Glossary<small>${D.glossary.length}</small></button>`;
  let body;
  if(refSheet==='glossary'){
    body=`<div class="toolbar" style="margin-bottom:6px"><input type="search" placeholder="Search terms" value="${esc(F.gq)}" data-filter="gq" aria-label="Search glossary"></div><div id="glist">${glossList()}</div>`;
  }else{
    const c=D.cheats.find(x=>x.id===refSheet)||D.cheats[0];
    body=`<div class="lesson card"><h2>${esc(c.title)}</h2><p class="lead">${c.lead}</p>${c.html}</div>`;
  }
  return `<section class="pagehead"><div><h1>Reference</h1><p>One-page cheat sheets for the commands and codes you will use most, and a glossary of the terms in this hub.</p></div></section>
  <div class="refnav">${chips}</div>${body}`;
}
