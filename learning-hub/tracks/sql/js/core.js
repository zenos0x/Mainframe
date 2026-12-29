// constants, storage, state helpers
const TABS=[['dashboard','Dashboard'],['phases','Roadmap'],['topics','Learn'],['weekly','Weekly plan'],['practice','Practice'],['interview','Interview prep'],['reference','Reference'],['db','Practice DB']];
const COLORS=['#7C8DB5','#2F9BC8','#12A4A4','#3DAA7D','#D9A92B','#E0803A','#C65A6B'];
const STATUS3=['Not Started','In Progress','Completed'];
const IV_STATUS=['Not Started','Learning','Ready'];
const KEY='sql-hub-v1';
const NW=D.weeks.length;
const $=(s,el=document)=>el.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const label=v=>v.charAt(0)+v.slice(1).toLowerCase();
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));

/* ---------- storage ---------- */
let memStore=null,persistOK=true;
function storeLoad(){try{const r=localStorage.getItem(KEY);return r?JSON.parse(r):null}catch(e){persistOK=false;return memStore}}
function storeSave(){try{localStorage.setItem(KEY,JSON.stringify(S));persistOK=true}catch(e){persistOK=false;memStore=JSON.parse(JSON.stringify(S))}paintFoot()}
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function nextMonday(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+((8-d.getDay())%7));return iso(d)}
const defaults=()=>({name:'',start:nextMonday(),weekly:12,topics:{},weeks:{},ex:{},iv:{}});
let S=Object.assign(defaults(),storeLoad()||{});
let tab='dashboard',heroPlayed=false;
const F={tp:'',ts:'',tq:'',xp:'',xs:'',xd:'',xq:'',iq:'',ic:'',is:'',gq:''};

/* ---------- state helpers ---------- */
const T=id=>S.topics[id]||(S.topics[id]={status:'Not Started',hours:0,notes:''});
const W=n=>S.weeks[n]||(S.weeks[n]={actual:0,status:'Not Started'});
const X=id=>S.ex[id]||(S.ex[id]={status:'Not Started',notes:''});
const Q=id=>S.iv[id]||(S.iv[id]={status:'Not Started',conf:''});
const w3=s=>s==='Completed'?1:s==='In Progress'?.5:0;
const phaseColor=name=>{const i=D.phases.findIndex(p=>p.name===name);return COLORS[i<0?0:i]};
const pctTxt=p=>Math.round(p*100)+'%';
const hrs=n=>(Math.round(n*10)/10).toString();

function phaseStats(ph){
  let n=0,done=0,hp=0,hw=0,hs=0;
  D.topics.forEach(t=>{if(t.phase!==ph.name)return;const st=T(t.id);n++;hp+=t.hours;hw+=t.hours*w3(st.status);hs+=Number(st.hours)||0;if(st.status==='Completed')done++});
  const xs=D.exercises.filter(e=>e.phase===ph.name),xd=xs.filter(e=>X(e.id).status==='Completed').length;
  return {n,done,hp,hs,pct:hp?hw/hp:0,xn:xs.length,xd,status:hp&&hw>=hp?'Completed':hw>0?'In Progress':'Not Started'};
}
function overall(){
  let n=0,done=0,hp=0,hw=0,hs=0;
  D.topics.forEach(t=>{const st=T(t.id);n++;hp+=t.hours;hw+=t.hours*w3(st.status);hs+=Number(st.hours)||0;if(st.status==='Completed')done++});
  return {n,done,hp,hs,pct:hp?hw/hp:0,
    xd:D.exercises.filter(e=>X(e.id).status==='Completed').length,xn:D.exercises.length,
    ir:D.interview.filter(q=>Q(q.id).status==='Ready').length,iq:D.interview.length};
}
function parseDate(s){const [y,m,d]=String(s).split('-').map(Number);return new Date(y||2026,(m||1)-1,d||1)}
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const fmt=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
function weekInfo(){
  const st=parseDate(S.start),t=new Date();t.setHours(0,0,0,0);
  const days=Math.round((t-st)/864e5);
  return {st,days,wk:days<0?0:Math.min(NW,Math.floor(days/7)+1),done:days>=NW*7};
}
const weekRange=n=>{const a=addDays(parseDate(S.start),7*(n-1));return [a,addDays(a,6)]};

function statusSel(scope,id,cur,list){
  const l=list||STATUS3;
  return `<select class="st" data-s="${esc(cur)}" data-f="${scope}|${esc(id)}|status" aria-label="Status">${l.map(v=>`<option value="${v}"${v===cur?' selected':''}>${label(v)}</option>`).join('')}</select>`;
}
const empty=(h,p)=>`<div class="empty"><b>${h}</b>${p}</div>`;
