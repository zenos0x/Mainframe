// Phases tab
function viewPhases(){
  const stops=D.phases.map((p,i)=>{const s=phaseStats(p);return `
  <div class="stop" style="--c:${COLORS[i]}"><div class="node" aria-hidden="true">${p.id}</div>
    <div class="panel">
      <div class="head"><h3>${esc(p.name.replace(/^P\d\s/,''))}</h3><span>Weeks ${p.s} to ${p.e} · ${s.n} topics · ${s.hp} planned hours</span></div>
      <dl><dt>Goal</dt><dd>${esc(p.goal)}</dd><dt>Done when</dt><dd>${esc(p.milestone)}</dd><dt>Skills</dt><dd class="skills">${p.skills.split(', ').map(x=>`<span>${esc(x)}</span>`).join('')}</dd></dl>
      <div class="foot"><div class="meter" role="img" aria-label="${pctTxt(s.pct)} complete"><i style="width:${s.pct*100}%;background:${COLORS[i]}"></i></div><small>${pctTxt(s.pct)} · ${s.done}/${s.n} topics done · ${hrs(s.hs)} h studied</small><button class="link" type="button" data-click="goPhase" data-id="${esc(p.name)}">View topics</button></div>
    </div></div>`}).join('');
  return `<section class="pagehead"><div><h1>Phases</h1><p>${CFG.phasesLede}</p></div></section><div class="route">${stops}</div>`;
}
