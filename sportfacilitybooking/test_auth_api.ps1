# Test Authentication API

Write-Host "🧪 Testing Authentication API`n" -ForegroundColor Cyan

$API_URL = "http://localhost:8081"
$testEmail = "testuser_$(Get-Random)@gmail.com"
$testPassword = "password123"
$testFullName = "Test User $(Get-Random)"
$testPhone = "0123456789"

# Test 1: Register
Write-Host "1️⃣  Testing Register..." -ForegroundColor Yellow
try {
    $registerBody = @{
        email = $testEmail
        password = $testPassword
        fullName = $testFullName
        phone = $testPhone
    } | ConvertTo-Json

    $registerRes = Invoke-WebRequest -Uri "$API_URL/api/auth/register" `
        -Method POST `
        -ContentType "application/json" `
        -Body $registerBody `
        -UseBasicParsing

    $registerData = $registerRes.Content | ConvertFrom-Json
    
    if ($registerData.success) {
        Write-Host "✅ Register Success!" -ForegroundColor Green
        Write-Host "   Email: $($registerData.data.email)"
        Write-Host "   User ID: $($registerData.data.userId)"
        Write-Host "   Full Name: $($registerData.data.fullName)"
        Write-Host "   Token: $($registerData.data.token.Substring(0, 30))..." `n
        
        $token = $registerData.data.token
    } else {
        Write-Host "❌ Register Failed: $($registerData.message)" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "   Details: $($_.Exception.Response.Content)" -ForegroundColor Red
    exit 1
}

# Test 2: Login
Write-Host "2️⃣  Testing Login..." -ForegroundColor Yellow
try {
    $loginBody = @{
        email = $testEmail
        password = $testPassword
    } | ConvertTo-Json

    $loginRes = Invoke-WebRequest -Uri "$API_URL/api/auth/login" `
        -Method POST `
        -ContentType "application/json" `
        -Body $loginBody `
        -UseBasicParsing

    $loginData = $loginRes.Content | ConvertFrom-Json
    
    if ($loginData.success) {
        Write-Host "✅ Login Success!" -ForegroundColor Green
        Write-Host "   Email: $($loginData.data.email)"
        Write-Host "   User ID: $($loginData.data.userId)"
        Write-Host "   Token: $($loginData.data.token.Substring(0, 30))..." `n
        
        $token = $loginData.data.token
    } else {
        Write-Host "❌ Login Failed: $($loginData.message)" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# Test 3: Get Facilities with Token
Write-Host "3️⃣  Testing Get Facilities (Protected Endpoint)..." -ForegroundColor Yellow
try {
    $facilitiesRes = Invoke-WebRequest -Uri "$API_URL/api/facilities?page=0&size=5&search=" `
        -Method GET `
        -Headers @{
            "Authorization" = "Bearer $token"
            "Content-Type" = "application/json"
        } `
        -UseBasicParsing

    $facilitiesData = $facilitiesRes.Content | ConvertFrom-Json
    
    if ($facilitiesData.success) {
        Write-Host "✅ Get Facilities Success!" -ForegroundColor Green
        Write-Host "   Total Elements: $($facilitiesData.data.totalElements)"
        Write-Host "   Current Page: $($facilitiesData.data.currentPage)"
        Write-Host "   Total Pages: $($facilitiesData.data.totalPages)"
        Write-Host "   Items in Page: $($facilitiesData.data.content.Count)" `n
    } else {
        Write-Host "⚠️  Warning: $($facilitiesData.message)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "✅ All Tests Completed!" -ForegroundColor Green
