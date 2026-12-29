// Dashboard tab
/* ---------- dashboard ---------- */
function viewDashboard(){
  const o=overall(),wi=weekInfo(),n=wi.wk||1,wp=D.weeks[n-1],wl=W(n),rng=weekRange(n);
  const phs=D.phases.map((p,i)=>({p,i,s:phaseStats(p)}));
  const target=addDays(parseDate(S.start),NW*7-1);
  const rows=phs.map(({p,i,s})=>{
    const filled=Math.round(s.pct*10);
    const bar='█'.repeat(filled)+'░'.repeat(10-filled);
    return `<button class="srow" type="button" data-click="goPhase" data-id="${esc(p.name)}" data-s="${s.status}" style="--d:${160+i*90}ms" aria-label="${esc(p.name)}, ${pctTxt(s.pct)} complete. Open lessons">
      <span class="pn">${esc(p.name)}</span><span class="pw">${p.s===p.e?p.s:p.s+'-'+p.e}</span><span class="pd">${s.done}/${s.n}</span><span class="pb" aria-hidden="true">${bar}</span><span class="pp">${String(Math.round(s.pct*100)).padStart(3,' ')}%</span></button>`;
  }).join('');
  const inprog=D.topics.filter(t=>T(t.id).status==='In Progress').slice(0,4);
  const nextUp=D.topics.filter(t=>T(t.id).status==='Not Started').slice(0,4);
  const li=t=>`<li><button class="link t" type="button" data-click="openTopic" data-id="${t.id}">${esc(t.topic)}</button><span class="m">${esc(t.phase.split(' ')[0])} · ${t.hours} h</span></li>`;
  const todayFrac=wi.days>=0&&wi.days<NW*7?wi.days/(NW*7):null;
  const gantt=phs.map(({p,i,s})=>`<div class="grow"><div class="glabel"><i style="background:${COLORS[i]}"></i>${esc(p.name)}</div>
    <div class="gtrack"><div class="gbar" style="grid-column:${p.s} / ${p.e+1};--c:${COLORS[i]}"><span style="width:${s.pct*100}%"></span><b>${pctTxt(s.pct)}</b></div>${todayFrac!==null?`<i class="gtoday" style="left:${todayFrac*100}%"></i>`:''}</div></div>`).join('');
  const weekNums=Array.from({length:NW},(_,i)=>`<span>${i+1}</span>`).join('');
  const maxH=Math.max(...phs.map(x=>Math.max(x.s.hp,x.s.hs,1)));
  const hoursRows=phs.map(({p,s})=>`<div class="brow"><span>${esc(p.name)}</span><div class="bt"><i class="p" style="width:${s.hp/maxH*100}%"></i><i class="s" style="width:${s.hs/maxH*100}%"></i></div><span class="n">${hrs(s.hs)} / ${s.hp} h</span></div>`).join('');
  const exRows=phs.map(({p,s})=>`<div class="brow"><span>${esc(p.name)}</span><div class="bt"><i class="p" style="width:${s.xn?s.xd/s.xn*100:0}%;background:var(--teal);height:100%"></i></div><span class="n">${s.xd} / ${s.xn}</span></div>`).join('');
  const cats=[...new Set(D.interview.map(q=>q.cat))];
  const catRows=cats.map(c=>{const qs=D.interview.filter(q=>q.cat===c);const r=qs.filter(q=>Q(q.id).status==='Ready').length;return `<div class="brow"><span>${esc(c)}</span><div class="bt"><i class="p" style="width:${r/qs.length*100}%;background:var(--green);height:100%"></i></div><span class="n">${r} / ${qs.length}</span></div>`}).join('');
  return `
  <section>
    <h1>Learn SQL in and out</h1>
    <p class="lede">A ${NW}-week plan with ${D.topics.length} full lessons, ${D.exercises.length} practice problems and ${D.interview.length} interview questions. Every example runs on one practice database, and every result you see was produced by actually running the query.</p>
    <p style="margin-top:16px"><button class="btn" type="button" data-click="continue">Continue learning</button></p>
  </section>
  <section class="console ${heroPlayed?'':'play'}" aria-label="Roadmap shown as a SQL result">
    <div class="cl dim">-- learner: <input class="jobname" data-f="set|name|name" value="${esc(S.name)}" placeholder="YOUR NAME" maxlength="18" aria-label="Your name"></div>
    <div class="cl dim">-- start ${fmt(wi.st)}   target ${fmt(target)}   week ${wi.wk} of ${NW}</div>
    <div class="cl"><span class="k">SELECT</span> phase, weeks, done, progress <span class="k">FROM</span> my_sql_roadmap <span class="k">ORDER BY</span> phase;</div>
    <div class="shead"><span>phase</span><span>weeks</span><span>done</span><span>progress</span></div>
    <div class="srule"></div>
    ${rows}
    <div class="cl dim">(${D.phases.length} rows)   overall ${pctTxt(o.pct)}   topics ${o.done}/${o.n}   hours ${hrs(o.hs)}/${o.hp}</div>
  </section>
  <section class="strip" aria-label="Progress summary">
    <div><b>${pctTxt(o.pct)}</b><span>Overall progress</span></div>
    <div><b>${o.done}<small> / ${o.n}</small></b><span>Lessons completed</span></div>
    <div><b>${hrs(o.hs)}<small> / ${o.hp}</small></b><span>Hours studied</span></div>
    <div><b>${o.xd}<small> / ${o.xn}</small></b><span>Problems solved</span></div>
    <div><b>${o.ir}<small> / ${o.iq}</small></b><span>Interview answers ready</span></div>
    <div><b>${wi.wk}<small> / ${NW}</small></b><span>${wi.wk===0?'Plan not started yet':'Current week'}</span></div>
  </section>
  <div class="cols">
    <section class="panel">
      <h2>${wi.wk===0?'Week 1 preview':wi.done?'Plan period finished':'This week'}</h2>
      <p class="sub">${wi.wk===0?`Your plan starts on ${fmt(wi.st)}.`:`Week ${n} of ${NW}, ${fmt(rng[0])} to ${fmt(rng[1])}`}</p>
      <dl class="kv" style="margin-top:14px">
        <dt>Phase</dt><dd>${esc(wp.phase)}</dd>
        <dt>Study</dt><dd>${esc(wp.focus)}</dd>
        <dt>Deliverable</dt><dd>${esc(wp.deliverable)}</dd>
        <dt>Hours</dt><dd>${hrs(Number(wl.actual)||0)} logged of ${S.weekly} planned
          <div class="meter"><i style="width:${clamp((Number(wl.actual)||0)/(S.weekly||1),0,1)*100}%"></i></div></dd>
      </dl>
      <p style="margin-top:14px"><button class="link" type="button" data-click="go" data-id="weekly">Open weekly plan</button></p>
    </section>
    <section class="panel">
      <h2>What's next</h2>
      <p class="group-label">In progress</p>
      ${inprog.length?`<ul class="list">${inprog.map(li).join('')}</ul>`:`<p class="sub">Nothing started yet. Open a lesson and set it to In progress.</p>`}
      <p class="group-label">Up next</p>
      ${nextUp.length?`<ul class="list">${nextUp.map(li).join('')}</ul>`:`<p class="sub">Every lesson has been started. Keep going.</p>`}
      <p style="margin-top:14px"><button class="link" type="button" data-click="go" data-id="topics">Open all lessons</button></p>
    </section>
  </div>
  <section class="panel">
    <h2>${NW}-week timeline</h2>
    <div class="gscroll"><div class="gantt" style="margin-top:14px;--wk:${NW};min-width:620px">
      <div class="grow"><div></div><div class="gweeks">${weekNums}</div></div>
      ${gantt}
    </div></div>
    <div class="gnote"><span>Bars fill as lessons are completed.</span>${todayFrac!==null?'<span><i></i>Today</span>':''}</div>
  </section>
  <div class="cols three">
    <section class="panel"><h2>Hours by phase</h2>${hoursRows}<div class="legend"><span><i style="background:#BFD0EA"></i>Planned</span><span><i style="background:var(--blue)"></i>Studied</span></div></section>
    <section class="panel"><h2>Problems solved</h2>${exRows}</section>
    <section class="panel"><h2>Interview readiness</h2>${catRows}</section>
  </div>`;
}
