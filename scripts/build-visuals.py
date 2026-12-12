"""Original SVG teaching diagrams. Schematic comparisons, not prescribed joint angles."""
from pathlib import Path
from html import escape
import math

OUT=Path(__file__).resolve().parents[1]/'assets'/'images'
OUT.mkdir(parents=True,exist_ok=True)
INK='#163d52';BLUE='#087ea4';AQUA='#0ca9a4';SKIN='#f4b99e';BAD='#bf6b36'

def text(x,y,s,size=18,color=INK,weight=500):
    return f'<text x="{x}" y="{y}" fill="{color}" font-size="{size}" font-weight="{weight}">{escape(s)}</text>'
def line(points,color=BLUE,width=13,dash=''):
    return f'<polyline points="{points}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>'
def joint(x,y):return f'<circle cx="{x}" cy="{y}" r="5" fill="white" stroke="{BLUE}" stroke-width="2"/>'
def arrow(x1,y1,x2,y2,color=AQUA,dash=False):
    return f'<path d="M{x1} {y1} L{x2} {y2}" stroke="{color}" stroke-width="3.5" fill="none" marker-end="url(#{"bad" if color==BAD else "go"})"'+(' stroke-dasharray="6 6"' if dash else '')+'/>'
def water(w=380,y=122,h=230):
    return f'<path d="M0 {y}H{w}V{h}H0Z" fill="#e3f7fc"/><path d="M0 {y}H{w}" stroke="#6ec9df" stroke-width="2"/>'
def swimmer(arms='forward',legs='small',lift=False):
    # Side view; travel toward the right. Head, shoulder, hip, knee and ankle are explicit.
    s='<path d="M135 147 Q180 130 225 143 L240 159 Q184 179 132 163Z" fill="#087ea4"/>'
    s+='<path d="M130 146 L154 145 L155 167 L128 168Z" fill="#153e58"/>'
    hy=107 if lift else 138
    s+=line(f'232,151 247,{hy+6}',SKIN,13)+f'<ellipse cx="262" cy="{hy}" rx="23" ry="17" fill="{SKIN}"/>'
    s+=f'<path d="M242 {hy-4}Q258 {hy-28} 282 {hy-9}L283 {hy-1}Z" fill="#0aa7a6"/><path d="M267 {hy-3}h15" stroke="#214e62" stroke-width="4"/>'
    lp={'small':['133,154 87,163 39,155','133,162 86,178 39,181'],'wide':['133,154 88,109 32,93','133,162 91,213 33,221'],'bicycle':['133,154 94,186 122,218','133,162 85,148 49,186']}[legs]
    for p in lp:s+=line(p,SKIN,13)
    if arms=='forward':s+=line('223,150 280,159 344,166',SKIN,11)
    elif arms=='recovery':s+=line('223,150 242,66 305,107',SKIN,11)
    elif arms=='catch':s+=line('223,150 292,156 302,218',SKIN,11)
    elif arms=='dropped':s+=line('223,150 275,211 335,192',SKIN,11)
    for x,y in [(133,158),(223,150),(87,168)]:s+=joint(x,y)
    return s
def panel(x,y,title,body,w=380,h=260,bad=False):
    return f'<g transform="translate({x} {y})"><rect width="{w}" height="{h}" rx="15" fill="white" stroke="#cee7ed"/>{text(18,31,title,19,BAD if bad else BLUE,750)}<g transform="translate(0 8)">{body}</g></g>'
def save(name,title,desc,body,w=780,h=330):
    defs=f'<defs><marker id="go" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="{AQUA}" stroke-width="1.5"/></marker><marker id="bad" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="{BAD}" stroke-width="1.5"/></marker></defs>'
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(desc)}</desc>{defs}<style>text{{font-family:system-ui,"Noto Sans KR",sans-serif}}</style><rect width="{w}" height="{h}" fill="#f0fbfd"/>{body}</svg>'
    (OUT/(name+'.svg')).write_text(s)
def pair(name,title,left,right,desc):
    save(name,title,desc,panel(8,8,'관찰할 자세',left,bad=True)+panel(400,8,'교정 방향',right)+text(18,303,'개념도 · 이동 방향 → · 각도와 크기는 개인에 따라 달라집니다.',16,'#506e7f'),h=324)

