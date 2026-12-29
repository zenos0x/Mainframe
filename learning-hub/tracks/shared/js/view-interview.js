// Interview prep tab
const IV_STATUS=['Not Started','Learning','Ready'];
function interviewList(){
  const q=F.iq.trim().toLowerCase();
  const rows=D.interview.filter(x=>(!F.ic||x.cat===F.ic)&&(!F.is||Q(x.id).status===F.is)&&(!q||(x.q+' '+x.a).toLowerCase().includes(q)));
  if(!rows.length)return empty('No questions match these filters','Clear the search or pick another category.');
  return rows.map(x=>{const st=Q(x.id);return `
  <details class="q" data-row data-id="${x.id}"><summary><span class="dot" data-s="${st.status}"></span><span class="qt">${esc(x.q)}</span><span class="cat">${esc(x.cat)}</span></summary>
    <div class="qbody"><p>${esc(x.a)}</p>
      <div class="qctl"><div><label>Status</label>${statusSel('interview',x.id,st.status,IV_STATUS)}</div>
      <div><label for="c-${x.id}">Confidence</label><select id="c-${x.id}" data-f="interview|${x.id}|conf"><option value="">Not rated</option>${[1,2,3,4,5].map(n=>`<option value="${n}"${String(st.conf)===String(n)?' selected':''}>${n} of 5</option>`).join('')}</select></div></div>
    </div></details>`}).join('');
}
function viewInterview(){
  const cats=[...new Set(D.interview.map(q=>q.cat))];
  return `<section class="pagehead"><div><h1>Interview prep</h1><p>${D.interview.length} questions with short model answers. Try answering aloud before you open one, then rate how ready you feel.</p></div><button class="btn" type="button" data-click="random">Pick a random question</button></section>
  <div class="toolbar"><input type="search" placeholder="Search questions" value="${esc(F.iq)}" data-filter="iq" aria-label="Search questions">
    <select data-filter="is" aria-label="Filter by status"><option value="">Any status</option>${IV_STATUS.map(v=>`<option value="${v}"${F.is===v?' selected':''}>${label(v)}</option>`).join('')}</select></div>
  <div class="chips" id="chips">${['',...cats].map(c=>`<button type="button" class="chip" aria-pressed="${F.ic===c}" data-click="cat" data-id="${esc(c)}">${c||'All'}<small>${c?D.interview.filter(q=>q.cat===c).length:D.interview.length}</small></button>`).join('')}</div>
  <div id="qlist">${interviewList()}</div>`;
}
