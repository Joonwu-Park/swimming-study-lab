# Swimming Study Lab

문제 자세 → 원인 가설 → 확인 방법 → 교정 드릴 → 일반 자유형 검증.

**사이트: https://Joonwu-Park.github.io/swimming-study-lab/**

저장소: https://github.com/Joonwu-Park/swimming-study-lab

## 콘텐츠

기존 Swimming Study Lab의 자유형 교정 트리 33개 문제 자세와 드릴 26개의 원문을 재사용합니다. 원인 후보는 개인에게 확인되지 않은 가설로 표시하고, 원인 비교를 위한 관찰 질문과 일반 자유형 검증 방법을 보충했습니다. 같은 드릴은 사전에서 한 번만 정의하며 문제 자세와 양방향으로 연결됩니다.

0. 자유형 자세 교정
   - 0.1 바디 포지션
   - 0.2 킥
   - 0.3 스트로크: 엔트리, 캐치, 풀, 피니시, 리커버리
   - 0.4 롤링
   - 0.5 호흡
   - 0.6 협응 및 타이밍
1. 드릴 사전
2. 현재 교정 중인 자세
3. 수영 일지 및 복기

## 사용법

첫 방문에는 모든 하위 폴더가 접혀 있습니다. 왼쪽 화살표로 폴더를 열고 제목을 눌러 해당 페이지로 이동합니다. 검색은 문제 자세·원인 후보·드릴 설명을 대상으로 하며, 검색 중에는 일치하는 경로가 펼쳐집니다.

문제 아래에서 현재 교정에 추가하거나 교정 완료를 체크할 수 있습니다. 사이드바의 원형 버튼으로도 완료·해제가 가능하며 진행률과 본문이 함께 갱신됩니다. 목차 손잡이를 드래그해 크기를 조절하거나 숨기고 다시 열 수 있습니다. 손잡이는 방향키·Home·Enter로도 조작합니다. 모바일에서는 목차가 서랍으로 열리며 바깥 영역이나 Escape로 닫힙니다.

일지의 관찰·가설·드릴·결과를 따로 작성하고 수정할 수 있습니다. JSON 내보내기로 다른 브라우저에 옮길 수 있습니다. 가져오기는 Lab ID와 버전·자료형을 검사하고 기존 기록을 보존하며 병합합니다. 같은 ID의 일지·메모는 현재 기록을 우선합니다. 완료·교정 목록은 합집합으로 병합합니다. 기존 `swim-study-lab-v1` 저장 형식과 배포 ZIP의 v1 백업을 지원합니다. 다른 도메인의 저장 데이터는 자동으로 옮겨지지 않으므로 원래 사이트에서 JSON을 내보내세요.

## 개인정보

공개 저장소에는 학습 콘텐츠와 프로그램만 포함합니다. 개인 일지, 통증 기록, 메모, 교정 목록은 빈 상태로 시작하고 해당 브라우저의 localStorage에만 저장됩니다. 저장 키: `github-pages:swimming-study-lab:freestyle:v1`. 분석·추적·외부 전송 코드는 없습니다. JSON 백업에는 개인 기록이 들어 있으므로 공개 저장소에 올리지 마세요.

## 구조 및 확장

- `assets/content.js`: 원본 드릴 D와 자유형 트리 T. 기존 ID는 보존합니다.
- `assets/checks.js`: 안정적인 문제 ID별 확인 질문과 검증 방법.
- `assets/model.js`: 재귀 트리·상태 검증·백업 병합. `roots`에 다른 영법을 추가할 수 있습니다.
- `assets/app.js`: 폴더 탐색, 문제·드릴·일지 렌더링.
- `assets/styles.css`, `assets/sidebar.js`: 기존 논리학 Study Lab에서 재사용한 디자인과 사이드바 동작.
- `assets/swimming.css`: 수영용 트리·카드·모바일 확장.
- `freestyle/…/`, `drills/…/`, `current/`, `journal/`: 실제 계층형 정적 경로.

`node scripts/build.cjs`는 모델의 모든 경로에 동일한 진입 HTML을 생성합니다. 새 영법/문제를 추가한 뒤 빌드하고 커밋하면 됩니다. 번호와 제목을 바꾸더라도 기존 ID와 경로를 유지해야 기록과 링크가 유지됩니다. 본 사이트는 지정된 저장소 경로 `/swimming-study-lab/`를 base로 사용합니다.

## 검증 및 배포

`node --test tests/model.test.cjs`

GitHub Pages: `main` 브랜치의 `/(root)`에서 배포합니다. 빌드 도구나 외부 CDN은 필요하지 않습니다. 원본 논리학·해석학 저장소는 읽기 참고만 했습니다.

일반 원리 참고:
- https://www.usms.org/fitness-and-training/guides/freestyle/body-position
- https://www.usms.org/fitness-and-training/guides/freestyle/breathing

추가한 확인 질문은 비교 실험 제안이며 개인 원인이나 드릴 효과를 확정하지 않습니다.
