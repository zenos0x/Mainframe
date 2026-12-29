// Dashboard tab
function viewDashboard(){
  const o=overall(),wi=weekInfo(),n=wi.wk||1,wp=D.weeks[n-1],wl=W(n),rng=weekRange(n);
  const phs=D.phases.map((p,i)=>({p,i,s:phaseStats(p)}));
  const target=addDays(parseDate(S.start),167);
  const rc={'Completed':'RC=0000','In Progress':'ACTIVE','Not Started':'QUEUED'};
  const steps=phs.map(({p,i,s})=>{
    const filled=Math.round(s.pct*10);
    const bar='█'.repeat(filled)+'░'.repeat(10-filled);
    const st=STEPS[i];
    return `<button class="step" type="button" data-click="goPhase" data-id="${esc(p.name)}" data-s="${s.status}" style="--d:${140+i*90}ms" aria-label="${esc(p.name)}, ${pctTxt(s.pct)} complete. Open topics">
      <span class="sn">//${st[0]}</span><span class="sx">EXEC PGM=<em>${st[1]}</em></span><span class="sd">${esc(st[2])}</span><span class="sw">WK ${p.s}-${p.e}</span><span class="sb" aria-hidden="true">${bar}</span><span class="sr">${rc[s.status]}</span></button>`;
  }).join('');
  const inprog=D.topics.filter(t=>T(t.id).status==='In Progress').slice(0,4);
  const nextUp=D.topics.filter(t=>T(t.id).status==='Not Started').slice(0,4);
  const li=t=>`<li><button class="link t" type="button" data-click="openTopic" data-id="${t.id}">${esc(t.topic)}</button><span class="m">${esc(t.phase.split(' ')[0])} · ${t.hours} h</span></li>`;
  const todayFrac=wi.days>=0&&wi.days<168?wi.days/168:null;
  const gantt=phs.map(({p,i,s})=>`<div class="grow"><div class="glabel"><i style="background:${COLORS[i]}"></i>${esc(p.name)}</div>
    <div class="gtrack"><div class="gbar" style="grid-column:${p.s} / ${p.e+1};--c:${COLORS[i]}"><span style="width:${s.pct*100}%"></span><b>${pctTxt(s.pct)}</b></div>${todayFrac!==null?`<i class="gtoday" style="left:${todayFrac*100}%"></i>`:''}</div></div>`).join('');
  const weekNums=Array.from({length:24},(_,i)=>`<span>${i+1}</span>`).join('');
  const maxH=Math.max(...phs.map(x=>Math.max(x.s.hp,x.s.hs,1)));
  const hoursRows=phs.map(({p,s})=>`<div class="brow"><span>${esc(p.name)}</span><div class="bt"><i class="p" style="width:${s.hp/maxH*100}%"></i><i class="s" style="width:${s.hs/maxH*100}%"></i></div><span class="n">${hrs(s.hs)} / ${s.hp} h</span></div>`).join('');
  const cats=[...new Set(D.interview.map(q=>q.cat))];
  const catRows=cats.map(c=>{const qs=D.interview.filter(q=>q.cat===c);const r=qs.filter(q=>Q(q.id).status==='Ready').length;return `<div class="brow"><span>${esc(c)}</span><div class="bt"><i class="p" style="width:${r/qs.length*100}%;background:var(--green);height:100%"></i></div><span class="n">${r} / ${qs.length}</span></div>`}).join('');
  const jc=k=>S.jobs.filter(j=>j.status===k).length;
  const applied=S.jobs.filter(j=>['Applied','Interview','Offer','Rejected'].includes(j.status)).length;
  return `
  <section>
    <h1>From first login to first offer</h1>
    <p class="lede">${CFG.lede}</p>
    <p style="margin-top:16px"><button class="btn" type="button" data-click="continue">Continue learning</button></p>
  </section>
  <section class="console ${heroPlayed?'':'play'}" aria-label="Roadmap shown as a JCL job">
    <div class="cl"><span class="k">//CAREER</span>  <span class="w">JOB</span> (${CFG.jobClass}),'<input class="jobname" data-f="set|name|name" value="${esc(S.name)}" placeholder="YOUR NAME" maxlength="18" aria-label="Your name for the job card">',CLASS=A</div>
    <div class="cl dim">//*  START ${fmt(wi.st)}   TARGET ${fmt(target)}   WEEK ${wi.wk} OF 24</div>
    ${steps}
    <div class="cl dim">//*  OVERALL ${pctTxt(o.pct)}   TOPICS ${o.done}/${o.n}   HOURS ${hrs(o.hs)}/${o.hp}</div>
    <div class="cl">/*</div>
  </section>
  <section class="strip" aria-label="Progress summary">
    <div><b>${pctTxt(o.pct)}</b><span>Overall progress</span></div>
    <div><b>${o.done}<small> / ${o.n}</small></b><span>Topics completed</span></div>
    <div><b>${hrs(o.hs)}<small> / ${o.hp}</small></b><span>Hours studied</span></div>
    <div><b>${o.pd}<small> / ${o.pn}</small></b><span>Exercises done</span></div>
    <div><b>${o.ir}<small> / ${o.iq}</small></b><span>Interview answers ready</span></div>
    <div><b>${applied}</b><span>Applications sent</span></div>
  </section>
  <div class="cols">
    <section class="panel">
      <h2>${wi.wk===0?'Week 1 preview':wi.done?'Plan period finished':'This week'}</h2>
      <p class="sub">${wi.wk===0?`Your plan starts on ${fmt(wi.st)}.`:`Week ${n} of 24, ${fmt(rng[0])} to ${fmt(rng[1])}`}</p>
      <dl class="kv" style="margin-top:14px">
        <dt>Phase</dt><dd>${esc(wp.phase)}</dd>
        <dt>Study</dt><dd>${esc(wp.focus)}</dd>
        <dt>Checkpoint</dt><dd>${esc(wp.deliverable)}</dd>
        <dt>Hours</dt><dd>${hrs(Number(wl.actual)||0)} logged of ${S.weekly} planned
          <div class="meter"><i style="width:${clamp((Number(wl.actual)||0)/(S.weekly||1),0,1)*100}%"></i></div></dd>
      </dl>
      <p style="margin-top:14px"><button class="link" type="button" data-click="go" data-id="weekly">Open weekly plan</button></p>
    </section>
    <section class="panel">
      <h2>What's next</h2>
      <p class="group-label">In progress</p>
      ${inprog.length?`<ul class="list">${inprog.map(li).join('')}</ul>`:`<p class="sub">Nothing started yet. Pick a topic and set it to In progress.</p>`}
      <p class="group-label">Up next</p>
      ${nextUp.length?`<ul class="list">${nextUp.map(li).join('')}</ul>`:`<p class="sub">Every topic has been started. Keep going.</p>`}
      <p style="margin-top:14px"><button class="link" type="button" data-click="go" data-id="topics">Open all lessons</button></p>
    </section>
  </div>
  <section class="panel">
    <h2>24-week timeline</h2>
    <div class="gscroll"><div class="gantt" style="margin-top:14px">
      <div class="grow"><div></div><div class="gweeks">${weekNums}</div></div>
      ${gantt}
    </div></div>
    <div class="gnote"><span>Bars fill as topics are completed (week numbers along the top).</span>${todayFrac!==null?'<span><i></i>Today</span>':''}</div>
  </section>
  <div class="cols three">
    <section class="panel"><h2>Hours by phase</h2>${hoursRows}<div class="legend"><span><i style="background:#BFD0EA"></i>Planned</span><span><i style="background:var(--blue)"></i>Studied</span></div></section>
    <section class="panel"><h2>Interview readiness</h2>${catRows}</section>
    <section class="panel"><h2>Job search</h2>
      <div class="funnel"><div><b>${jc('Planned')}</b><span>Planned</span></div><div><b>${jc('Applied')}</b><span>Applied</span></div><div><b>${jc('Interview')}</b><span>Interview</span></div><div><b>${jc('Offer')}</b><span>Offer</span></div><div><b>${jc('Rejected')}</b><span>Rejected</span></div></div>
      <p style="margin-top:14px"><button class="link" type="button" data-click="go" data-id="jobs">${S.jobs.length?'Open job tracker':'Add your first application'}</button></p>
    </section>
  </div>`;
}
