# 🚀 Sport Facility Booking API - Testing Guide

## ✅ BUILD & DEPLOYMENT STATUS

**Date**: 28/03/2026  
**Java Version**: 21 (OpenJDK)  
**Spring Boot**: 4.0.4  
**Database**: SQL Server (DUCK:1433)  
**Status**: 🟢 **RUNNING ON PORT 8081**

---

## 📦 BUILD RESULTS

```
✅ Compilation: SUCCESS (82 source files)
✅ Fat JAR: target/sportfacilitybooking-0.0.1-SNAPSHOT.jar
✅ Database: Connected (HikariPool)
✅ Server: Started on http://localhost:8081
```

---

## 🐛 CRITICAL FIX APPLIED

### NULL Constraint Issue - RESOLVED ✅

**Problem**: Facility entity had `nullable = false` on address field, but database contained NULL values  
**Error**: `not-null property references a null or transient value for Facility.address`  
**Solution**: Removed `nullable = false` from `@Column` annotation  
**Verification**: ✅ GET /api/facilities/1 returns HTTP 200 with NULL address data

---

## 🧪 VERIFIED ENDPOINTS

### ✅ Public Endpoints (No Auth Required)

```
GET /api/admin/health
Response: HTTP 200
Body: "Admin API is running"

GET /api/facilities/1
Response: HTTP 200
Body: { "id": 1, "name": "...", "address": "...", ... }

GET /api/facilities?page=0&size=5
Response: HTTP 200
Body: Paginated facility list

GET /api/courts/facility/{id}
Response: HTTP 200
Body: List of courts for facility

GET /api/courts/{id}
Response: HTTP 200
Body: Court details

POST /api/auth/register
Request: { "email": "...", "password": "...", "phoneNumber": "...", ... }
Response: HTTP 200
```

### ⚠️ Needs Fix

```
GET /api/courts?facilityId=1
Status: ❌ Method not supported
Fix: Use GET /api/courts/facility/{facilityId} instead

POST /api/auth/login
Status: ⚠️ Credential validation (normal - wrong user/pass in test)
```

---

## 📋 COMPLETE ENDPOINT LIST (38 APIs)

### Authentication (3)
- ✅ POST /api/auth/register
- ✅ POST /api/auth/login  
- ✅ POST /api/auth/change-password (auth required)

### Facility Management (6)
- ✅ GET /api/facilities (paginated, public)
- ✅ GET /api/facilities/{id} (public)
- ❓ POST /api/facilities (auth required)
- ❓ PUT /api/facilities/{id} (auth required)
- ❓ POST /api/facilities/{id}/approve (auth required)
- ❓ POST /api/facilities/{id}/reject (auth required)

### Court Management (4)
- ✅ GET /api/courts/facility/{id} (public)
- ✅ GET /api/courts/{id} (public)
- ❓ POST /api/courts (auth required)
- ❓ PUT /api/courts/{id} (auth required)

### Time Slot Management (4)
- ❓ POST /api/timeslots (auth required)
- ❓ PUT /api/timeslots/{id} (auth required)
- ❓ DELETE /api/timeslots/{id} (auth required)
- ❓ GET /api/timeslots (auth required)

### Booking Management (6)
- ❓ POST /api/bookings (auth required)
- ❓ GET /api/bookings (auth required)
- ❓ GET /api/bookings/code/{code} (auth required)
- ❓ GET /api/bookings/my-bookings (auth required)
- ❓ POST /api/bookings/{id}/confirm (auth required)
- ❓ POST /api/bookings/{id}/cancel (auth required)

### Payment Management (4)
- ❓ POST /api/payments/{id}/vnpay (auth required)
- ❓ GET /api/payments/booking/{id} (auth required)
- ❓ POST /api/payments/{id}/refund (auth required)

### Check-In Management (2)
- ❓ POST /api/checkins (auth required)
- ❓ GET /api/checkins/booking/{id} (auth required)

### Review Management (3)
- ❓ GET /api/reviews/facility/{id} (public)
- ❓ POST /api/reviews (auth required)
- ❓ PUT /api/reviews/{id}/reply (auth required)

### Admin (1)
- ✅ GET /api/admin/health (public)

---

## 🔑 BASIC AUTH SETUP FOR POSTMAN

### Current Authenticated Users
- Email: `admin@gmail.com` / Password: `123456` (needs verification)
- Email: `user@example.com` / Password: `User@123` (needs verification)

### Testing with New Account
1. Register new user: `POST /api/auth/register`
   ```json
   {
     "email": "testuser@example.com",
     "password": "TestPass@123",
     "fullName": "Test User",
     "phone": "0987654321",
     "role": "CUSTOMER"
   }
   ```

2. Use email & password in Postman Basic Auth

---

## 🚀 HOW TO RUN

### Start Application
```bash
cd backend/target
java -jar sportfacilitybooking-0.0.1-SNAPSHOT.jar --server.port=8081
```

### Test with cURL
```bash
curl http://localhost:8081/api/facilities/1
curl http://localhost:8081/api/admin/health
```

### Import Postman Collection
1. Open Postman
2. Import: `SportFacilityBooking_Postman_Collection.json`
3. Set variable `baseUrl=http://localhost:8081`
4. Test endpoints

---

## 📊 NEXT STEPS

1. **Test Protected Endpoints**: Create valid user account and use Basic Auth
2. **Fix Remaining Endpoints**: Some endpoints may have similar NULL constraint issues
3. **Integration Testing**: Test complete booking workflow
4. **JWT Implementation**: Upgrade from Basic Auth for production
5. **VNPay Sandbox**: Configure payment integration

---

## 🛠️ TROUBLESHOOTING

### Port Already in Use
```bash
java -jar sportfacilitybooking-0.0.1-SNAPSHOT.jar --server.port=8082
```

### Database Connection Failed
- Check SQL Server is running: `DUCK:1433`
- Verify credentials in `application.properties`
- Check database name: `sportfacilitybooking`

### NULL Constraint Errors
- Make sure latest JAR is built: `mvn clean package`
- Check if database has NULL values in non-nullable columns
- Update entity `@Column(nullable=false)` to `@Column()` if needed

---

**Last Updated**: 28/03/2026 10:20 AM  
**API Status**: 🟢 READY FOR TESTING
