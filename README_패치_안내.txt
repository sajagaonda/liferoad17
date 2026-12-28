LifeRoad17 캐릭터 리소스 정리 패치
====================================

대상 프로젝트: LifeRoad17 (Vite + Vanilla JS)

변경 내용
1) 13번 설원해
   - 기존 legacy-stage-13/rig/poses 이미지 5개를
     characters/stage-13/rig/poses/로 복사했습니다.
   - 기존 legacy-stage-13/rig/moods 이미지 5개를
     characters/stage-13/rig/moods/로 복사했습니다.
   - src/systems/stage-13/rig.js가 새 경로를 사용하도록 변경했습니다.
   - 기존 legacy-stage-13 원본 파일은 삭제하지 않습니다. 기존 자산 맵과 백업 호환성을 보존합니다.

2) 17번 전섬유
   - src/assets/characters.js의 EXPR에 17번 표정 경로 5개를 등록했습니다.
   - 준비된 이미지는 public/assets/characters/stage-17/expressions/에 다음 이름으로 두어야 합니다.
     determined, hopeful, neutral, sad, worried
   - 지원 확장자: .webp / .png / .jpg / .jpeg
   - ZIP에는 실제 17번 표정 이미지가 포함되어 있지 않습니다. 업로드된 프로젝트 압축본에서 해당 파일을 확인할 수 없었으므로,
     사용자 측에서 준비한 이미지 파일을 위 경로에 배치해야 합니다.
   - 기존 asset resolver가 실제 확장자를 자동으로 선택합니다.

적용 후 실행
   npm run generate
   npm run check
   npm run build

주의
- public/runtime/, public/styles/, src/generated/, dist/는 자동 생성 파일입니다.
  직접 수정하지 말고 npm run generate로 갱신합니다.
- 기존 public/assets/legacy-stage-13/rig/ 파일은 삭제하지 마세요.
