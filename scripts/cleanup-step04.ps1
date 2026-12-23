# Run from the project root AFTER npm run check succeeds.
$ErrorActionPreference = 'Stop'
if (-not (Test-Path -LiteralPath '.\src\main.js') -or -not (Test-Path -LiteralPath '.\scripts\runtime-manifest.json')) {
    throw 'Run this script from the upgraded LifeRoad17 project root.'
}
$oldScripts = @(
    '01-rules.js','02-stage-data.js','02-episodes.generated.js','03-scene-art.js',
    '04-game.js','05-cinematic.js','06-motion.js','07-audio.js','08-minigames.js','09-systems.js'
)
foreach ($name in $oldScripts) {
    $file = Join-Path '.\public\legacy' $name
    if (Test-Path -LiteralPath $file) { Remove-Item -LiteralPath $file -Force }
}
foreach ($i in 1..17) {
    $file = Join-Path '.\episodes' ('stage-{0:00}.json' -f $i)
    if (Test-Path -LiteralPath $file) { Remove-Item -LiteralPath $file -Force }
}
foreach ($dir in @('.\public\legacy','.\episodes')) {
    if ((Test-Path -LiteralPath $dir) -and -not (Get-ChildItem -LiteralPath $dir -Force)) {
        Remove-Item -LiteralPath $dir
    }
}
Write-Host 'Old STEP04 source files removed. Custom files and assets were not removed.'