# Entry: identical viewpoint and swimmer scale. Orange entry is beyond the hand shown in air.
left=water()+swimmer(arms='none')+line('223,150 280,93 353,98',SKIN,11)+arrow(352,104,352,142,BAD)+text(189,70,'공중에서 먼저 길게 뻗음',16)+text(249,225,'먼 입수 지점',17,BAD)+arrow(320,212,352,150,BAD)
right=water()+swimmer(arms='none')+line('223,150 258,99 292,130',SKIN,11)+arrow(292,136,350,160)+line('292,132 326,146 355,157',AQUA,8,'5 7')+f'<circle cx="292" cy="123" r="6" fill="{AQUA}"/>'+text(186,71,'입수 → 수중에서 신전',17)+text(227,225,'입수 후 앞으로',17,AQUA)
pair('entry-extension','엔트리와 수중 신전',left,right,'같은 측면에서 공중 신전 후 먼 입수와, 편안한 입수 뒤 수중 신전의 경로를 비교합니다.')
pair('catch-forearm','드롭 엘보와 전완 캐치',water()+swimmer('dropped')+arrow(301,204,301,246,BAD)+text(217,76,'팔꿈치가 먼저 깊어짐',16)+text(176,252,'아래 방향 압력에 주의',16,BAD),water()+swimmer('catch')+joint(292,156)+arrow(295,199,241,199)+text(211,76,'전완을 뒤로 향하게',16)+text(187,252,'팔꿈치는 억지로 고정하지 않기',15),'측면에서 팔꿈치와 손의 상대 위치를 비교합니다. 초록 화살표는 물에 가하는 뒤쪽 압력의 개념적 방향입니다.')
pair('kick-pattern','무릎 중심 킥과 작은 플러터 킥',water()+swimmer('forward','bicycle')+arrow(94,187,125,220,BAD)+text(20,80,'무릎을 크게 접는 모습',16)+text(30,252,'자전거처럼 뒤로 접히는지 관찰',15,BAD),water()+swimmer('forward','small')+arrow(75,151,75,186)+text(25,80,'허벅지에서 시작 · 무릎은 유연하게',15)+text(50,252,'발목을 풀고 작은 범위로 교대',15),'무릎 중심 자전거 킥과 유연한 무릎의 작은 플러터 킥을 비교합니다. 무릎을 잠그라는 의미가 아닙니다.')
pair('kick-width','킥 폭의 비교',water()+swimmer('forward','wide')+arrow(24,114,24,209,BAD)+text(15,78,'넓게 벌어진 발',16)+text(46,252,'균형을 보상하며 벌어지는지 보기',15),water()+swimmer('forward','small')+arrow(24,153,24,188)+text(15,78,'작고 연속적인 킥',16)+text(55,252,'호흡할 때도 리듬을 유지',15),'동일한 측면에서 넓은 킥과 작은 킥 범위를 비교합니다.')
pair('body-line','하체 높이와 몸의 정렬',water()+f'<g transform="rotate(-13 250 140)">{swimmer("forward")}</g>'+line('20,195 278,140',BAD,2,'6 6')+text(25,80,'머리·골반·발목 높이를 비교',16)+text(36,252,'하체가 아래로 기울어진 모습',15,BAD),water()+swimmer('forward')+line('28,151 286,151',AQUA,2,'6 6')+text(25,80,'머리를 편하게 두고 정렬',16)+text(40,252,'허리를 더 젖히거나 머리를 누르지 않기',14),'하체가 기울어진 모습과 수평에 가까운 정렬을 비교합니다. 원인에 대한 확정 진단이 아닙니다.')

def rotation(x,title,angle,hip,bad=False):
    b=water(246,134,264)
    b+=f'<ellipse cx="123" cy="153" rx="49" ry="20" fill="#b6dce9" transform="rotate({angle} 123 153)"/>'
    b+=f'<g transform="rotate({angle} 123 153)">{line("68,153 178,153",BLUE,9)}{joint(68,153)}{joint(178,153)}</g>'
    b+=f'<g transform="rotate({hip} 123 216)">{line("88,216 158,216",AQUA,8)}</g>'
    b+=line('123,169 123,201','#97bbca',2,'4 4')+text(21,99,'어깨 선',16)+text(18,250,'골반 선',16)
    b+=arrow(190,198,218,157,BAD if bad else AQUA)
    return panel(x,8,title,b,w=246,h=288,bad=bad)
