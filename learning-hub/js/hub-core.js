// track settings and shared helpers
const TRACKS = {
  mf:  {name:'Mainframe career', color:'#12A4A4', key:'mf-roadmap-v1', url:'tracks/mf/index.html',  done:s=>count(s&&s.topics),  ex:s=>count(s&&s.practice), exTotal:34},
  sql: {name:'SQL mastery',      color:'#2F6FDE', key:'sql-hub-v1', url:'tracks/sql/index.html',     done:s=>count(s&&s.topics),  ex:s=>count(s&&s.ex),       exTotal:45},
  devops: {name:'DevOps engineering', color:'#E0803A', key:'devops-hub-v1', url:'tracks/devops/index.html', done:s=>count(s&&s.topics), ex:s=>count(s&&s.practice), exTotal:57}
};

const $=(s,el=document)=>el.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function count(o){let n=0;if(o)for(const k in o)if(o[k]&&o[k].status==='Completed')n++;return n}
function hoursOf(o){let h=0;if(o)for(const k in o)h+=Number(o[k]&&o[k].hours)||0;return h}
function load(key){try{const r=localStorage.getItem(key);return r?JSON.parse(r):null}catch(e){return undefined}}

let toastT;
function toast(m){const el=$('#toast');el.textContent=m;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2800)}
