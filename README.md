# LifeRoad17 v0.15 — 03 파일 분리

원본 게임의 내용·룰·이미지 픽셀을 유지한 Vite 기반 유지보수용 프로젝트입니다.
Node.js 22.12 이상 권장. npm 설치 후 실행:

```sh
npm install
npm run dev
```

터미널의 주소(일반적으로 http://127.0.0.1:5173/)에 접속합니다.
종료 Ctrl+C. 배포 확인: `npm run build` → `npm run preview`.
기존 HTML 더블 클릭 방식과 달리 개발 서버를 사용합니다.

- `index.html`: 진입 HTML 및 스크립트 순서
- `public/styles`: CSS 2개(원래의 적용 순서 유지)
- `public/legacy`: 기존 전역 JS를 9개 기능 블록으로 분리
- `public/assets`: 원본 Base64 이미지 278개를 파일로 추출
- `docs/requirements.md`: 원본 요청 및 후속 작업 목록
- `docs/architecture.md`: 코드 위치·디자인 수정 가이드
- `docs/asset-map.csv`: 원본 이미지 위치/경로/바이트/SHA256
- `docs/qa.md`: 검증 범위와 미완료 테스트

`npm run check`는 원본 추출 이미지의 해시와 레거시 JS 문법을 점검합니다.
이미지를 교체할 때 원본 해시와 달라지는 것은 정상이며 매핑/검증 기준을 갱신해야 합니다.

**주의:** 검토용 자료이므로 GitHub Private 저장소를 사용하세요. 
`public/`은 브라우저로 전달되는 파일이므로 비밀값/유료 콘텐츠의 권한 제어를 넣는 곳이 아닙니다.
원본 HTML은 첫 Git 커밋에 유지하고, 새 루트 `index.html`로 교체합니다.