save('body-rotation','롤링 부족·자연스러운 회전·과도한 회전','몸의 길이축을 바라보는 개념도입니다. 어깨 선과 골반 선은 설명을 위해 위아래로 분리했습니다. 두 부위가 같은 각도로 움직여야 한다는 뜻이 아닙니다.',rotation(8,'롤링 부족',3,2,True)+rotation(267,'자연스러운 회전',32,22)+rotation(526,'과도한 회전',75,60,True)+text(18,326,'어깨·골반 선은 분리 표시 · 각도는 목표 수치가 아닙니다.',16),h=346)

def face(x,label,headY,angle,torso,bad=False):
    b=water(246,143,270)+f'<ellipse cx="124" cy="213" rx="53" ry="25" fill="#148cae" transform="rotate({torso} 124 213)"/>'
    b+=f'<g transform="rotate({angle} 124 {headY})"><ellipse cx="124" cy="{headY}" rx="33" ry="38" fill="{SKIN}"/><path d="M92 {headY-12}Q124 {headY-55}156 {headY-12}" fill="#0ba6a5"/><circle cx="110" cy="{headY-2}" r="8" fill="#244d62"/><circle cx="138" cy="{headY-2}" r="8" fill="#244d62"/><path d="M118 {headY-2}h12" stroke="white" stroke-width="2"/></g>'
    b+=f'<path d="M0 143H246" stroke="#5cbcd7" stroke-width="2" opacity=".8"/>'
    return panel(x,8,label,b,w=246,h=292,bad=bad)
save('breathing-goggles','호흡 높이와 회전 비교','정면 개념도입니다. 측면 호흡에서 한쪽 고글이 수면 아래 남는 느낌을 비교합니다. 목과 몸통의 과회전을 강요하지 않습니다.',face(8,'머리를 들어 올림',92,0,5,True)+face(267,'측면 · 원 고글 감각',143,-42,27)+face(526,'몸통이 너무 돌아감',135,-82,78,True)+text(18,329,'수면 높이 — · 고글 하나를 억지로 잠그지 말고 편안하게 호흡',16),h=350)
pair('recovery-relax','긴장된 회수와 편안한 회수',water()+swimmer('recovery')+text(170,58,'어깨를 으쓱하는지 관찰',16)+arrow(235,141,235,94,BAD),water()+swimmer('recovery')+text(178,57,'손과 팔의 긴장 풀기',16)+arrow(273,76,319,117)+text(130,251,'회전과 함께 자연스럽게 앞으로 회수',15),'리커버리는 개인의 어깨 가동범위 안에서 편안하게 회수합니다. 높은 팔꿈치 각도를 강제하지 않습니다.')
pair('finish-release','피니시와 자연스러운 회수',water()+swimmer('none')+line('223,150 175,178 116,177',SKIN,12)+arrow(157,190,87,190,BAD)+text(28,80,'끝까지 강하게 밀려고 버팀',16),water()+swimmer('none')+line('223,150 183,169 143,156',SKIN,12)+arrow(144,153,167,108)+text(30,80,'편안한 범위에서 놓고 회수',16)+text(54,250,'팔꿈치를 잠그지 않고 이어가기',15),'피니시 길이를 강제하지 않고 팔과 어깨가 편안하게 회수되는지 비교합니다.')

# Drill diagrams: original methods are retained in content.js; diagrams show the focus only.
def drill(name,title,body,caption,h=320):save(name,title,caption,panel(8,8,title,body,w=764,h=h-57)+text(20,h-16,caption,16),h=h)
def lane_swimmer(arms='forward',legs='small'):return '<g transform="translate(170 0)">'+water()+swimmer(arms,legs)+'</g>'
drill('drill-single','한 팔 자유형',lane_swimmer('catch')+line('394,145 474,132 524,133','#83b6c7',8,'5 6')+arrow(470,203,421,203)+text(31,85,'한 팔은 앞에 유지',19)+text(490,86,'반대팔만 한 사이클',19),'좌우를 바꾸어 연습 · 고정 팔을 아래로 눌러 호흡하지 않기')
drill('drill-side','사이드 킥',lane_swimmer()+f'<ellipse cx="350" cy="154" rx="45" ry="12" fill="{AQUA}" opacity=".65"/>'+text(30,80,'아래 팔은 앞으로',19)+text(450,80,'위 팔은 허벅지 옆',19)+line('393,150 359,161 310,164',SKIN,9)+arrow(240,154,240,183),'기울어진 상태에서 균형 · 고개를 들어 올리지 않기')

