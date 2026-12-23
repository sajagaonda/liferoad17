# LifeRoad17 v0.15 — 구조 개선 통합판 (STEP 05~10)

기존 게임의 디자인·스토리·게임 규칙·이미지를 유지하면서 편집용 소스를 세분화한 프로젝트입니다.
Vite + Vanilla JavaScript. 신규 프레임워크/패키지는 추가하지 않았습니다.

## 실행 (Windows PowerShell)
프로젝트 최상위 폴더에서 Node.js 22.12 이상(또는 20.19 이상 호환 버전)으로 실행합니다.

```powershell
npm install
npm run generate
npm run check
npm run dev
```

터미널에 표시되는 주소(보통 http://localhost:5173/)에서 확인합니다.
`npm run build`로 배포본을 생성하고 `npm run preview`로 확인합니다.
기존 브라우저 저장 데이터는 동일한 origin(프로토콜·호스트·포트)에서만 유지됩니다.

## 수정 위치
- `src/pages/`: 시작, 별자리, 소개, 플레이, 엔딩, 도감별 HTML/CSS/JS.
- `src/components/`: 인물, 자원, 선택지, SDG, 헤더 등 공통 UI.
- `src/episodes/stage-XX/`: 인물/스토리/엔딩/도감/연출/미니게임 설정/스테이지 스타일.
- `src/minigames/stage-XX/`: 스테이지별 미니게임 HTML/CSS/JS.
- `src/core/`: 공통 규칙, 상태, 게임 진행, 화면 전환.
- `src/systems/`: 배경, 애니메이션, 사운드, 저장, 업적, 메뉴, 입력 등.
- `src/styles/`: 변수, 공통 스타일, 반응형 및 신규 오버라이드.
- `public/assets/`: STEP 03 추출 원본 이미지 278개 (이번 커밋에서는 변경 없음).

## 생성 파일 (직접 편집하지 않기)
`src/generated/`, `public/runtime/`, `public/styles/`는 편집 소스에서 자동 생성됩니다.
HTML은 기존 JS 템플릿 표현식 `${...}`가 포함된 템플릿입니다. 표현식은 그대로 유지합니다.
기존 화면/부가 기능은 전역 변수와 함수 래핑의 실행 순서를 보존하는 호환 계층으로 조립됩니다.
공통 순수 규칙과 17+2 미니게임은 실제 ES 모듈입니다.
CSS의 `@order` 및 일부 JS의 `@order` 마커는 기존 적용·실행 순서 보존을 위한 것이므로 지우지 않습니다.
파일 수정 후 `npm run generate`를 실행하면 됩니다. Vite 개발 서버의 소스 변경 감지 훅도 설정했습니다.
개발 서버 재로딩 시 현재 플레이 상태가 변경될 수 있으므로 테스트 중 저장을 확인합니다.

## STEP 04에서 업데이트
다운로드한 통합 패치 ZIP을 프로젝트 루트에 덮어쓰고 `npm run check`를 통과한 뒤
`scripts/cleanup-step04.ps1`을 실행하여 더 이상 사용하지 않는 9개 레거시 JS 및 17개 단일 JSON을 정리합니다.
기존 이미지는 포함하지 않으므로 STEP 04 프로젝트가 필요합니다.
자세한 설명: `docs/architecture.md`, `docs/episodes.md`, `docs/qa.md`, `docs/refactor-05-10.md`.
