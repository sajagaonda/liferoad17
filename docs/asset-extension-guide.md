# STEP 12-01: 다중 이미지 확장자 지원

## 사용 방법
- `public/assets/` 내 기존 폴더와 기본 파일 이름을 유지한다.
- 지원 확장자: `.webp`, `.jpg`, `.jpeg`, `.png` (확장자 대문자도 인식).
- 예: `public/assets/backgrounds/stage-01/alley.webp`를 실제 JPEG 파일인 `alley.jpg`로 교체한다.
- 기존 파일을 프로젝트 밖에 백업한 뒤 새 파일 하나만 남긴다. 같은 이름의 파일이 여러 개면 기존 소스에 지정된 확장자가 우선이고 경고가 출력된다. 기존 확장자가 없으면 WebP, JPG, JPEG, PNG 순으로 선택한다.
- 파일 이름만 바꾸면 이미지 포맷이 변환되지 않는다. JPG는 투명 배경을 지원하지 않으므로 캐릭터/표정/투명 아이콘은 PNG 또는 WebP를 권장한다.
- 실행 중인 개발 서버를 `Ctrl+C`로 종료한 다음 아래 명령을 실행한다.

```powershell
npm run generate
npm run check
node scripts/test-asset-paths.mjs
npm run build
npm run dev
```

`npm run dev` 및 `npm run build`의 사전 단계에서도 경로가 자동 생성된다. 이미지 확장자를 변경한 뒤에는 서버를 재시작한다. `public/runtime/`, `public/styles/`, `src/generated/`, `dist/`의 자동 생성 파일을 직접 수정하지 않는다.

## 변경 파일
- `scripts/resolve-assets.mjs`: 실제 이미지 경로 선택 및 중복/누락 검사.
- `scripts/generate-runtime.mjs`: JS/HTML 템플릿/미니게임/CSS 자동 생성 과정의 경로 치환.
- `scripts/generate-episodes.mjs`: 에피소드 및 미니게임 설정 생성 과정의 경로 치환.
- `vite.config.js`: 진입 HTML의 로고와 파비콘 등 이미지 경로 치환.
- `scripts/check-assets.mjs`: 원본 CSV의 이미지 슬롯을 검증하고 실제 파일 시그니처 및 기존 JS 구문 검사 수행.
- `scripts/test-asset-paths.mjs`: 확장자 선택/중복/누락/상대경로 단위 테스트.

## 검증 정책
`docs/asset-map.csv`는 v0.15 원본 기록으로 유지한다. 기본 검증은 원본과 해시가 달라도 정상 이미지로 교체했다면 허용하고, 원본과 달라진 슬롯 수를 표시한다. 원본과 완전히 일치하는지 검사하려면 `node scripts/check-assets.mjs --baseline`을 사용한다. 이미지 시그니처 검사는 파일 형식 헤더 확인이지 전체 이미지 디코딩 또는 시각적 검사까지 보장하지 않는다.

## 범위
게임 로직과 기존 리소스 파일은 변경하지 않는다. 신규 이미지 자체는 포함하지 않는다. 설원해 특수 연출은 기존 경로 연결만 유지하며, 포즈/투명도/크기 변경에 대한 실제 브라우저 확인이 필요하다. 신규 표정 등록 등 이미지 슬롯 추가 작업은 별도 단계에서 진행한다.
