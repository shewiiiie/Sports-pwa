# Script to kill process using port 5000

Write-Host "Finding process using port 5000..." -ForegroundColor Yellow

# Find process using port 5000
$process = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess

if ($process) {
    Write-Host "Found process ID: $process" -ForegroundColor Green
    Write-Host "Killing process..." -ForegroundColor Yellow
    Stop-Process -Id $process -Force
    Write-Host "Process killed! You can now start your backend." -ForegroundColor Green
} else {
    Write-Host "No process found on port 5000." -ForegroundColor Green
}

