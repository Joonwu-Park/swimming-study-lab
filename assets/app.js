/* Renderer extends the original Swimming Study Lab; shared sidebar behavior is reused. */
(() => {
  'use strict';
  const M=window.SWIM,$=id=>document.getElementById(id),base=new URL('../',document.currentScript.src);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const url=id=>new URL(id==='home'?'':M.byId[id].path+'/',base).pathname;
  const link=(id,text,cls='')=>`<a class="${cls}" href="${url(id)}" data-view="${esc(id)}">${esc(text)}</a>`;
  const get=id=>M.byId[id];
  let state=M.initial(),startupMessage='';
  try{const raw=localStorage.getItem(M.key)||localStorage.getItem('swim-study-lab-v1');if(raw)state=M.normalize(JSON.parse(raw));}catch{startupMessage='저장 기록을 읽지 못했습니다. 기존 데이터를 덮어쓰지 않도록 먼저 JSON 백업을 확인하세요.';}
  let view=M.nodes.find(n=>n.path===location.pathname.replace(base.pathname,'').replace(/\/$/,''))?.id||'home',query='',incomplete=false,editId=null;
  let opened=new Set(state.opened),timer;
  const main=$('main'),workspace=$('workspace'),handle=$('resize-handle');
  function toast(msg){clearTimeout(timer);$('toast').textContent=msg;$('toast').classList.add('show');timer=setTimeout(()=>$('toast').classList.remove('show'),3500);}
  function save(){state.opened=[...opened];try{localStorage.setItem(M.key,JSON.stringify(state));$('save-status').textContent='자동 저장 완료';}catch{$('save-status').textContent='저장 실패 · JSON 백업을 내보내세요';}}
  const sidebar=window.setupSidebar({state,save,$,workspace,handle});
  const heading=(tag,title)=>`<div class="eyebrow">${esc(tag)}</div><h2 class="page-title">${esc(title)}</h2>`;
  const panel=(title,body)=>`<section class="panel"><h3>${esc(title)}</h3>${body}</section>`;
  const paragraph=t=>`<p>${esc(t)}</p>`;
  const parentOf=n=>M.nodes.find(x=>x.children?.some(c=>c.id===n.id));
  function breadcrumb(n){const a=[];let p=n;while(p){a.unshift(link(p.id,(p.number?p.number+' ':'')+p.title));p=parentOf(p);}return `<div class="crumb">${link('home','전체 개요')} › ${a.join(' › ')}</div>`;}
  function drillList(ids){return ids.map(id=>{const d=M.drills[id];return `<a class="drill" href="${url(id)}" data-view="${id}"><div><strong>${esc(d.title)}</strong><div class="path">${esc(d.feel)}</div></div><span aria-hidden="true">›</span></a>`}).join('');}
  function itemList(xs){return xs.length?xs.map(x=>`<div class="rowitem"><div><div class="path">${esc(parentOf(x)?.title||'')}</div>${link(x.id,x.title)}</div>${state.done.includes(x.id)?'<span class="badge fact">교정 완료</span>':''}</div>`).join(''):'<p class="muted">아직 등록된 문제가 없습니다.</p>';}
  function count(n){return n.type==='problem'?1:(n.children||[]).reduce((s,c)=>s+count(c),0);}
  function matches(n){return [n.title,n.cause,n.goal,n.feel,n.method,n.check,n.verify,...(n.drills||[]).map(k=>M.drills[k].title)].join(' ').toLowerCase().includes(query);}
  function visible(n){if(n.children)return n.children.some(visible)||!query&&!incomplete;if(n.type==='problem')return matches(n)&&(!incomplete||!state.done.includes(n.id));if(n.type==='drill')return !incomplete&&matches(n);return !query&&!incomplete;}
  function treeNode(n){
    if(!visible(n))return '';
    const active=view===n.id?' active':'',kids=n.children?.filter(visible),isOpen=query?!!kids?.length:opened.has(n.id);
    const toggle=kids?.length?`<button class="folder-toggle" data-folder="${esc(n.id)}" aria-label="${esc(n.title)} 하위 폴더" aria-expanded="${isOpen}" aria-controls="children-${esc(n.path.replaceAll('/','-'))}">${isOpen?'▾':'▸'}</button>`:'';
    const done=n.type==='problem'?`<button class="leaf-check" data-op="done" data-id="${n.id}" aria-label="${esc(n.title)} 교정 완료" aria-pressed="${state.done.includes(n.id)}">${state.done.includes(n.id)?'✓':'○'}</button>`:'';
    const label=`${n.number?n.number+' ':''}${n.title}`;
    return `<li><div class="tree-row">${toggle}<a class="tree-title${active}" href="${url(n.id)}" data-view="${esc(n.id)}" ${active?'aria-current="page"':''}>${esc(label)}${n.type==='problem'&&state.track.includes(n.id)?' <span class="badge">교정 중</span>':''}${n.children?` <span class="tree-count">${n.children.length}</span>`:''}</a>${done}</div>${kids?.length?`<ul class="tree-list tree-children" id="children-${esc(n.path.replaceAll('/','-'))}" ${isOpen?'':'hidden'}>${kids.map(treeNode).join('')}</ul>`:''}</li>`;
  }
  function renderTree(){
    const result=M.roots.map(treeNode).join('');
    $('tree').innerHTML=`<div class="tree-row">${link('home','⌂ 전체 개요','tree-title'+(view==='home'?' active':''))}</div><ul class="tree-list">${result}</ul>${result?'':'<p class="muted">검색 결과 없음</p>'}`;
    const done=state.done.length,total=M.problems.length,percent=Math.round(done/total*100);
    $('top-count').textContent=done+' / '+total+' 교정 완료';$('sidebar-count').textContent=done+' / '+total+'개 문제 자세';$('sidebar-percent').textContent=percent+'%';$('progress-fill').style.width=percent+'%';$('progress-track').setAttribute('aria-valuenow',String(percent));
  }
  function tiles(nodes){return `<div class="grid">${nodes.map(n=>`<a class="tile" href="${url(n.id)}" data-view="${esc(n.id)}"><strong>${n.number?n.number+' ':''}${esc(n.title)}</strong><span>${n.children?(count(n)?count(n)+'개 문제 자세':n.children.length+'개 항목'):'문제 자세 · 원인 확인 · 교정 검증'}</span></a>`).join('')}</div>`;}
  function home(){return `<section class="hero"><div class="eyebrow">SWIMMING STUDY LAB</div><h1>문제 자세에서 출발하는<span>자유형 교정 매뉴얼</span></h1><p>증상 발견 → 원인 가설 → 드릴 선택 → 일반 자유형으로 검증</p><div class="hero-tags"><span>${M.problems.length}개 문제 자세</span><span>${Object.keys(M.drills).length}개 드릴</span><span>개인 기록은 브라우저에</span></div></section>${tiles(M.roots)}${panel('현재 교정 중인 자세',itemList(state.track.map(get)))}${panel('시작하는 방법','<p>교정 트리에서 지금 보이는 문제를 고르고, 원인 후보 중 하나를 확인합니다. 추천 드릴 한 가지를 짧게 연습한 뒤 일반 자유형에서 같은 포인트를 비교하세요.</p><p>드릴 사전의 내용은 한 곳에서 관리하며, 문제 자세와 양방향으로 연결됩니다.</p>')}<div class="note">관찰한 사실과 원인 가설을 구분하세요. 개인에게 어떤 원인이 적용되는지는 아직 확인되지 않았습니다.</div>${sources()}`;}
  function sources(){return `<details class="panel"><summary>자료와 관찰의 범위</summary><div class="source-links"><p>기존 Swimming Study Lab의 33개 문제 자세와 26개 드릴 설명을 보존했습니다. 추가된 확인 방법은 원인을 비교하기 위한 관찰 제안입니다.</p><p>일반 원리: 몸의 정렬·회전은 자유형 동작에 영향을 주며, 호흡 중 머리를 드는 동작은 정렬을 흐트러뜨릴 수 있습니다. 이 원리가 특정 개인의 원인을 확정하지는 않습니다.</p><a href="https://www.usms.org/fitness-and-training/guides/freestyle/body-position" target="_blank" rel="noopener">U.S. Masters Swimming · Body Position and Rotation</a><br><a href="https://www.usms.org/fitness-and-training/guides/freestyle/breathing" target="_blank" rel="noopener">U.S. Masters Swimming · Breathing</a></div></details>`;}
  function problem(p){
    const related=M.problems.filter(x=>x.id!==p.id&&x.drills.some(k=>p.drills.includes(k)));
    return `${breadcrumb(p)}${heading('PROBLEM · '+p.number,p.title)}${state.done.includes(p.id)?'<span class="badge fact">교정 완료</span>':''}${panel('문제 자세 및 증상',paragraph(p.title)+'<p class="muted">이 항목은 관찰할 증상의 이름입니다. 실제로 나타났는지는 영상·코치 피드백·아래 개인 메모로 확인하세요.</p>')}${panel('가능한 원인','<span class="badge hypothesis">가설 · 개인 원인 미확인</span>'+paragraph(p.cause)+'<p class="muted">같은 증상에 여러 원인이 있을 수 있습니다. 한 번의 드릴 반응만으로 확정하지 않습니다.</p>')}${panel('원인을 확인하는 방법',paragraph(p.check))}${panel('추천 교정 드릴',drillList(p.drills))}${panel('드릴 수행 방법','<p>추천 드릴을 선택하면 원본 수행 방법을 확인할 수 있습니다. 한 번에 하나만 선택하고, 짧고 편안한 구간에서 연습합니다.</p>')}${panel('집중해야 하는 감각',paragraph(p.goal)+'<p class="muted">각 드릴의 구체적인 감각은 드릴 사전에서 확인하세요.</p>')}${panel('일반 자유형에서 개선 여부를 검증하는 방법',paragraph(p.verify)+'<p>드릴 전후의 거리·강도·호흡 조건을 비슷하게 맞추고 변화와 다음 가설을 일지에 남깁니다.</p>')}<details class="panel"><summary>관련 문제 자세 · ${related.length}개</summary><div class="related-list"><p class="muted">같은 드릴을 공유하는 탐색 링크입니다. 같은 원인이라는 뜻은 아닙니다.</p>${itemList(related)}</div></details>${p.title.includes('삼두')?'<div class="note warn">통증이 있는 상태에서 풀을 반복하지 않습니다. 지속되거나 심해지는 통증은 전문가에게 확인하세요.</div>':''}<section class="panel"><h3>개인 교정 메모</h3><label for="problem-note" class="muted">관찰한 사실 · 원인 가설 · 비교 결과</label><textarea id="problem-note" class="private-note">${esc(state.notes[p.id]||'')}</textarea><p class="status-options">이 메모는 공개되지 않습니다.</p></section><div class="buttons completion-actions"><button class="primary" data-op="track" data-id="${p.id}">${state.track.includes(p.id)?'교정 목록에서 제외':'현재 교정에 추가'}</button><button data-op="done" data-id="${p.id}" aria-pressed="${state.done.includes(p.id)}">${state.done.includes(p.id)?'교정 완료 취소':'교정 완료 체크'}</button>${link('logs','수영 일지에 기록')}</div>`;
  }
  function drill(d){return `${breadcrumb(d)}${heading('DRILL LIBRARY',d.title)}${panel('수행 방법',paragraph(d.method))}${panel('집중해야 하는 감각',paragraph(d.feel)+'<p class="muted">짧고 편안한 구간에서 실시한 뒤 일반 자유형에 적용합니다.</p>')}${panel('일반 자유형으로 검증','<p>연습한 감각 한 가지를 일반 자유형에서도 재현해 보세요. 연결된 문제 자세에서 구체적인 비교 방법을 확인할 수 있습니다.</p>')}${panel('연결된 문제 자세',itemList(M.problems.filter(p=>p.drills.includes(d.id))))}`;}
  const fields=[['obs','관찰한 문제 / 코치 피드백'],['hyp','원인 가설'],['practice','연습할 드릴 / 교정 포인트'],['result','결과 및 다음 계획']];
  function logs(){return `${heading('REFLECTION','수영 일지 및 복기')}<p class="muted">관찰과 가설을 분리하고 드릴 결과를 누적합니다. 이 브라우저에만 저장됩니다.</p><section class="panel"><h3>새 복기</h3><form id="log-form"><label class="field" for="date">날짜</label><input type="date" id="date" required value="${new Date().toLocaleDateString('sv-SE')}">${fields.map(([k,label])=>`<label class="field" for="${k}">${label}</label><textarea id="${k}" ${k==='obs'?'required':''}></textarea>`).join('')}<div class="buttons"><button class="primary" type="submit">복기 저장</button><button type="button" id="cancel-edit" hidden>수정 취소</button></div></form></section>${[...state.logs].reverse().map(l=>`<article class="panel log"><div class="journal-header"><h3>${esc(l.date)}</h3><div class="buttons"><button data-op="editlog" data-id="${esc(l.id)}">수정</button><button data-op="delete" data-id="${esc(l.id)}">삭제</button></div></div>${fields.map(([k,label])=>`<div class="field">${label}</div><div class="logtext">${esc(l[k]||'미작성')}</div>`).join('')}</article>`).join('')}`;}
  function render(scroll=true){
    renderTree();editId=null;const n=get(view);
    $('content').innerHTML=!n?home():n.type==='problem'?problem(n):n.type==='drill'?drill(n):view==='logs'?logs():view==='track'?`${heading('CURRENT FOCUS','현재 교정 중인 자세')}<p class="muted">한 번에 하나씩 실험하고 검증합니다.</p>${panel('현재 교정 중',itemList(state.track.map(get)))}${panel('교정 완료',itemList(state.done.map(get)))}`:view==='drills'?`${breadcrumb(n)}${heading('DRILL LIBRARY','드릴 사전')}<p class="muted">드릴을 선택하면 수행 방법과 연결된 문제 자세를 확인할 수 있습니다.</p>${panel('모든 드릴',drillList(Object.keys(M.drills)))}`:`${breadcrumb(n)}${heading('TECHNIQUE TREE',n.number+' '+n.title)}${tiles(n.children)}`;
    $('content').insertAdjacentHTML('beforeend','<footer class="main-footer">Swimming Study Lab · 관찰 → 가설 → 드릴 → 검증</footer>');
    document.title=(n?n.title+' · ':'')+'Swimming Study Lab';
    if(n?.type==='problem')$('problem-note').oninput=e=>{state.notes[n.id]=e.target.value;save();};
    if(view==='logs'){
      $('log-form').onsubmit=e=>{e.preventDefault();const l={id:editId||crypto.randomUUID(),date:$('date').value};for(const [k]of fields)l[k]=$(k).value;if(editId)state.logs=state.logs.map(x=>x.id===editId?l:x);else state.logs.push(l);save();render(false);toast('복기를 저장했습니다.');};
      $('cancel-edit').onclick=()=>render(false);
    }
    if(scroll)main.scrollTop=0;
  }
  function navigate(id,push=true){
    if(id!=='home'&&!get(id))return;
    view=id;state.view=id;
    let p=parentOf(get(id)||{});while(p){opened.add(p.id);p=parentOf(p);}
    if(push)history.pushState({view:id},'',url(id));
    render();save();if(sidebar.mobile.matches)sidebar.setCollapsed(true);
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-view],[data-op],[data-folder]');if(!b)return;
    if(b.dataset.view){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(b.dataset.view);return;}
    if(b.dataset.folder){const id=b.dataset.folder;if(query){query='';$('search').value='';}opened.has(id)?opened.delete(id):opened.add(id);save();renderTree();return;}
    const {op,id}=b.dataset;
    if(op==='done'||op==='track'){state[op]=state[op].includes(id)?state[op].filter(x=>x!==id):[...state[op],id];save();render(false);return;}
    if(op==='editlog'){
      const l=state.logs.find(x=>x.id===id);if(!l)return;editId=id;for(const k of ['date',...fields.map(x=>x[0])])$(k).value=l[k];$('cancel-edit').hidden=false;$('log-form').querySelector('[type=submit]').textContent='수정 저장';$('log-form').scrollIntoView({block:'start'});return;
    }
    if(op==='delete'&&confirm('이 복기를 삭제할까요?')){state.logs=state.logs.filter(l=>l.id!==id);save();render(false);}
  });
  window.addEventListener('popstate',()=>{const path=location.pathname.replace(base.pathname,'').replace(/\/$/,'');view=M.nodes.find(n=>n.path===path)?.id||'home';state.view=view;render();save();});
  $('search').oninput=e=>{query=e.target.value.trim().toLowerCase();renderTree();};
  function filter(value){incomplete=value;for(const [id,v]of [['filter-all',!value],['filter-incomplete',value]]){$(id).classList.toggle('active',v);$(id).setAttribute('aria-pressed',v);}renderTree();}
  $('filter-all').onclick=()=>filter(false);$('filter-incomplete').onclick=()=>filter(true);
  $('expand-all').onclick=()=>{query='';$('search').value='';opened=new Set(M.nodes.filter(n=>n.children).map(n=>n.id));save();renderTree();};
  $('collapse-all').onclick=()=>{query='';$('search').value='';opened.clear();save();renderTree();};
  $('resume').onclick=()=>navigate(state.view!=='home'&&get(state.view)?state.view:state.track[0]||M.problems.find(p=>!state.done.includes(p.id))?.id||'home');
  $('export').onclick=()=>{save();const data={lab:'swimming-study-lab',version:1,exportedAt:new Date().toISOString(),state};const href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=href;a.download='swimming-study-lab-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(href),1000);toast('개인 기록 백업을 내보냈습니다.');};
  $('import').onclick=()=>$('import-file').click();
  $('import-file').onchange=async e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    try{if(f.size>10000000)throw Error('10MB 이하 JSON 파일을 선택하세요.');const b=JSON.parse(await f.text());if(b.lab!=='swimming-study-lab'||b.version!==1||!M.validState(b.state))throw Error('올바른 Swimming Study Lab 백업 파일이 아닙니다.');
      const next=M.merge(state,b.state);Object.assign(state,next);save();render(false);toast('백업을 병합했습니다. 기존 기록은 유지됩니다.');
    }catch(err){toast(err.message);}
  };
  render();if(startupMessage){$('save-status').textContent=startupMessage;toast(startupMessage);}
})();
