// export and import progress for all tracks
/* ---------- export / import all ---------- */
function download(name,text){const b=new Blob([text],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
$('#expAll').addEventListener('click',()=>{
  const out={app:'learning-hub',version:2,mf:load(TRACKS.mf.key),sql:load(TRACKS.sql.key),devops:load(TRACKS.devops.key)};
  if(out.mf===undefined&&out.sql===undefined&&out.devops===undefined){toast('Progress cannot be read in this view');return}
  download('learning-hub-progress.json',JSON.stringify(out,null,2));toast('Progress for all tracks exported');
});
$('#impAll').addEventListener('click',()=>$('#impFile').click());
$('#impFile').addEventListener('change',e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{
    try{
      const o=JSON.parse(r.result);if(!o||typeof o!=='object'||Array.isArray(o))throw 0;
      let n=0;
      const put=(k,st)=>{if(st&&typeof st==='object'){localStorage.setItem(TRACKS[k].key,JSON.stringify(st));n++}};
      if(o.app==='learning-hub'){put('mf',o.mf);put('sql',o.sql);put('devops',o.devops)}
      else if(o.track==='devops')put('devops',o);   // a single DevOps hub export
      else if('ex' in o)put('sql',o);            // a single SQL hub export
      else if('practice' in o||'jobs' in o)put('mf',o); // a single mainframe export
      if(!n)throw 0;
      for(const k in frames){loaded[k]=false;frames[k].src=TRACKS[k].url+'?r='+Date.now()}
      renderCards();toast('Progress imported for '+n+' track'+(n>1?'s':''));
    }catch(err){toast('That file is not a valid progress export')}
    e.target.value='';
  };
  r.readAsText(f);
});
