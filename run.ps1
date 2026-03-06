# Unified run script: build frontend, collect static, run Django
$ErrorActionPreference = "Stop"
$py = if (Get-Command python -ErrorAction SilentlyContinue) { "python" } else { "py" }

Write-Host "Building frontend..." -ForegroundColor Cyan
Set-Location "$PSScriptRoot\frontend"
npm run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Collecting static files..." -ForegroundColor Cyan
Set-Location "$PSScriptRoot\backend"
& $py manage.py collectstatic --noinput

Write-Host "Starting server at http://localhost:8000" -ForegroundColor Green
Write-Host "Open http://localhost:8000 in your browser" -ForegroundColor Green
& $py manage.py runserver 8000
