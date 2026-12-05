# Entry point for Task Scheduler: write one article with agy and publish it.
# Run this from the writer's own clone of the repository (not the Google Drive folder),
# for example C:\Users\<user>\kake-ai-writer\repo\writer\run.ps1. Do not put the clone under
# AppData: commands started from the Claude desktop app (an MSIX package) write AppData into the
# app's private LocalCache, which Task Scheduler cannot see.
# Kept ASCII-only on purpose: Windows PowerShell 5.1 misreads UTF-8 files without a BOM.
$repo = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $repo
$logDir = Join-Path $repo "writer\logs"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$runLog = Join-Path $logDir "run.log"
Add-Content -Path $runLog -Value ("[{0}] run.ps1 start" -f (Get-Date -Format s))

git pull --ff-only --quiet origin main 2>&1 | Add-Content -Path $runLog
if ($LASTEXITCODE -ne 0) {
    Add-Content -Path $runLog -Value ("[{0}] git pull failed (exit {1})" -f (Get-Date -Format s), $LASTEXITCODE)
    exit 1
}

node writer/write.mjs @args 2>&1 | Out-Null
$code = $LASTEXITCODE
Add-Content -Path $runLog -Value ("[{0}] write.mjs finished (exit {1})" -f (Get-Date -Format s), $code)
exit $code
