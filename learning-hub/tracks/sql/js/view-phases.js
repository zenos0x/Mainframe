// Phases tab
/* ---------- roadmap ---------- */
function viewPhases(){
  const stops=D.phases.map((p,i)=>{const s=phaseStats(p);return `
  <div class="stop" style="--c:${COLORS[i]}"><div class="node" aria-hidden="true">${p.id}</div>
    <div class="panel">
      <div class="head"><h3>${esc(p.name.replace(/^P\d\s/,''))}</h3><span>${p.s===p.e?'Week '+p.s:'Weeks '+p.s+' to '+p.e} · ${s.n} lessons · ${s.hp} planned hours · ${s.xn} problems</span></div>
      <dl><dt>Goal</dt><dd>${esc(p.goal)}</dd><dt>Done when</dt><dd>${esc(p.milestone)}</dd><dt>Skills</dt><dd class="skills">${p.skills.split(', ').map(x=>`<span>${esc(x)}</span>`).join('')}</dd></dl>
      <div class="foot"><div class="meter" role="img" aria-label="${pctTxt(s.pct)} complete"><i style="width:${s.pct*100}%;background:${COLORS[i]}"></i></div><small>${pctTxt(s.pct)} · ${s.done}/${s.n} lessons done · ${s.xd}/${s.xn} problems solved</small><button class="link" type="button" data-click="goPhase" data-id="${esc(p.name)}">View lessons</button></div>
    </div></div>`}).join('');
  return `<section class="pagehead"><div><h1>Roadmap</h1><p>Seven phases take you from your first SELECT to window functions, schema design, tuning and interview-ready problem solving.</p></div></section><div class="route">${stops}</div>`;
}
