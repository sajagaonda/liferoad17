# 에피소드 편집 명세

`src/episodes/stage-01/` ~ `stage-17/`: 각 7개 JSON + 스타일 파일.

| 파일 | 내용 |
|---|---|
| meta.json | 스테이지 ID, 제목, 역할, 소개, 자원, 초기값, 실패 및 희망 조건 |
| profile.json | 별자리 이름·주제·인물 한줄 소개·SDG 명칭/색상 |
| story.json | 10단계 슬롯과 사건(고정/무작위), 선택지, 조건/확률/변화 |
| endings.json | 희망/버팀/멈춤/숨은 결말 및 에필로그 |
| atlas.json | 도감 내용·인터뷰 |
| config.json | 시네마틱·사운드·아트·소포·사건별 표정 |
| minigame.json | 직업/휴식 미니게임 발생 사건, 종류, 내용, 보상 대상 |
| style.css | 에피소드 전용 CSS (초기에는 빈 슬롯) |

`story.json`의 `ev` 키와 `slots`에서 참조하는 키, `minigame.json`의 work.ev를 일치시킵니다.
기존 엔진이 사용하는 필드 이름과 자료형을 유지합니다. 사건별 기본 선택지는 `c` 배열 3개입니다.
`d`의 값은 4개 자원 증감, `alt`는 이전 플래그 조건부 선택지, `risk`는 확률 결과입니다.
`npm run generate` 및 `npm run check`로 검증합니다.

스테이지 01 신이어, 02 박경작, 03 예나연, 04 조용한, 05 강하나, 06 한목음,
07 전길호, 08 왕성실, 09 한송이, 10 고용혜, 11 안전만, 12 최맑음,
13 설원해, 14 조업중, 15 나헌희, 16 피해자, 17 전섬유.

직업 미니게임 화면/로직/스타일은 `src/minigames/stage-XX/game.html`, `game.js`, `game.css`.
휴식 미니게임은 `src/minigames/rest/breath/`, `src/minigames/rest/stars/`를 공유합니다.
