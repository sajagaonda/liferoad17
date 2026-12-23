# 현재 구조 및 수정 위치 (03 파일 분리)

Vite는 개발 서버/배포 도구로 사용하고, 기존 클래식 스크립트의 전역 스코프/실행 순서는 유지한다.
아직 ES Modules 엔진 리팩터링은 하지 않았다. 기존 인라인 onclick과 함수 재정의가 남아 있어
`type="module"`을 무작정 붙이면 작동하지 않을 수 있다.

| 위치 | 원본 HTML 행 | 기능 |
|---|---:|---|
| index.html | 1, 112 등 | HTML 헤더/메인, 스크립트 로딩 순서 |
| public/styles/01-base.css | 1–112 | 기본 화면, 별자리, 도감, 인물, 반응형, 배경/연출 CSS |
| public/styles/02-additions.css | 347–481 | 미니게임, 메뉴, 우체부 등 추가 UI CSS |
| public/legacy/01-rules.js | 113–123 | STEAM_BUILD, ART_RATIO, RNG, 사건 선정, 자원/엔딩 계산 |
| public/legacy/02-stage-data.js | 124–128 | 인물 이미지 매핑, 표정/인터뷰, 17개 스테이지 데이터 |
| public/legacy/03-scene-art.js | 129–169 | SVG 배경 생성 |
| public/legacy/04-game.js | 170–226 | 상태, 화면 렌더링, 선택/엔딩, 이미지 매핑, 13번 리그 |
| public/legacy/05-cinematic.js | 227–279 | WebGL/Canvas 배경 연출 |
| public/legacy/06-motion.js | 280–297 | 움직임/입자, 화면 변경 감지 |
| public/legacy/07-audio.js | 298–346 | 사운드, 시네마틱 UI, 함수 래핑 |
| public/legacy/08-minigames.js | 481–709 | 스테이지별 미니게임 및 휴식 놀이 |
| public/legacy/09-systems.js | 709–910 | 저장, 설정, 지난 이야기, 도전과제, 우체부, 숨은 결말 등 |

## CSS 수정할 때 검색할 셀렉터
`01-base.css`에서 `.home`, `.homewrap`, `.homemenu`(시작), `.map`, `.starfield`,
`.constellation`, `.inspect`(별자리), `.intro`, `.panel`, `.play`, `.hud`, `.chapter`,
`.card-actor`, `.expr-actor`(인물), `.ending`, `.atlas`, `.atlasgrid`(엔딩/도감).
미니게임/추가 메뉴는 `02-additions.css`에서 해당 클래스명을 검색한다.
기존 CSS는 버전별 덮어쓰기가 누적되어 있으므로 브라우저 개발자 도구의 Styles/Computed를 이용해
최종 적용 규칙을 확인한다. 화면별 CSS 분리는 후속 커밋에서 회귀 확인과 함께 진행한다.

## 이미지 교체 위치
- `public/assets/backgrounds/stage-01/` 등 스테이지별 배경(13번은 `legacy-stage-13/`).
- `public/assets/characters/stage-XX/` 전신/초상/표정.
- `public/assets/common/` 로고·시작 화면·지도, `icons/` SDG 아이콘.
- `public/assets/legacy-stage-13/rig/` 13번 전용 포즈/표정, `cinematic/` 연출용 레이어.
- `docs/asset-map.csv`: 원본 행/참조 순서와 추출 파일 SHA256 대응.
- 같은 파일 경로로 교체하거나 확장자 변경 시 매핑 JS/CSS도 함께 수정한다.

## 변경한 부분
Base64 URL → 외부 파일 URL. CSS 내 지도 이미지 URL은 CSS 위치 기준 `../assets/...`.
`atlasIndex()`가 인라인 style 태그에서 지도 배경을 정규식으로 추출하던 부분은 외부 지도 파일을 직접 참조한다.
HTML 종료 태그를 실제 문서 끝에 배치했다. 그 외 게임 로직과 데이터는 원래 형태/순서를 유지했다.
