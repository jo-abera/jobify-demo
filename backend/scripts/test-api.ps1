$base = "http://localhost:5000"
$email = "testuser_$(Get-Date -Format 'yyyyMMddHHmmss')@jobify.test"
$password = "password123"
$results = @()

function Test-Step($name, $script) {
  try {
    $r = & $script
    $results += [PSCustomObject]@{ Test = $name; Status = "PASS"; Detail = $r }
    return $r
  } catch {
    $msg = $_.Exception.Message
    if ($_.ErrorDetails.Message) { $msg = $_.ErrorDetails.Message }
    $results += [PSCustomObject]@{ Test = $name; Status = "FAIL"; Detail = $msg }
    throw
  }
}

Write-Host "=== Jobify API tests ===" -ForegroundColor Cyan

Test-Step "GET /api/jobs/stats" {
  $r = Invoke-RestMethod -Uri "$base/api/jobs/stats" -Method Get
  "totalJobs=$($r.totalJobs)"
}

Test-Step "GET /api/jobs" {
  $r = Invoke-RestMethod -Uri "$base/api/jobs" -Method Get
  "$($r.Count) jobs"
}

$reg = Test-Step "POST /api/auth/register" {
  $body = @{ name = "Test User"; email = $email; password = $password } | ConvertTo-Json
  $r = Invoke-RestMethod -Uri "$base/api/auth/register" -Method Post -Body $body -ContentType "application/json"
  if (-not $r.token) { throw "No token in response" }
  if (-not $r.data.user.email) { throw "No user in response" }
  "token ok, user=$($r.data.user.email)"
  $r
}

$token = $reg.token

Test-Step "GET /api/auth/me" {
  $headers = @{ Authorization = "Bearer $token" }
  $r = Invoke-RestMethod -Uri "$base/api/auth/me" -Method Get -Headers $headers
  "user=$($r.data.user.email), role=$($r.data.user.role)"
}

$job = Test-Step "GET first job" {
  $jobs = Invoke-RestMethod -Uri "$base/api/jobs" -Method Get
  if ($jobs.Count -eq 0) { throw "No jobs - run npm run db:seed" }
  "jobId=$($jobs[0].id)"
  $jobs[0]
}

Test-Step "POST /api/tracker save job" {
  $headers = @{ Authorization = "Bearer $token" }
  $body = @{ jobId = $job.id } | ConvertTo-Json
  $r = Invoke-RestMethod -Uri "$base/api/tracker" -Method Post -Body $body -ContentType "application/json" -Headers $headers
  "savedJobId=$($r.id), status=$($r.status)"
  $r
}

$saved = Test-Step "GET /api/tracker" {
  $headers = @{ Authorization = "Bearer $token" }
  $r = Invoke-RestMethod -Uri "$base/api/tracker" -Method Get -Headers $headers
  "$($r.Count) saved"
  $r[0]
}

Test-Step "PATCH /api/tracker status" {
  $headers = @{ Authorization = "Bearer $token" }
  $body = @{ status = "applied" } | ConvertTo-Json
  $r = Invoke-RestMethod -Uri "$base/api/tracker/$($saved.id)" -Method Patch -Body $body -ContentType "application/json" -Headers $headers
  "status=$($r.status)"
}

Test-Step "POST /api/auth/login" {
  $body = @{ email = $email; password = $password } | ConvertTo-Json
  $r = Invoke-RestMethod -Uri "$base/api/auth/login" -Method Post -Body $body -ContentType "application/json"
  "login ok"
}

Test-Step "POST /api/auth/forgot-password" {
  $body = @{ email = $email } | ConvertTo-Json
  $r = Invoke-RestMethod -Uri "$base/api/auth/forgot-password" -Method Post -Body $body -ContentType "application/json"
  $r.message
}

Test-Step "GET /api/auth/me without token (401)" {
  try {
    Invoke-RestMethod -Uri "$base/api/auth/me" -Method Get -ErrorAction Stop
    throw "Expected 401"
  } catch {
    if ($_.Exception.Response.StatusCode.value__ -eq 401) { "401 as expected" }
    else { throw $_ }
  }
}

Write-Host "`n=== Summary ===" -ForegroundColor Cyan
$results | Format-Table -AutoSize
$fail = ($results | Where-Object { $_.Status -eq "FAIL" }).Count
if ($fail -gt 0) { exit 1 }
