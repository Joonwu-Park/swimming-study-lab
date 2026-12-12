# 교육용 시각 자료와 출처

## 실제 수영 사진

파일: `assets/images/freestyle-photo.jpg`

- 제목: A U.S. Navy officer swims the 50-meter freestyle during a Rim of the Pacific Exercise.
- 촬영자: U.S. Air Force Tech. Sgt. Michael R. Holzworth / U.S. Navy, 120706-F-MQ656-084.
- 촬영: 2012-07-06. Wikimedia Commons의 파일 정보 및 라이선스 확인: 2026-12-12.
- 원본과 라이선스: https://commons.wikimedia.org/wiki/Special:Redirect/page/22657929
- 적용 라이선스: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 해당 파일에는 미국 연방정부 업무 저작물의 public domain 표시도 있으나, 본 사이트는 명시적인 CC BY 2.0의 출처·저작자·변경 표시 조건을 함께 따릅니다.
- 변경: 전체 사진을 1100×732 픽셀로 축소하고 JPEG를 최적화했습니다. 파일 자체의 내용·구도는 바꾸지 않았습니다. 작은 첫 화면 사진은 CSS로 일부 영역이 잘려 표시될 수 있으며 본문의 사진은 전체 구도로 표시됩니다.
- 용도: 실제 자유형에서 수면, 호흡 중 머리 높이, 회수 팔의 위치를 함께 관찰하는 자료입니다. 사진 속 동작을 정답 자세로 제시하거나 촬영자·수영자의 추천 또는 보증을 뜻하지 않습니다.

## 직접 제작한 SVG

`scripts/build-visuals.py`로 생성한 20개 SVG는 이번 Swimming Study Lab을 위해 직접 작성한 원본 도식입니다. 사진이나 다른 기관의 그림을 트레이싱하지 않았습니다. 소스와 SVG 파일은 저장소 안에서 관리합니다.

| 유형 | 파일 |
| --- | --- |
| 엔트리와 익스텐션 | `entry-extension.svg` |
| 롤링 | `body-rotation.svg` |
| 캐치·물에 가하는 압력 방향 | `catch-forearm.svg` |
| 호흡·원 고글 감각 | `breathing-goggles.svg` |
| 킥 시작점·킥 폭 | `kick-pattern.svg`, `kick-width.svg` |
| 몸의 정렬 | `body-line.svg` |
| 피니시·리커버리 | `finish-release.svg`, `recovery-relax.svg` |
| 협응·타이밍 | `coordination-rhythm.svg` |
| 한 팔 자유형, 사이드 킥 | `drill-single.svg`, `drill-side.svg` |
| 6-1-6, 6-3-6 | `drill-six.svg`, `drill-six3.svg` |
| 프런트 스컬링, 주먹 자유형 | `drill-scull.svg`, `drill-fist.svg` |
| 도기 패들, 핑거팁 드래그 | `drill-dog.svg`, `drill-finger.svg` |
| 버티컬 킥, 원 고글 호흡 | `drill-vertical.svg`, `drill-goggle.svg` |

도식은 동작의 차이를 설명하기 위한 단순화입니다. 관절 각도·입수 거리·롤링 정도를 수치로 처방하지 않습니다. 롤링 그림의 어깨·골반 선은 보기 쉽게 분리한 것이며, 두 부위를 같은 각도로 고정하라는 뜻이 아닙니다. 캐치 화살표는 수영자가 물에 가하는 압력의 개념적 방향입니다. 일반 자유형에서 확인할 감각과 특정 드릴의 자세를 구분합니다.

## 정확성 검토에 참고한 코칭 자료

원래 드릴 문구와 33개 문제 자세를 보존하고, 다음 자료와 대조하여 새 도식의 방향·해석을 검토했습니다. 자료의 사진·도식은 복제하지 않았습니다.

- U.S. Masters Swimming, [Freestyle Pull](https://www.usms.org/fitness-and-training/guides/freestyle/pull): 입수 폭·방향, 캐치의 준비와 뒤쪽 압력.
- U.S. Masters Swimming, [Body Position and Rotation](https://www.usms.org/fitness-and-training/guides/freestyle/body-position): 개인차와 필요한 범위의 회전.
- U.S. Masters Swimming, [Freestyle Breathing](https://www.usms.org/fitness-and-training/guides/freestyle/breathing): 낮은 머리 높이와 측면 회전.
- U.S. Masters Swimming, [Freestyle Kick](https://www.usms.org/fitness-and-training/guides/freestyle/kick): 작은 교대 킥과 유연한 다리 움직임.
- U.S. Masters Swimming, [3 Drills to Improve Your Freestyle Catch](https://www.usms.org/fitness-and-training/articles-and-videos/videos/3-drills-to-improve-your-freestyle-catch): 수중 회수와 전완 압력 감각.
- U.S. Masters Swimming, [Freestyle Recovery Drills](https://www.usms.org/fitness-and-training/articles-and-videos/articles/freestyle-recovery-drills-for-your-swimmers): 한 팔 드릴과 일반 영법으로의 전이.

특정 개인의 자세·통증 원인은 이 자료만으로 확정하지 않습니다. SVG를 실제 수중 촬영이나 전문 코치의 개별 자세 판정으로 대체하지 않습니다.
