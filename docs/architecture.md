# 개발 구조 및 수정 위치 (STEP 05~10)

## 런타임 흐름
`index.html` → `src/main.js` (Vite ES 모듈)
→ `src/core/rules.js` 및 `src/generated/minigames/index.js` 가져오기
→ 기존 화면/시스템용 전역 API 브리지 설정
→ `public/runtime/`의 8개 클래식 스크립트를 정해진 순서로 로드.
화면은 `#root`를 교체하며, HTML 템플릿은 독립 URL이 아닌 UI 조각입니다.

`src/core/engine.js`는 시작, 선택, 자원 적용, 스테이지 전환;
`src/core/state.js`는 기존 전역 상태 선언; `src/core/router.js`는 화면 모드 전환.
순수 자원/랜덤/엔딩 규칙은 `src/core/rules.js`의 ES 모듈.
화면 및 상태와 연결된 일부 코드는 기존 전역 스코프와 함수 래핑을 유지합니다.
`public/runtime/`은 편집 대상이 아니며 실행 순서를 바꾸지 않습니다.

## 주요 화면
| 수정 대상 | HTML | CSS | JS |
|---|---|---|---|
| 시작 | pages/home/home.html | pages/home/home.css | pages/home/home.js |
| 별자리 | pages/constellation/constellation.html | pages/constellation/constellation.css | pages/constellation/constellation.js |
| 인물 소개 | pages/intro/intro.html | pages/intro/intro.css | pages/intro/intro.js |
| 플레이 | pages/gameplay/gameplay.html | pages/gameplay/gameplay.css | pages/gameplay/gameplay.js |
| 엔딩 | pages/ending/ending.html | pages/ending/ending.css | pages/ending/ending.js |
| 도감 | pages/atlas/atlas.html, atlasIndex.html, goalPage.html | pages/atlas/atlas.css | pages/atlas/atlas.js |

모든 표의 경로 앞에 `src/`를 붙입니다.
공통 UI: `components/character`, `components/resources`, `components/choices`(CSS),
`components/sdg`, `components/header`(헤더 마크업은 index.html).
공유 규칙은 `styles/shared-screens.css` 및 `styles/responsive.css`도 확인합니다.
선택지 HTML은 아직 `pages/gameplay/gameplay.html` 안의 동적 반복 템플릿에 있습니다.

## 시스템
| 기능 | 편집 경로 (src/) |
|---|---|
| 인물 표정, 전신 | components/character/character.js, assets/characters.js |
| SDG/배경 이미지 경로 | assets/catalog.js |
| 배경 / SVG | systems/scene.js, systems/scene-art.js |
| WebGL/Canvas | systems/cinematic/ |
| 13번 관절 연출 | systems/stage-13/ |
| 움직임 및 입자 | systems/motion.js, motion.css |
| 사운드/설정 UI/시네마틱 | systems/audio/ |
| 저장/이어하기 | systems/extended/storage/index.js |
| 환경설정 | systems/extended/settings/index.js |
| 도전 과제 | systems/extended/achievements/index.js |
| 기록/우체부 메뉴 | systems/extended/record-menu/ |
| 선택 이후 기록/쉼 | systems/extended/after-choice/ |
| 엔딩/소포/갈림길 | systems/extended/ending-effects/ |
| 입력 및 게임패드 | systems/choice-input.js, systems/extended/input/ |
| 화면 후처리 | systems/extended/gameplay-effects/ |
| 기존 함수 연결 | systems/extended/hooks/ |
| 미니게임 팝업/보상 | systems/extended/minigame-modal/ |
| 메뉴 | systems/extended/menu/ |

## 템플릿 편집
`__LR_TEMPLATE__("src/...html")`는 생성 스크립트가 해당 HTML 원문을 기존 JS 템플릿 리터럴로
삽입하는 표시입니다. 런타임 eval을 사용하지 않습니다. HTML에 있는 `${...}` 및 그 내부
중첩 템플릿은 기존 변수를 참조하므로 함부로 삭제하지 않습니다. 일반 HTML로 정적 미리보기할
수 없는 조각입니다. 일부 동적 UI 및 SVG는 아직 JS 또는 중첩 템플릿에 남아 있습니다.

## CSS 편집
59개 CSS 편집 파일에는 공통/화면/기능/미니게임 및 17개 스테이지 전용 빈 스타일 슬롯이 포함됩니다.
`/* @order 1-xxxx */`, `/* @order 2-xxxx */`는 기존 cascade 순서 보존용입니다.
같은 셀렉터가 여러 마커에 있으면 뒤 순서가 우선할 수 있습니다.
새 규칙은 해당 파일의 마지막 마커 안에 추가하거나 `styles/overrides.css`에 추가합니다.
기존 2개 CSS의 641개 최상위 규칙은 원본 순서를 유지했습니다.
모바일 규칙은 `styles/responsive.css`, 다수 화면에 걸친 규칙은 `styles/shared-screens.css`.
스테이지 전용 CSS에는 `body[data-stage="01"] main.play ...` 형태로 범위를 지정합니다.

## 생성 구조
`npm run generate`:
1. `scripts/generate-episodes.mjs` → 17개 데이터 묶음 및 미니게임 설정 생성.
2. `scripts/generate-runtime.mjs` → `scripts/runtime-manifest.json`을 기준으로
   기존 클래식 스크립트 조립, HTML 템플릿 삽입, 미니게임 ES 모듈 생성,
   CSS 순서 보존 조립.
새 JS 파일을 호환 계층에 추가하려면 manifest에도 등록해야 합니다.
미니게임 파일은 생성기에서 자동 탐색합니다.
