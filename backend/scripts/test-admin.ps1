# Admin + auth smoke tests - backend must be running on :5000
$base = "http://localhost:5000"

Write-Host ""
Write-Host "=== Jobify admin API tests ==="
Write-Host ""

$adminEmail = "admin-test-$(Get-Random)@jobify.test"
$adminPass = "AdminTest123!"
$userEmail = "user-test-$(Get-Random)@jobify.test"
$userPass = "UserTest123!"

$ErrorActionPreference = "Stop"

$reg = Invoke-RestMethod -Uri "$base/api/auth/register" -Method Post -ContentType "application/json" `
  -Body (@{ name = "Admin Tester"; email = $adminEmail; password = $adminPass } | ConvertTo-Json)

Push-Location (Join-Path $PSScriptRoot "..")
node scripts/promote-admin.js $adminEmail
Pop-Location

$login = Invoke-RestMethod -Uri "$base/api/auth/login" -Method Post -ContentType "application/json" `
  -Body (@{ email = $adminEmail; password = $adminPass } | ConvertTo-Json)
$headers = @{ Authorization = "Bearer $($login.token)" }

$stats = Invoke-RestMethod -Uri "$base/api/admin/stats" -Headers $headers
Write-Host "GET /api/admin/stats totalJobs=$($stats.totalJobs) PASS"

Invoke-RestMethod -Uri "$base/api/admin/jobs" -Headers $headers | Out-Null
Write-Host "GET /api/admin/jobs PASS"

Invoke-RestMethod -Uri "$base/api/admin/users" -Headers $headers | Out-Null
Write-Host "GET /api/admin/users PASS"

Invoke-RestMethod -Uri "$base/api/admin/scraper/run" -Method Post -Headers $headers | Out-Null
Write-Host "POST /api/admin/scraper/run PASS"

$reg2 = Invoke-RestMethod -Uri "$base/api/auth/register" -Method Post -ContentType "application/json" `
  -Body (@{ name = "Regular User"; email = $userEmail; password = $userPass } | ConvertTo-Json)
$userHeaders = @{ Authorization = "Bearer $($reg2.token)" }

$blocked = $false
try {
  Invoke-RestMethod -Uri "$base/api/admin/stats" -Headers $userHeaders | Out-Null
} catch {
  if ($_.Exception.Response.StatusCode.value__ -eq 403) { $blocked = $true }
}
if ($blocked) {
  Write-Host "Regular user blocked from /api/admin/stats PASS"
} else {
  throw "Expected 403 for regular user on admin stats"
}

Write-Host ""
Write-Host "All admin tests passed."
Write-Host ""
