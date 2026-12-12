/* Pure content/state model. No network or personal data is included. */
(() => {
  'use strict';
  const {D,T}=window.SWIM_ORIGINAL;
  const problems=[],drills=Object.fromEntries(Object.entries(D).map(([id,d])=>[id,{id,title:d[0],method:d[1],feel:d[2],type:'drill',path:'drills/'+id} ]));
  const slug=['body-position','kick','stroke','rotation','breathing','coordination'];
  function group(label,arr,prefix,path,number){
    const children=arr.map((n,j)=>{
      const id=prefix.concat(j).join('-');
      if(Array.isArray(n[1]))return group(n[0].replace(/^\d+-\d+\. /,''),n[1],prefix.concat(j),path+'/'+['entry','catch','pull','finish','recovery'][j],number+'.'+(j+1));
      const p={id,title:n[0],cause:n[1],drills:n[2],goal:n[3],type:'problem',number:number+'.'+(j+1),path:path+'/'+id,check:window.SWIM_CHECKS[id][0],verify:window.SWIM_CHECKS[id][1]};
      problems.push(p);return p;
    });
    return {id:'folder:'+path,type:'folder',title:label,path,number,children};
  }
  const freestyle={id:'folder:freestyle',title:'自由型',type:'folder',number:'0',path:'freestyle',children:T.map(([cat,a],i)=>group(cat.replace(/^\d+\. /,''),a,[i],'freestyle/'+slug[i],'0.'+(i+1)))};
  freestyle.title='자유형 자세 교정';
  const roots=[freestyle,{id:'drills',title:'드릴 사전',type:'folder',number:'1',path:'drills',children:Object.values(drills)},{id:'track',title:'현재 교정 중인 자세',type:'page',number:'2',path:'current'},{id:'logs',title:'수영 일지 및 복기',type:'page',number:'3',path:'journal'}];
  const nodes=[];function walk(a){a.forEach(n=>{nodes.push(n);if(n.children)walk(n.children)})}walk(roots);
  const byId=Object.fromEntries(nodes.map(n=>[n.id,n]));
  const initial=()=>({track:[],done:[],logs:[],notes:{},opened:[],disclosures:[],view:'home',lastProblem:null,sidebarWidth:300,collapsed:false,mobileCollapsed:true});
  const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
  function validState(s){
    return object(s)&&['track','done','logs'].every(k=>Array.isArray(s[k]))&&s.track.every(x=>typeof x==='string')&&s.done.every(x=>typeof x==='string')&&s.logs.every(l=>object(l)&&typeof l.id==='string'&&['date','obs','hyp','practice','result'].every(k=>typeof l[k]==='string'))&&(!s.opened||Array.isArray(s.opened)&&s.opened.every(x=>typeof x==='string'))&&(!s.notes||object(s.notes)&&Object.entries(s.notes).every(([k,v])=>byId[k]?.type==='problem'&&typeof v==='string'));
  }
  const isProblem=id=>byId[id]?.type==='problem';
  function normalize(s){
    if(!validState(s))throw Error('이 Study Lab의 올바른 백업이 아닙니다.');
    const migratedView=typeof s.view==='string'&&s.view.startsWith('d:')?s.view.slice(2):s.view;
    const migratedOpened=(s.opened||[]).map(id=>{
      const cat=/^cat-(\d+)$/.exec(id),sub=/^sub-(\d+)-(\d+)$/.exec(id);
      if(cat)return freestyle.children[+cat[1]]?.id;
      if(sub)return freestyle.children[+sub[1]]?.children[+sub[2]]?.id;
      return id;
    }).filter(id=>Object.hasOwn(byId,id));
    // The old renderer had no outer freestyle folder. Open it when any migrated child is open.
    if((s.opened||[]).some(id=>/^(cat-|sub-)/.test(id)))migratedOpened.push(freestyle.id);
    const d=initial();return {...d,track:[...new Set(s.track.filter(isProblem))],done:[...new Set(s.done.filter(isProblem))],logs:s.logs.map(l=>Object.fromEntries(['id','date','obs','hyp','practice','result'].map(k=>[k,l[k]]))),notes:{...(s.notes||{})},opened:[...new Set(migratedOpened)],disclosures:Array.isArray(s.disclosures)?s.disclosures.filter(x=>typeof x==='string'&&x.length<200):[],view:migratedView==='home'||Object.hasOwn(byId,migratedView)?migratedView:'home',lastProblem:isProblem(s.lastProblem)?s.lastProblem:isProblem(migratedView)?migratedView:null,sidebarWidth:Number.isFinite(s.sidebarWidth)?Math.max(200,Math.min(500,s.sidebarWidth)):d.sidebarWidth,collapsed:s.collapsed===true,mobileCollapsed:s.mobileCollapsed!==false};
  }
  function merge(a,b){
    const x=normalize(b),ids=new Set(a.logs.map(l=>l.id));
    const extra=x.logs.filter(l=>!ids.has(l.id));
    return {...a,track:[...new Set([...a.track,...x.track])],done:[...new Set([...a.done,...x.done])],logs:[...a.logs,...extra],notes:{...x.notes,...a.notes}};
  }
  window.SWIM={roots,nodes,byId,problems,drills,initial,normalize,validState,merge,key:'github-pages:swimming-study-lab:freestyle:v1'};
})();
