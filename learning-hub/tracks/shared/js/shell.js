// tab bar, header, footer, render and routing
const VIEWS={dashboard:viewDashboard,phases:viewPhases,topics:viewTopics,weekly:viewWeekly,practice:viewPractice,interview:viewInterview,reference:viewReference,jobs:viewJobs,resources:viewResources};
let heroPlayed=false;

/* ---------- shell ---------- */
function paintTabs(){
  $('#tablist').innerHTML=TABS.map(([k,l])=>`<button class="tab" type="button" data-click="go" data-id="${k}"${k===tab?' aria-current="page"':''}>${l}</button>`).join('');
}
function paintHeader(){
  const o=overall();$('#hpct').textContent=pctTxt(o.pct);$('#hfill').style.width=o.pct*100+'%';
}
function paintFoot(){
  $('#foot').textContent=persistOK?'Progress is saved automatically in this browser. Use Export progress to keep a backup file or move to another device. Lessons explain standard concepts and typical syntax; '+CFG.footNote+'':'This view cannot save progress. Open the file directly in your browser, or use Export progress to keep a backup.';
}
function render(){
  paintTabs();
  $('#view').innerHTML=VIEWS[tab]();
  if(tab==='dashboard')heroPlayed=true;
  paintHeader();
}
function go(t,scroll){
  tab=VIEWS[t]?t:'dashboard';
  try{history.replaceState(null,'','#'+tab)}catch(e){}
  render();
  if(scroll!==false)window.scrollTo(0,0);
}
let toastT;
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2600)}
