# Git 작업 순서

STEP 04를 커밋한 상태에서 통합 패치 ZIP을 프로젝트 최상위 폴더에 덮어씁니다.
기존 `public/assets/`는 유지합니다. 검증 성공 뒤 정리 스크립트를 실행합니다.

```powershell
git status --short
$zip = Join-Path $env:USERPROFILE 'Downloads\LifeRoad17_step05-10_refactor_patch.zip'
Expand-Archive -LiteralPath $zip -DestinationPath (Get-Location).Path -Force
npm install
npm run generate
npm run check
if ($LASTEXITCODE -ne 0) { throw 'Check failed; do not clean up.' }
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\cleanup-step04.ps1
npm run build
npm run dev
```

dev 서버를 중지(Ctrl+C)한 뒤 GitHub Desktop에서 변경사항 확인 및 커밋.
Summary / Description은 `docs/refactor-05-10.md` 참고. 저장소는 Private 유지.
