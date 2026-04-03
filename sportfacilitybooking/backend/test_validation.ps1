$headers = @{ 
    "Content-Type" = "application/json" 
}

# Test 1: Invalid email and empty fields
Write-Host "=== TEST 1: Invalid email and empty fields ===" -ForegroundColor Green
$body1 = @{
    email = ""
    password = ""
    fullName = ""
    phone = ""
    role = $null
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri http://localhost:8081/api/auth/register `
        -Method Post -Headers $headers -Body $body1 -UseBasicParsing
    Write-Host "Status: $($response.StatusCode)" -ForegroundColor Green
    Write-Host $response.Content -ForegroundColor Green
} catch {
    Write-Host "Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Red
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $reader.ReadToEnd() | ConvertFrom-Json | ConvertTo-Json -Depth 10
}

Write-Host "`n=== TEST 2: Valid data ===" -ForegroundColor Green
$body2 = @{
    email = "newuser@test.com"
    password = "pass123"
    fullName = "New User"
    phone = "0912345678"
    role = "CUSTOMER"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri http://localhost:8081/api/auth/register `
        -Method Post -Headers $headers -Body $body2 -UseBasicParsing
    Write-Host "Status: $($response.StatusCode)" -ForegroundColor Green
    Write-Host $response.Content -ForegroundColor Green
} catch {
    Write-Host "Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Red
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $reader.ReadToEnd() | ConvertFrom-Json | ConvertTo-Json -Depth 10
}

Write-Host "`n=== TEST 3: Invalid facility creation (missing required fields) ===" -ForegroundColor Green
$body3 = @{
    name = ""
    address = ""
    district = ""
    city = ""
    phone = ""
    openTime = ""
    closeTime = ""
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8081/api/facilities?ownerId=1" `
        -Method Post -Headers $headers -Body $body3 -UseBasicParsing
    Write-Host "Status: $($response.StatusCode)" -ForegroundColor Green
    Write-Host $response.Content -ForegroundColor Green
} catch {
    Write-Host "Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Red
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $reader.ReadToEnd() | ConvertFrom-Json | ConvertTo-Json -Depth 10
}
