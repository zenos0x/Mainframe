// search across all lessons
/* ---------- home: search ---------- */
const q=$('#q'),res=$('#results');
$('#nLessons').textContent=INDEX.length;
function search(){
  const v=q.value.toLowerCase().trim();
  if(!v){res.hidden=true;res.innerHTML='';return}
  const words=v.split(/\s+/);
  const scored=[];
  for(const it of INDEX){
    let sc=0;const title=it.title.toLowerCase();
    for(const w of words){
      if(it.id.toLowerCase()===w)sc+=50;
      else if(title.includes(w))sc+=10;
      else if(it.kw.includes(w))sc+=3;
      else{sc=-1;break}
    }
    if(sc>0)scored.push([sc,it]);
  }
  scored.sort((a,b)=>b[0]-a[0]);
  const top=scored.slice(0,12);
  res.hidden=false;
  res.innerHTML=top.length?top.map(([,it])=>`<button class="hit" type="button" data-open="${it.t}|${it.id}" style="--c:${TRACKS[it.t].color}"><span class="chip">${({mf:'Mainframe',sql:'SQL',devops:'DevOps'})[it.t]}</span><span class="t">${esc(it.id)}  ${esc(it.title)}<span class="s">${esc(it.summary)}</span></span><span class="m">${esc(it.phase)}</span></button>`).join('')
    :'<div class="none">No lessons match. Try a shorter word or a command name.</div>';
}
q.addEventListener('input',search);
