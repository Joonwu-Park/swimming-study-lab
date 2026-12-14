"""Breathing in a consistent poolside view; no separated front-view shoulder oval.

The water trough is schematic, not a guaranteed clearance or prescribed head angle.
Executed by build-visuals.py with its SVG helpers in scope.
"""

def breathing_head():
    # Crown points right, chin points left. The swimmer turns toward the viewer.
    # Eye-line projects vertically; the mouth is BEHIND the eyes along the body axis.
    return (f'<path d="M104 139L151 141L163 165L105 165Z" fill="{SKIN}"/>'
        f'<path d="M151 143Q146 126 162 112Q186 97 215 111Q236 123 232 145Q229 168 204 177Q178 181 159 168L151 159L143 154L154 149Z" fill="{SKIN}" stroke="#cc8d73" stroke-width="1.5"/>'
        '<path d="M180 108Q208 98 227 118L232 133Q218 125 208 124Q192 118 180 108Z" fill="#06a5a9"/>'
        '<path d="M192 126L192 157" stroke="#244d62" stroke-width="4"/>'
        '<ellipse cx="192" cy="125" rx="11" ry="7" fill="#244d62" stroke="white" stroke-width="2"/>'
        '<ellipse cx="192" cy="158" rx="11" ry="7" fill="#244d62" stroke="white" stroke-width="2"/>'
        '<path d="M170 140L159 143L169 148" fill="none" stroke="#b27460" stroke-width="2"/>'
        '<ellipse cx="158" cy="155" rx="6" ry="4" fill="#713e35"/>'
        '<circle cx="158" cy="155" r="11" fill="none" stroke="#079c83" stroke-width="2"/>')

def breathing_surface():
    # Moving right: crest at the leading head, trough beside/behind it at the mouth.
    return ('<path d="M0 146H94Q119 144 137 163Q151 180 172 171Q201 159 220 130Q228 121 237 137Q242 146 270 146V222H0Z" fill="#bcebf7" fill-opacity=".50"/>'
        '<path d="M0 146H94Q119 144 137 163Q151 180 172 171Q201 159 220 130Q228 121 237 137Q242 146 270 146" fill="none" stroke="#249fca" stroke-width="2.5"/>')

def breathing_art(drill_mode=False):
    title='원 고글 호흡 — 입이 공기에 닿는지 확인' if drill_mode else '측면 호흡 — 몸의 연결과 입 주변 수면'
    b='<defs><clipPath id="body-crop"><rect x="10" y="80" width="350" height="167"/></clipPath><clipPath id="face-crop"><rect x="10" y="125" width="354" height="200"/></clipPath></defs>'+text(22,32,title,23,BLUE,750)
    b+=text(22,59,'수영장 옆에서 보는 한 순간 · 진행 방향 → · 팔은 이해를 위해 생략',15,'#506e7f')
    # The same projection in both panels. Zoom is explicit, never a front-facing head.
    a=text(18,32,'① 몸통 → 목 → 머리',19,BLUE,750)
    a+=text(18,57,'머리는 몸통 앞쪽에 이어집니다.',15)
    a+='<g clip-path="url(#body-crop)"><g transform="translate(4 8) scale(1.25)">'
    a+='<path d="M5 142Q48 123 100 137L116 151L101 171Q49 185 5 168Z" fill="#148cae"/>'
    a+=breathing_head()+breathing_surface()
    a+='<path d="M10 153H139" stroke="#0c6e87" stroke-width="2" stroke-dasharray="5 5"/>'
    a+='</g></g>'
    a+=text(18,263,'목을 위로 꺾어 머리를 세우지 않기',16)
    a+=text(18,289,'몸통 회전과 고개 회전은 함께 관찰',15,'#506e7f')
    b+=f'<g transform="translate(10 78)"><rect width="374" height="316" rx="14" fill="white" stroke="#cee7ed"/>{a}</g>'

    a=text(18,32,'② 같은 시점에서 얼굴 확대',19,BLUE,750)
    a+=text(18,57,'정수리는 오른쪽, 턱은 왼쪽',14,'#506e7f')
    a+='<g clip-path="url(#face-crop)"><g transform="translate(-192 -45) scale(2)">'
    a+='<path d="M107 145Q128 135 142 145L145 168L110 176Z" fill="#148cae"/>'
    a+='<path d="M110 146H270" stroke="#88a9b7" stroke-width="1" stroke-dasharray="4 3"/>'
    a+=breathing_head()+breathing_surface()+'</g></g>'
    # Leaders avoid facial features and explicitly identify the mouth and local surface.
    a+=line('124,265 124,339 20,339','#079c83',1.5)+text(18,362,'입: 공기에 닿은 쪽으로 들이쉬기',15,'#087b67',700)
    a+=text(18,89,'점선: 멀리 떨어진 수면 높이',13,'#617987')
    a+=text(18,111,'실선: 얼굴 옆에서 낮아진 실제 수면',13,'#087ea4')
    # Move the facial plot down slightly without changing the scale; labels above remain clear.
    b+=f'<g transform="translate(396 78)"><rect width="374" height="380" rx="14" fill="white" stroke="#cee7ed"/>{a}</g>'
    b+=text(22,488,'물속 고글은 참고 감각입니다. 입이 잠긴 채로 들이쉬는 자세가 아닙니다.',16,BLUE,700)
    b+=text(22,516,'이동하며 생기는 수면의 골은 속도·자세·파도에 따라 달라집니다. 모양과 깊이는 개념도입니다.',14,'#506e7f')
    b+=text(22,542,'입이 계속 잠기면 고글 위치를 강요하지 말고, 공기가 들어오는 회전·높이·타이밍을 찾으세요.',14,'#506e7f')
    b+=text(22,572,'고개를 더 돌렸다는 이유만으로 몸통의 과회전이라고 판단하지 않습니다.',15,INK,650)
    if drill_mode:
        b+=text(22,602,'연습: 물속에서 내쉬기 → 옆으로 돌아 입이 공기에 닿으면 들이쉬기 → 얼굴을 물로 되돌리기',14,BLUE)
    return b

for name,is_drill in [('breathing-goggles',False),('drill-goggle',True)]:
    save(name,'측면 호흡: 몸의 연결과 입 주변 수면',
        '수영장 옆에서 오른쪽으로 진행하는 수영자를 봅니다. 몸통, 목, 머리가 수평으로 이어집니다. 같은 시점의 확대도에는 코, 입, 두 고글을 구분합니다. 입은 얼굴 옆 낮아진 실제 수면 위 공기에 닿고 아래쪽 고글은 물속에 남습니다. 점선은 멀리 떨어진 수면 높이입니다. 수면의 골은 개인과 속도에 따라 다르며 고글 위치나 회전 각도를 강제하지 않습니다.',
        breathing_art(is_drill),h=625 if is_drill else 595)
