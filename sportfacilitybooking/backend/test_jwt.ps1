$headers = @{ 
    "Content-Type" = "application/json" 
}

Write-Host "===== JWT AUTHENTICATION TEST =====" -ForegroundColor Cyan

# ========== TEST 1: REGISTER NEW USER ==========
Write-Host "`n[TEST 1] Register new user" -ForegroundColor Green
$registerBody = @{
    email = "jwttest@example.com"
    password = "password123"
    fullName = "JWT Test User"
    phone = "0912345678"
    role = "CUSTOMER"
} | ConvertTo-Json

try {
    $registerResponse = Invoke-WebRequest -Uri http://localhost:8081/api/auth/register `
        -Method Post -Headers $headers -Body $registerBody -UseBasicParsing
    
    $registerData = $registerResponse.Content | ConvertFrom-Json
    Write-Host "Status: $($registerResponse.StatusCode)" -ForegroundColor Green
    
    if ($registerData.success) {
        $token = $registerData.data.token
        $userId = $registerData.data.userId
        $email = $registerData.data.email
        
        Write-Host "✅ Registration successful" -ForegroundColor Green
        Write-Host "   User ID: $userId"
        Write-Host "   Email: $email"
        Write-Host "   Token: $($token.Substring(0, 20))..." -ForegroundColor Yellow
    } else {
        Write-Host "❌ Registration failed: $($registerData.message)" -ForegroundColor Red
        exit
    }
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    exit
}

# ========== TEST 2: LOGIN WITH CREDENTIALS ==========
Write-Host "`n[TEST 2] Login with email/password" -ForegroundColor Green
$loginBody = @{
    email = "jwttest@example.com"
    password = "password123"
} | ConvertTo-Json

try {
    $loginResponse = Invoke-WebRequest -Uri http://localhost:8081/api/auth/login `
        -Method Post -Headers $headers -Body $loginBody -UseBasicParsing
    
    $loginData = $loginResponse.Content | ConvertFrom-Json
    Write-Host "Status: $($loginResponse.StatusCode)" -ForegroundColor Green
    
    if ($loginData.success) {
        $loginToken = $loginData.data.token
        Write-Host "✅ Login successful" -ForegroundColor Green
        Write-Host "   Token: $($loginToken.Substring(0, 20))..." -ForegroundColor Yellow
    } else {
        Write-Host "❌ Login failed: $($loginData.message)" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}

# ========== TEST 3: ACCESS PROTECTED ENDPOINT WITHOUT TOKEN ==========
Write-Host "`n[TEST 3] Access protected endpoint WITHOUT token" -ForegroundColor Green
try {
    $noTokenResponse = Invoke-WebRequest -Uri "http://localhost:8081/api/facilities?ownerId=1" `
        -Method Post -Headers $headers -Body '{}' -UseBasicParsing
    Write-Host "Status: $($noTokenResponse.StatusCode)" -ForegroundColor Yellow
} catch {
    $statusCode = $_.Exception.Response.StatusCode
    Write-Host "❌ Status: $statusCode (Expected 401 - Unauthorized)" -ForegroundColor Green
}

# ========== TEST 4: ACCESS PROTECTED ENDPOINT WITH VALID TOKEN ==========
Write-Host "`n[TEST 4] Access protected endpoint WITH valid token" -ForegroundColor Green
$authHeaders = @{ 
    "Content-Type" = "application/json"
    "Authorization" = "Bearer $token"
}

try {
    # Try to create a facility (needs authentication)
    $facilityBody = @{
        name = "Test Court"
        address = "123 Street"
        district = "District 1"
        city = "HCM"
        phone = "0123456789"
        openTime = "06:00"
        closeTime = "22:00"
        commissionRate = 0.1
        cancelBeforeHours = 2
        autoConfirm = $true
    } | ConvertTo-Json
    
    $protectedResponse = Invoke-WebRequest -Uri "http://localhost:8081/api/facilities?ownerId=1" `
        -Method Post -Headers $authHeaders -Body $facilityBody -UseBasicParsing
    
    $protectedData = $protectedResponse.Content | ConvertFrom-Json
    Write-Host "Status: $($protectedResponse.StatusCode)" -ForegroundColor Green
    
    if ($protectedData.success) {
        Write-Host "✅ Protected endpoint accessible with JWT token" -ForegroundColor Green
        Write-Host "   Facility ID: $($protectedData.data.id)" -ForegroundColor Cyan
    } else {
        Write-Host "⚠️  Response: $($protectedData.message)" -ForegroundColor Yellow
    }
} catch {
    $statusCode = $_.Exception.Response.StatusCode
    Write-Host "Status: $statusCode" -ForegroundColor Yellow
}

# ========== TEST 5: ACCESS PUBLIC ENDPOINT WITH TOKEN ==========
Write-Host "`n[TEST 5] Access PUBLIC endpoint WITH token (should work)" -ForegroundColor Green
try {
    $publicResponse = Invoke-WebRequest -Uri "http://localhost:8081/api/facilities" `
        -Method Get -Headers $authHeaders -UseBasicParsing
    
    $publicData = $publicResponse.Content | ConvertFrom-Json
    Write-Host "Status: $($publicResponse.StatusCode)" -ForegroundColor Green
    Write-Host "✅ Public endpoint accessible with token" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}

# ========== TEST 6: INVALID TOKEN ==========
Write-Host "`n[TEST 6] Access protected endpoint with INVALID token" -ForegroundColor Green
$invalidAuthHeaders = @{ 
    "Content-Type" = "application/json"
    "Authorization" = "Bearer invalid.token.here"
}

try {
    $invalidResponse = Invoke-WebRequest -Uri "http://localhost:8081/api/facilities?ownerId=1" `
        -Method Post -Headers $invalidAuthHeaders -Body '{}' -UseBasicParsing
    Write-Host "Status: $($invalidResponse.StatusCode)" -ForegroundColor Yellow
} catch {
    $statusCode = $_.Exception.Response.StatusCode
    Write-Host "Status: $statusCode (Expected 401 - Unauthorized)" -ForegroundColor Green
}

Write-Host "`n===== TEST COMPLETED =====" -ForegroundColor Cyan
