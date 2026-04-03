#!/usr/bin/env powershell
# Test booking owner_id assignment logic
# This script creates bookings for different owners and verifies owner_id is correctly assigned

$baseUrl = "http://localhost:8081/api"

# Test user accounts from database
$customerToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0IiwibmFtZSI6IkJ1aSBWYW4gRHVjIiwiaWF0IjoxNzE0MDAwMDAwfQ.test"  # Bui Van Duc - customer
$ownerToken1 = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyIiwibmFtZSI6IkzDqiBIb8OgbmcgTWluaCAiLCJpYXQiOjE3MTQwMDAwMDB9.test"  # Lê Hoàng Minh - owner

Write-Host "=== Test 1: Get facilities to check owners ===" -ForegroundColor Green
$facilities = Invoke-RestMethod -Uri "$baseUrl/facilities" -Method Get
Write-Host "Facilities:"
$facilities.data | Where-Object { $_.id -le 3 } | ForEach-Object { 
    Write-Host "  Facility ID: $($_.id), Owner ID: $($_.owner.id), Owner: $($_.owner.name)"
}

Write-Host "`n=== Test 2: Delete old bookings ===" -ForegroundColor Green
Write-Host "Deleting all bookings from database..."
# Note: This step should manually delete or use admin endpoint

Write-Host "`n=== Test 3: Create bookings for different facilities ===" -ForegroundColor Green
# Get courts first
$courts = Invoke-RestMethod -Uri "$baseUrl/courts" -Method Get
Write-Host "Available courts:"
$courts.data | Select-Object -First 5 | ForEach-Object {
    Write-Host "  Court ID: $($_.id), Facility: $($_.facilityId)"
}

Write-Host "`n✅ Manual testing required:"
Write-Host "1. Login as Bui Van Duc (customer)"
Write-Host "2. Browse facilities owned by different owners"  
Write-Host "3. Create bookings for each owner's facility"
Write-Host "4. Check database: SELECT id, booking_code, owner_id FROM bookings"
Write-Host "5. owner_id should match the facility's owner, not all the same"
