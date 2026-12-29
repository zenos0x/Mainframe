// constants, storage, state helpers
const TABS=[['dashboard','Dashboard'],['phases','Phases'],['topics','Learn'],['weekly','Weekly plan'],['practice','Practice'],['interview','Interview prep'],['reference','Reference'],['jobs','Job tracker'],['resources','Resources']];
const COLORS=CFG.colors;
const STEPS=CFG.steps;
const STATUS3=['Not Started','In Progress','Completed'];
const KEY=CFG.key;
const $=(s,el=document)=>el.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const label=v=>v.charAt(0)+v.slice(1).toLowerCase();
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));

/* ---------- storage ---------- */
let memStore=null,persistOK=true;
function storeLoad(){try{const r=localStorage.getItem(KEY);return r?JSON.parse(r):null}catch(e){persistOK=false;return memStore}}
function storeSave(){try{localStorage.setItem(KEY,JSON.stringify(S));persistOK=true}catch(e){persistOK=false;memStore=JSON.parse(JSON.stringify(S))}paintFoot()}
function nextMonday(){const d=new Date();d.setHours(0,0,0,0);const add=(8-d.getDay())%7;d.setDate(d.getDate()+add);return iso(d)}
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const defaults=()=>({track:CFG.track,name:'',start:nextMonday(),weekly:CFG.weekly,topics:{},weeks:{},practice:{},interview:{},resources:{},jobs:[]});
let S=Object.assign(defaults(),storeLoad()||{});
let tab='dashboard';
const F={tp:'',ts:'',tq:'',pp:'',ps:'',iq:'',ic:'',is:'',gq:''};

/* ---------- state helpers ---------- */
const T=id=>S.topics[id]||(S.topics[id]={status:'Not Started',hours:0,notes:''});
const W=n=>S.weeks[n]||(S.weeks[n]={actual:0,status:'Not Started'});
const P=id=>S.practice[id]||(S.practice[id]={status:'Not Started',date:'',notes:''});
const Q=id=>S.interview[id]||(S.interview[id]={status:'Not Started',conf:''});
const R=id=>S.resources[id]||(S.resources[id]={status:'Not Started'});
const w3=s=>s==='Completed'?1:s==='In Progress'?.5:0;
const phaseColor=name=>{const i=D.phases.findIndex(p=>p.name===name);return COLORS[i<0?0:i]};

function phaseStats(ph){
  let n=0,done=0,hp=0,hw=0,hs=0;
  D.topics.forEach(t=>{if(t.phase!==ph.name)return;const st=T(t.id);n++;hp+=t.hours;hw+=t.hours*w3(st.status);hs+=Number(st.hours)||0;if(st.status==='Completed')done++});
  return {n,done,hp,hs,pct:hp?hw/hp:0,status:hp&&hw>=hp?'Completed':hw>0?'In Progress':'Not Started'};
}
function overall(){
  let n=0,done=0,hp=0,hw=0,hs=0;
  D.topics.forEach(t=>{const st=T(t.id);n++;hp+=t.hours;hw+=t.hours*w3(st.status);hs+=Number(st.hours)||0;if(st.status==='Completed')done++});
  const pd=D.exercises.filter(e=>P(e.id).status==='Completed').length;
  const ir=D.interview.filter(q=>Q(q.id).status==='Ready').length;
  return {n,done,hp,hs,pct:hp?hw/hp:0,pd,pn:D.exercises.length,ir,iq:D.interview.length};
}
function parseDate(s){const [y,m,d]=String(s).split('-').map(Number);return new Date(y||2026,(m||1)-1,d||1)}
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const fmt=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
function weekInfo(){
  const st=parseDate(S.start);const t=new Date();t.setHours(0,0,0,0);
  const days=Math.round((t-st)/864e5);
  return {st,days,wk:days<0?0:Math.min(24,Math.floor(days/7)+1),done:days>=168};
}
const weekRange=n=>{const a=addDays(parseDate(S.start),7*(n-1));return [a,addDays(a,6)]};
const pctTxt=p=>Math.round(p*100)+'%';
const hrs=n=>(Math.round(n*10)/10).toString();

/* ---------- small builders ---------- */
function statusSel(scope,id,cur,list){
  const l=list||STATUS3;
  return `<select class="st" data-s="${esc(cur)}" data-f="${scope}|${esc(id)}|status" aria-label="Status">${l.map(v=>`<option value="${v}"${v===cur?' selected':''}>${label(v)}</option>`).join('')}</select>`;
}
const empty=(h,p)=>`<div class="empty"><b>${h}</b>${p}</div>`;

/* ---------- views ---------- */
