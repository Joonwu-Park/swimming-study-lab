/* Shared document/focus controller. Public URLs and v1 personal records are preserved. */
(() => {
  'use strict';
  const M=window.SWIM,$=id=>document.getElementById(id),base=new URL('../',document.currentScript.src);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const qa=new URLSearchParams(location.search).get('qa'),testMode=typeof qa==='string'&&/^[a-z0-9-]{1,40}$/.test(qa);
  const KEY=testMode?M.key+':qa:'+qa:M.key;
  const url=id=>new URL(id==='home'?'':M.byId[id].path+'/',base).pathname+(testMode?'?qa='+qa:'');
  const fromPath=()=>M.nodes.find(n=>n.path===location.pathname.replace(base.pathname,'').replace(/\/$/,''))?.id||'home';
  let state=M.initial(),startupMessage='',storageProtected=false;
  try{const raw=localStorage.getItem(KEY)||(!testMode&&localStorage.getItem('swim-study-lab-v1'));if(raw)Object.assign(state,M.normalize(JSON.parse(raw)));}catch{storageProtected=true;startupMessage='저장 기록을 읽지 못했습니다. 기존 기록을 보호하기 위해 자동 저장을 멈췄습니다. JSON 백업을 먼저 확인하세요.';}
  let view=fromPath(),query='',incomplete=false,opened=new Set(state.opened),disclosures=new Set(state.disclosures),timer;
  const main=$('main'),workspace=$('workspace'),handle=$('resize-handle');
  function toast(message){clearTimeout(timer);$('toast').textContent=message;$('toast').classList.add('show');timer=setTimeout(()=>$('toast').classList.remove('show'),4200);}
  function save(){state.opened=[...opened];state.disclosures=[...disclosures];if(storageProtected){$('save-status').textContent=startupMessage;return;}try{localStorage.setItem(KEY,JSON.stringify(state));$('save-status').textContent='자동 저장 완료';}catch{$('save-status').textContent='저장 실패 · JSON으로 백업하세요';}}
  const sidebar=window.setupSidebar({state,save,$,workspace,handle});
  function matches(n){const path=[];let p=n;while(p){path.push(p.title);p=M.nodes.find(a=>a.children?.some(c=>c.id===p.id));}return [...path,n.cause,n.goal,n.method,n.feel,n.check,n.verify,...(n.drills||[]).map(id=>M.drills[id].title)].join(' ').toLowerCase().includes(query);}
  function visible(n){if(n.children)return n.children.some(visible)||!query&&!incomplete;if(n.type==='problem')return (!incomplete||!state.done.includes(n.id))&&matches(n);if(n.type==='drill')return !incomplete&&matches(n);return !query&&!incomplete;}
  const isOpen=id=>query?visible(M.byId[id]):opened.has(id);
  const V=window.createSwimView({M,state,url,esc,isOpen,isDisclosureOpen:key=>disclosures.has(key),isActive:id=>view===id,visible,base});
  function updateProgress(){const total=M.problems.length,done=state.done.length,percent=Math.round(done/total*100);$('top-count').textContent=done+' / '+total+' 완료';$('sidebar-count').textContent=done+' / '+total+'개 자세 검증';$('sidebar-percent').textContent=percent+'%';$('progress-fill').style.width=percent+'%';$('progress-track').setAttribute('aria-valuenow',String(percent));}
  function renderSidebar(){ $('tree').innerHTML=`<a class="index-link" href="${url('home')}" data-view="home">⌂ 전체 인덱스</a>${V.tree(M.roots,{compact:true})}`; }
  function renderDocument(){const node=M.byId[view];$('content').innerHTML=(node?V.detail(node):V.home())+'<footer class="main-footer">Swimming Study Lab · 관찰하고, 비교하고, 다시 수영하기</footer>';document.title=(node?node.title+' · ':'')+'Swimming Study Lab';bindForms();updateSearchSummary();}
  function render({scroll=false}={}){renderSidebar();renderDocument();updateProgress();if(scroll)main.scrollTop=0;}
  function updateSearchSummary(){if($('search-summary'))$('search-summary').textContent=query?'“'+query+'” 검색 · 자세 '+M.problems.filter(p=>visible(p)).length+'개 · 드릴 '+Object.values(M.drills).filter(d=>visible(d)).length+'개':incomplete?'미완료 자세 '+M.problems.filter(p=>!state.done.includes(p.id)).length+'개':'';}
  function renderFiltered(){renderSidebar();if($('document-index')){const nodes=view==='home'?M.roots:M.byId[view]?.children||[];$('document-index').innerHTML=V.tree(nodes);bindForms();}updateSearchSummary();}
  function syncStateControls(){
    updateProgress();
    document.querySelectorAll('[data-op="done"]').forEach(b=>{const done=state.done.includes(b.dataset.id);b.setAttribute('aria-pressed',String(done));b.textContent=b.classList.contains('leaf-check')?(done?'✓':'○'):(done?'✓ 교정 완료됨':'○ 교정 완료 체크');});
    document.querySelectorAll('[data-op="track"]').forEach(b=>{const tracking=state.track.includes(b.dataset.id);b.setAttribute('aria-pressed',String(tracking));b.textContent=tracking?'− 교정 목록에서 제외':'+ 현재 교정에 추가';});
    document.querySelectorAll('[data-list]').forEach(e=>e.innerHTML=V.list(state[e.dataset.list].map(id=>M.byId[id])));
    renderSidebar();if(incomplete)renderFiltered();
  }
  function hydrate(details){const body=details.querySelector(':scope > [data-lazy-body]');if(body&&!body.dataset.hydrated){body.innerHTML=V.nodeBody(M.byId[details.dataset.node],details.dataset.context==='side');body.dataset.hydrated='true';bindForms(body);}}
  document.addEventListener('toggle',e=>{
    const d=e.target;if(!(d instanceof HTMLDetailsElement))return;
    if(d.dataset.node){const id=d.dataset.node,open=d.open;d.querySelector(':scope > summary')?.setAttribute('aria-expanded',String(open));if(open)hydrate(d);if(query)return;if(opened.has(id)===open)return;open?opened.add(id):opened.delete(id);if(open&&M.byId[id].type==='problem')state.lastProblem=id;
      document.querySelectorAll('details[data-node]').forEach(other=>{if(other!==d&&other.dataset.node===id&&other.open!==open)other.open=open;});save();
    }else if(d.dataset.disclosure){const key=d.dataset.disclosure;if(d.open)disclosures.add(key);else disclosures.delete(key);save();}
  },true);
  function reveal(id){
    if(!M.byId[id])return;let n=M.byId[id];while(n){opened.add(n.id);n=M.nodes.find(p=>p.children?.some(c=>c.id===n.id));}
    if(M.byId[id].type==='problem')state.lastProblem=id;query='';$('search').value='';setFilter(false,false);
    if(view!=='home'){view='home';history.pushState({view},'',url('home'));}state.view='home';render();save();
    [...$('content').querySelectorAll('details[data-node]')].find(d=>d.dataset.node===id)?.scrollIntoView({block:'start'});if(sidebar.mobile.matches)sidebar.setCollapsed(true);
  }
  function navigate(id){if(id!=='home'&&!M.byId[id])return;view=id;state.view=id;if(M.byId[id]?.type==='problem')state.lastProblem=id;history.pushState({view:id},'',url(id));render({scroll:true});save();if(sidebar.mobile.matches)sidebar.setCollapsed(true);main.focus({preventScroll:true});}
  function setFilter(value,repaint=true){incomplete=value;for(const [id,on]of [['filter-all',!value],['filter-incomplete',value]]){$(id).classList.toggle('active',on);$(id).setAttribute('aria-pressed',String(on));}if(repaint)renderFiltered();}
  function bulk(expand){query='';$('search').value='';opened=expand?new Set(M.nodes.map(n=>n.id)):new Set();if(expand)M.problems.forEach(p=>p.drills.forEach(id=>disclosures.add(p.id+':drill:'+id)));else disclosures.clear();save();render();}
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-view],[data-reveal],[data-op],[data-bulk],[data-diagram-position]');if(!b)return;
    if(b.dataset.view){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();e.stopPropagation();navigate(b.dataset.view);return;}
    e.preventDefault();e.stopPropagation();if(b.dataset.diagramPosition){const viewport=b.closest('.teaching-figure').querySelector('.diagram-viewport');viewport.scrollTo({left:(viewport.scrollWidth-viewport.clientWidth)*Number(b.dataset.diagramPosition),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});return;}if(b.dataset.reveal){reveal(b.dataset.reveal);return;}if(b.dataset.bulk){bulk(b.dataset.bulk==='expand');return;}
    const {op,id}=b.dataset;
    if(op==='done'||op==='track'){if(M.byId[id]?.type!=='problem')return;state[op]=state[op].includes(id)?state[op].filter(x=>x!==id):[...state[op],id];state.lastProblem=id;save();syncStateControls();return;}
    if(op==='editlog'){const entry=state.logs.find(l=>l.id===id),form=$('content').querySelector('[data-log-form]');if(!entry||!form)return;form.dataset.editId=id;for(const key of ['date','obs','hyp','practice','result'])form.elements.namedItem(key).value=entry[key];form.querySelector('[type=submit]').textContent='수정 저장';form.querySelector('[data-cancel-edit]').hidden=false;form.scrollIntoView({block:'start'});}
    if(op==='delete'&&confirm('이 복기를 삭제할까요?')){state.logs=state.logs.filter(l=>l.id!==id);save();refreshJournal();}
  });
  document.addEventListener('input',e=>{const id=e.target.dataset.note;if(!id)return;state.notes[id]=e.target.value;save();document.querySelectorAll('[data-note]').forEach(t=>{if(t!==e.target&&t.dataset.note===id)t.value=e.target.value;});});
  function bindForms(root=$('content')){root.querySelectorAll('[data-log-form]').forEach(form=>{
    form.onsubmit=e=>{e.preventDefault();const entry={id:form.dataset.editId||crypto.randomUUID()};for(const key of ['date','obs','hyp','practice','result'])entry[key]=form.elements.namedItem(key).value;if(form.dataset.editId)state.logs=state.logs.map(l=>l.id===entry.id?entry:l);else state.logs.push(entry);save();refreshJournal();toast('복기를 저장했습니다.');};
    form.querySelector('[data-cancel-edit]').onclick=()=>{form.reset();delete form.dataset.editId;form.querySelector('[type=submit]').textContent='복기 저장';form.querySelector('[data-cancel-edit]').hidden=true;};
  });}
  function refreshJournal(){const host=$('content').querySelector('.journal-content');if(host){host.outerHTML=V.logsBody();bindForms();}}
  window.addEventListener('popstate',()=>{view=fromPath();state.view=view;render({scroll:true});save();});
  window.addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;try{Object.assign(state,M.normalize(JSON.parse(e.newValue)));opened=new Set(state.opened);disclosures=new Set(state.disclosures);if(!document.activeElement?.matches('input,textarea'))render();else syncStateControls();}catch{toast('다른 창의 기록을 불러오지 못했습니다.');}});
  $('search').oninput=e=>{query=e.target.value.trim().toLowerCase();renderFiltered();};$('filter-all').onclick=()=>setFilter(false);$('filter-incomplete').onclick=()=>setFilter(true);$('expand-all').onclick=()=>bulk(true);$('collapse-all').onclick=()=>bulk(false);
  $('resume').onclick=()=>reveal(state.lastProblem||state.track[0]||M.problems.find(p=>!state.done.includes(p.id))?.id||M.problems[0].id);
  $('export').onclick=()=>{save();const data={lab:'swimming-study-lab',version:1,exportedAt:new Date().toISOString(),state};const blob=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=blob;a.download=testMode?'swimming-study-lab-test-backup.json':'swimming-study-lab-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(blob),1000);toast('JSON 백업을 내보냈습니다.');};
  $('import').onclick=()=>$('import-file').click();$('import-file').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;try{if(file.size>10000000)throw Error('10MB 이하 JSON 파일을 선택하세요.');const b=JSON.parse(await file.text());if(b.lab!=='swimming-study-lab'||b.version!==1||!M.validState(b.state))throw Error('올바른 Swimming Study Lab 백업 파일이 아닙니다.');if(storageProtected)throw Error('기존 기록 보호 중입니다. 원본 기록을 복구한 뒤 가져오세요.');Object.assign(state,M.merge(state,b.state));save();render();toast('백업을 병합했습니다. 기존 기록은 유지됩니다.');}catch(err){toast(err.message);}};
  if(testMode){const banner=document.createElement('div');banner.className='qa-banner';banner.textContent='테스트용 개인 기록 · 실제 학습 기록과 분리됨';document.body.append(banner);}
  render();if(startupMessage){$('save-status').textContent=startupMessage;toast(startupMessage);}
})();
