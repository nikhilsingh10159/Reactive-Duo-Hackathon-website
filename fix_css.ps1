$cssPath = Join-Path $PSScriptRoot 'style.css'
$backupFiles = Get-ChildItem -Path $PSScriptRoot -Filter '*.css' -Recurse | Where-Object { $_.Length -gt 1000 }
Write-Host "Looking for CSS backup..."

# Check if OneDrive has a cached version
$oneDriveCache = Join-Path $env:LOCALAPPDATA 'Microsoft\OneDrive'
Write-Host "CSS file current size: $((Get-Item $cssPath).Length) bytes"
Write-Host "Need to restore from conversation context"
