// home page track cards
/* ---------- home: cards ---------- */
function renderCards(){
  let blocked=false;
  $('#cards').innerHTML=['mf','sql','devops'].map(k=>{
    const T=TRACKS[k],C=COUNTS[k],st=load(T.key);
    if(st===undefined)blocked=true;
    const done=T.done(st),hrs=hoursOf(st&&st.topics),ex=T.ex(st);
    const pct=C.lessons?Math.round(done/C.lessons*100):0;
    return `<article class="card" style="--c:${T.color}">
      <h2><i></i>${esc(T.name)}</h2>
      <p class="sub">${esc(C.blurb)}</p>
      <ul class="facts"><li><b>${C.weeks}</b>weeks</li><li><b>${C.lessons}</b>lessons</li><li><b>${C.exercises}</b>${esc(C.exLabel)}</li><li><b>${C.questions}</b>interview questions</li></ul>
      <div class="prog"><div class="row"><span>Lessons completed</span><b>${done} / ${C.lessons}</b></div><div class="meter"><i style="width:${pct}%"></i></div>
        <div class="row" style="margin-top:8px"><span>${hrs?hrs.toFixed(1).replace(/\.0$/,''):0} hours logged · ${ex} of ${C.exercises} ${esc(C.exLabel)} done</span></div></div>
      <div class="acts"><button class="btn" type="button" data-cont="${k}">${done||hrs?'Continue learning':'Start learning'}</button><button class="btn alt" type="button" data-go="${k}">Open dashboard</button></div>
    </article>`}).join('');
  $('#progNote').textContent=blocked?'Progress cannot be read in this view. Open the file directly in your browser to see saved progress.':'';
}