def cycle(name,strokes):
    b=''
    labels=['사이드 킥 6회',f'스트로크 {strokes}회','반대쪽 킥 6회']
    for i,t in enumerate(labels):
        x=20+i*253;b+=f'<rect x="{x}" y="52" width="232" height="160" rx="14" fill="#e0f6fa"/>'+text(x+17,86,t,20,BLUE,700)
        b+=f'<g transform="translate({x+10} 50) scale(.55)">{swimmer("catch" if i==1 else "forward")}</g>'
        if i<2:b+=arrow(x+217,230,x+247,230)
    drill(name,'6-'+str(strokes)+'-6 · 킥과 전환',b,'숫자는 킥과 스트로크의 횟수 · 전환 후 반대쪽 균형 확인',h=325)
cycle('drill-six',1);cycle('drill-six3',3)
drill('drill-scull','프런트 스컬링',lane_swimmer('none')+line('392,152 439,174 481,177',SKIN,11)+line('394,142 443,126 483,135',SKIN,9)+arrow(482,178,523,178)+arrow(523,142,482,142)+text(38,82,'팔꿈치는 편안하게',18)+text(453,77,'손·전완의 각도를 작게 변화',18),'큰 스트로크가 아니라 작은 왕복 · 손과 전완의 압력 비교')
drill('drill-fist','주먹 자유형',lane_swimmer('catch')+f'<circle cx="472" cy="217" r="13" fill="{SKIN}" stroke="{BLUE}" stroke-width="2"/>'+arrow(466,195,413,195)+text(30,81,'주먹을 가볍게 쥐기',19)+text(466,80,'전완의 압력에 집중',19),'주먹 → 펴진 손으로 바꾸어 같은 압력 감각을 비교')
drill('drill-dog','도기 패들',lane_swimmer('catch')+arrow(463,211,414,211)+arrow(422,239,509,161,dash=True)+text(22,79,'수중에서 짧은 캐치·풀',19)+text(447,79,'팔을 물 밖으로 꺼내지 않기',18),'캐치·풀 → 수중 회수 → 반복 · 머리는 편안한 정렬')
drill('drill-finger','핑거팁 드래그',lane_swimmer('recovery')+arrow(464,120,506,120)+text(28,78,'손가락만 수면에 가볍게',18)+text(442,70,'어깨가 편안한 범위',19)+f'<circle cx="475" cy="120" r="7" fill="{AQUA}"/>','어깨를 억지로 높이거나 손을 수면에 누르지 않기')
drill('drill-vertical','버티컬 킥','<rect x="10" y="110" width="744" height="150" fill="#e3f7fc"/><path d="M10 110H754" stroke="#6ec9df" stroke-width="2"/><circle cx="380" cy="85" r="24" fill="'+SKIN+'"/>'+line('380,117 380,178',BLUE,40)+line('373,183 350,216 344,250',SKIN,13)+line('389,183 410,216 416,250',SKIN,13)+arrow(329,210,329,245)+arrow(432,245,432,210)+text(31,65,'몸을 세우고 짧게 교대 킥',20)+text(460,177,'가까운 벽·감독자 확보',18),'깊은 수역에서 감독하에 짧게 · 힘들면 즉시 벽으로 이동',h=340)
drill('drill-goggle','원 고글 호흡',face(247,'정면에서 보기',143,-42,27)+text(25,96,'들지 않고 옆으로',20)+text(544,152,'한쪽 고글은',19)+text(544,182,'물속에 남는 느낌',19),'수면 높이와 머리 정렬을 비교 · 고글 위치를 억지로 고정하지 않기',h=370)

save('coordination-rhythm','킥·회전·팔의 연결','시간순서 개념도입니다. 하나의 보편적 킥 리듬을 강제하지 않습니다.',text(22,40,'내 리듬을 관찰하기',23,BLUE,750)+''.join(text(28,y,t,19)+line(f'170,{y-6} 725,{y-6}','#cce5ee',2) for t,y in [('킥',100),('몸통 회전',170),('팔 동작',240)])+''.join(f'<circle cx="{x}" cy="94" r="10" fill="{AQUA}"/><path d="M{x-22} 164 Q{x} 130 {x+22} 164" fill="none" stroke="{BLUE}" stroke-width="4"/>'+arrow(x-35,234,x+35,234) for x in [255,430,605])+text(26,303,'어느 시점에 리듬이 끊기는지 관찰하고 일반 자유형에서 다시 확인',17),h=328)
print('Generated',len(list(OUT.glob('*.svg'))),'original teaching SVGs.')
