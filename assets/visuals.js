/* Original SVG diagrams and a locally hosted, attributed real swimming reference photograph. */
(() => {
  const meta={
    'entry-extension':['엔트리와 수중 신전','공중에서 먼저 길게 뻗는 모습과 입수 후 수중 신전의 경로를 같은 시점에서 비교합니다.'],
    'body-rotation':['몸통 롤링 비교','어깨와 골반의 회전은 연결되지만 같은 각도로 고정되지 않습니다. 도식의 기울기는 목표 각도가 아닙니다.'],
    'catch-forearm':['팔꿈치와 전완 방향','팔꿈치가 먼저 떨어지는 모습과 전완을 뒤로 향하게 준비하는 모습을 비교합니다. 화살표는 물에 가하는 압력의 방향입니다.'],
    'breathing-goggles':['측면 호흡 · 입과 실제 수면','수영장 옆에서 본 몸통·목·머리의 연결과 같은 시점의 얼굴 확대입니다. 점선은 멀리 떨어진 수면, 실선은 얼굴 옆 실제 수면입니다. 입은 공기에 닿아야 합니다. 이동하며 생기는 수면의 골은 개인과 속도에 따라 달라집니다. 한쪽 고글은 참고 감각이며, 고개 각도만으로 몸통 과회전을 판단하지 않습니다.'],
    'kick-pattern':['킥의 시작과 무릎 움직임','무릎 중심으로 크게 접는 모습과 허벅지에서 시작하는 작은 교대 킥입니다. 무릎은 유연하게 움직입니다.'],
    'kick-width':['킥 폭 비교','발이 크게 벌어지는 순간과 작은 교대 킥을 비교합니다. 특히 호흡 전후의 폭을 관찰하세요.'],
    'body-line':['몸의 정렬과 하체 높이','머리·골반·발목의 높이를 비교하세요. 하체가 가라앉는 원인을 한 가지로 확정하는 그림은 아닙니다.'],
    'finish-release':['피니시와 회수 연결','길게 밀기를 강요하기보다 편안한 범위에서 팔을 놓고 회수하는 흐름을 비교합니다.'],
    'recovery-relax':['리커버리의 긴장과 이완','어깨를 억지로 올리지 않고 자신의 가동범위에서 편안하게 회수합니다.'],
    'coordination-rhythm':['킥 · 회전 · 팔의 리듬','어느 순간 연결이 끊기는지 표시하는 시간순서 개념도입니다. 특정 리듬을 강제하지 않습니다.'],
    'drill-single':['한 팔 자유형','고정 팔과 움직이는 팔을 구분하고 좌우를 바꾸어 비교합니다.'],
    'drill-side':['사이드 킥','한 팔은 앞, 반대팔은 허벅지 옆. 기울어진 상태에서 작은 킥으로 균형을 찾습니다.'],
    'drill-six':['6-1-6','사이드 킥 6회 → 스트로크 1회 → 반대쪽 사이드 킥 6회.'],
    'drill-six3':['6-3-6','사이드 킥 6회 → 스트로크 3회 → 반대쪽 사이드 킥 6회.'],
    'drill-scull':['프런트 스컬링','손과 전완의 각도를 작게 바꾸며 압력이 느껴지는 방향을 비교합니다.'],
    'drill-fist':['주먹 자유형','주먹을 가볍게 쥔 구간과 손을 편 구간에서 전완 압력을 비교합니다.'],
    'drill-dog':['도기 패들','물속에서 캐치와 풀을 짧게 반복하고 팔도 물속으로 회수합니다.'],
    'drill-finger':['핑거팁 드래그','회수 중 손가락이 수면을 가볍게 스칩니다. 어깨가 불편하면 생략합니다.'],
    'drill-vertical':['버티컬 킥','감독하에 몸을 세우고 짧게 교대 킥합니다. 깊은 수역에서 힘들면 바로 벽으로 이동합니다.'],
    'drill-goggle':['원 고글 호흡','목을 편하게 유지하고 옆으로 돌아 입이 공기에 닿을 때 들이쉽니다. 아래쪽 고글은 물속이나 수면 가까이에 있을 수 있습니다. 고글 위치를 억지로 고정하지 말고 충분히 호흡하세요.']
  };
  const specific={single:'drill-single',side:'drill-side',six:'drill-six',six3:'drill-six3',scull:'drill-scull',fist:'drill-fist',dog:'drill-dog',finger:'drill-finger',vertical:'drill-vertical',goggle:'drill-goggle'};
  function problemKey(id){if(id.startsWith('0-'))return 'body-line';if(id==='1-2')return 'kick-width';if(id==='1-3')return 'breathing-goggles';if(id.startsWith('1-'))return 'kick-pattern';if(id.startsWith('2-0'))return 'entry-extension';if(id.startsWith('2-1')||id.startsWith('2-2'))return 'catch-forearm';if(id.startsWith('2-3'))return 'finish-release';if(id.startsWith('2-4'))return 'recovery-relax';if(id.startsWith('3-'))return 'body-rotation';if(id.startsWith('4-'))return 'breathing-goggles';return 'coordination-rhythm';}
  function photo({base,esc},compact=false){return `<figure class="swim-photo ${compact?'photo-compact':''}"><img src="${new URL('assets/images/freestyle-photo.jpg',base)}" alt="자유형 중 옆으로 호흡하는 수영자. 회수 팔, 고개 높이와 수면을 함께 관찰할 수 있습니다." width="1100" height="732" ${compact?'':'loading="lazy"'} decoding="async"><figcaption>${compact?'회수 팔 · 고개 높이 · 수면을 함께 보기':'실제 동작 관찰: 수면을 기준으로 고개 높이와 회수 팔의 위치를 살펴보세요. 사진 속 자세를 그대로 따라 할 필요는 없습니다.'}<small>Michael R. Holzworth / U.S. Navy · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a> · <a href="https://commons.wikimedia.org/wiki/Special:Redirect/page/22657929" target="_blank" rel="noopener">출처</a></small></figcaption></figure>`;}
  function jumps(key){
    const three=key==='body-rotation';
    const labels=key==='breathing-goggles'?['몸의 연결','입과 실제 수면']:three?['첫 비교','가운데 비교','마지막 비교']:['← 관찰할 자세','교정 방향 →'];
    if(key.startsWith('drill-')||key==='coordination-rhythm')return '';
    return '<div class="diagram-jumps">'+labels.map((label,i)=>'<button type="button" data-diagram-position="'+(i/(labels.length-1))+'">'+label+'</button>').join('')+'</div>';
  }
  function render(kind,id,opts){const key=kind==='problem'?problemKey(id):(specific[id]||problemKey(window.SWIM.problems.find(p=>p.drills.includes(id))?.id||'0-0'));const [title,caption]=meta[key],src=new URL('assets/images/'+key+'.svg?v='+((key==='breathing-goggles'||key==='drill-goggle')?'20261214-breathing':'20261212b'),opts.base);return `<figure class="teaching-figure" data-visual="${key}"><div class="figure-heading"><span><b>${opts.esc(title)}</b><small>${kind==='drill'&&!specific[id]?'관련 동작 개념도':'동작 비교 · 교육용 개념도'}</small></span><a href="${src}" target="_blank" rel="noopener" aria-label="${opts.esc(title)} 그림 크게 보기">확대 ↗</a></div><div class="diagram-viewport" tabindex="0" aria-label="${opts.esc(title)} 비교 그림, 좁은 화면에서는 가로로 스크롤"><img src="${src}" alt="${opts.esc(title+'. '+caption)}" width="780" height="${key==='breathing-goggles'?595:key==='drill-goggle'?625:350}" loading="lazy" decoding="async"></div>${jumps(key)}<figcaption>${opts.esc(caption)}<span class="mobile-figure-hint">그림은 옆으로 스크롤하거나 확대해서 볼 수 있습니다.</span></figcaption></figure>${kind==='problem'&&(id.startsWith('4-')||id==='2-4-0')?photo(opts):''}`;}
  window.SWIM_VISUALS={meta,specific,problemKey,render,intro:opts=>photo(opts,true)};
})();

