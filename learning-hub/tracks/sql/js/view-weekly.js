// Weekly plan tab
/* ---------- weekly ---------- */
function viewWeekly(){
  const wi=weekInfo();
  const rows=D.weeks.map((w,i)=>{const n=i+1,r=weekRange(n),st=W(n);return `
  <div class="row wrow ${wi.wk===n?'now':''}" data-row data-status="${st.status}">
    <div><div class="wk">${n}</div></div>
    <div>${fmt(r[0])}<div class="td">to ${fmt(r[1])}${wi.wk===n?' · this week':''}</div></div>
    <div><div class="tt">${esc(w.phase)}</div><div class="td">${esc(w.focus)}</div></div>
    <div class="td" style="margin:0">${esc(w.deliverable)}</div>
    <div><label>Planned</label><b>${S.weekly} h</b></div>
    <div><label for="wa-${n}">Actual</label><input id="wa-${n}" class="num" style="width:70px" type="number" min="0" step="0.5" value="${st.actual||0}" data-f="week|${n}|actual"></div>
    <div><label>Status</label>${statusSel('week',n,st.status)}</div>
  </div>`}).join('');
  return `<section class="pagehead"><div><h1>Weekly plan</h1><p>Choose your start date and weekly hours; every date recalculates. The current week is marked in red. The default of ${S.weekly} hours a week covers about ${D.topics.reduce((a,t)=>a+t.hours,0)} hours of lessons across ${NW} weeks.</p></div></section>
  <div class="panel wsettings">
    <div><label for="st">Plan start date</label><input id="st" class="dt" type="date" value="${esc(S.start)}" data-f="set|start|start"></div>
    <div><label for="wh">Study hours per week</label><input id="wh" class="num" type="number" min="1" max="80" step="1" value="${S.weekly}" data-f="set|weekly|weekly"></div>
    <div class="td" style="color:var(--ink2);font-size:13.5px">Target finish date: <b style="color:var(--ink)">${fmt(addDays(parseDate(S.start),NW*7-1))}</b></div>
  </div>
  <div><div class="whead"><span>Week</span><span>Dates</span><span>Focus</span><span>Deliverable</span><span>Planned</span><span>Actual</span><span>Status</span></div>${rows}
  <div class="wtot" id="wtot">${weekTotals()}</div></div>`;
}
function weekTotals(){
  const a=D.weeks.reduce((s,_,i)=>s+(Number(W(i+1).actual)||0),0);
  const done=D.weeks.filter((_,i)=>W(i+1).status==='Completed').length;
  return `<span>Planned: ${S.weekly*NW} h</span><span>Logged: ${hrs(a)} h</span><span>Weeks completed: ${done} / ${NW}</span>`;
}
