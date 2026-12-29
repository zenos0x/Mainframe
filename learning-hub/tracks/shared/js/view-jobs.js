// Job tracker tab
const JOB_STATUS=['Planned','Applied','Interview','Offer','Rejected','Withdrawn'];
function jobList(){
  if(!S.jobs.length)return empty('No applications yet','Add the first company above. Track every application here so follow-ups never slip.');
  return S.jobs.map((j,i)=>`
  <div class="row jrow" data-row data-status="${j.status}">
    <div><div class="tt">${esc(j.company)}</div><div class="td">${esc(j.role)}${j.source?' · '+esc(j.source):''}</div></div>
    <div><label for="jn-${i}">Notes</label><input id="jn-${i}" class="txt" type="text" value="${esc(j.notes)}" data-f="job|${i}|notes"></div>
    <div><label>Status</label>${statusSel('job',i,j.status,JOB_STATUS)}</div>
    <div class="sm"><label>Applied</label>${j.applied?fmt(parseDate(j.applied)):'Not yet'}</div>
    <div class="sm"><label>Follow up</label>${j.follow?fmt(parseDate(j.follow)):'None set'}</div>
    <div><label>&nbsp;</label><button class="del" type="button" data-click="delJob" data-id="${i}" aria-label="Delete ${esc(j.company)}">Delete</button></div>
  </div>`).join('');
}
function viewJobs(){
  const jc=k=>S.jobs.filter(j=>j.status===k).length;
  return `<section class="pagehead"><div><h1>Job tracker</h1><p>${CFG.jobsLede}</p></div></section>
  <div class="panel"><h2>Add an application</h2>
    <div class="addform">
      <div class="span2"><label for="j-company">Company</label><input id="j-company" class="field" type="text" placeholder="Company name"></div>
      <div class="span2"><label for="j-role">Role</label><input id="j-role" class="field" type="text" placeholder="${CFG.defaultRole}"></div>
      <div><label for="j-source">Source</label><input id="j-source" class="field" type="text" placeholder="LinkedIn"></div>
      <div><label for="j-status">Status</label><select id="j-status" class="field">${JOB_STATUS.map(v=>`<option${v==='Applied'?' selected':''}>${v}</option>`).join('')}</select></div>
      <div><label for="j-applied">Date applied</label><input id="j-applied" class="field" type="date"></div>
      <div><label for="j-follow">Follow up on</label><input id="j-follow" class="field" type="date"></div>
      <div class="span2"><label for="j-notes">Notes</label><input id="j-notes" class="field" type="text" placeholder="Contact, referral, next step"></div>
      <div><button class="btn" type="button" data-click="addJob">Add application</button></div>
    </div></div>
  <div class="funnel" style="background:var(--sheet);grid-template-columns:repeat(6,1fr)">${JOB_STATUS.map(k=>`<div><b>${jc(k)}</b><span>${k}</span></div>`).join('')}</div>
  <div id="jlist">${jobList()}</div>`;
}
