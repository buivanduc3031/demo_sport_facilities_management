# 📋 SPORTS FACILITY BOOKING SYSTEM - IMPLEMENTATION PLAN

**Project**: Đặt Sân Thể Thao Trực Tuyến  
**Technology Stack**: Spring Boot 3.x, React 18, SQL Server, VNPay  
**Database**: Local SQL Server (DUCK server, Database: sportfacilitybooking)  
**Timeline**: 8 weeks  
**Team Focus**: Backend (Spring Boot) + Testing/QA

---

## 📊 PROJECT OVERVIEW

### Key Numbers
- **12 Database Tables**
- **14 Use Cases (UC-01 → UC-14)**
- **38 REST APIs** (11 groups)
- **48 Test Cases** (TC-001 → TC-048)
- **3 User Roles**: CUSTOMER, OWNER, ADMIN
- **7 Booking Status**: PENDING_PAYMENT, PENDING_CONFIRM, CONFIRMED, CHECKED_IN, COMPLETED, CANCELLED, REJECTED

### Core Business Flow
```
Customer Search → Select Facility → Choose Court & TimeSlot 
  → Create Booking → Pay Deposit via VNPay 
  → Owner Confirms (manual/auto) 
  → Customer Arrives → Check-in 
  → Review Facility
```

---

## 🎯 PHASE 1: DATABASE & JPA ENTITIES (Week 1-2)

### Phase 1.1: Database Schema & Migrations
**Objective**: Create SQL Server schema with 12 tables and test data

**Tasks**:
1. Create `database/migrations/V1__create_schema.sql`
   - `users` table (id, full_name, email, password_hash, phone, role, is_active, avatar_url, created_at, updated_at)
   - `sport_types` table (id, name, description, icon_url, is_active, created_at)
   - `facilities` table (id, owner_id, name, address, district, city, latitude, longitude, phone, description, open_time, close_time, status, commission_rate, cancel_before_hours, auto_confirm, avg_rating, total_reviews, cover_image_url, created_at, updated_at)
   - `facility_images` table (id, facility_id, image_url, is_primary, sort_order, created_at)
   - `courts` table (id, facility_id, sport_type_id, name, description, surface_type, is_indoor, is_active, created_at)
   - `time_slots` table (id, court_id, day_of_week, start_time, end_time, price, deposit_rate, is_active)
   - `bookings` table (id, booking_code, customer_id, court_id, time_slot_id, booking_date, start_time, end_time, total_price, deposit_amount, commission_amount, status, note, cancelled_at, cancel_reason, created_at, updated_at)
   - `payments` table (id, booking_id, vnpay_txn_ref, vnpay_txn_no, amount, payment_type, status, payment_method, bank_code, paid_at, created_at)
   - `check_ins` table (id, booking_id, checked_by, checked_in_at, note)
   - `reviews` table (id, booking_id, customer_id, facility_id, rating, comment, owner_reply, is_visible, created_at, updated_at)
   - `facility_approval_logs` table (id, facility_id, admin_id, action, reason, created_at)
   - `notifications` table (id, user_id, type, title, message, ref_id, ref_type, is_read, created_at)

2. Add Foreign Keys:
   - facilities.owner_id → users.id
   - courts.facility_id → facilities.id
   - courts.sport_type_id → sport_types.id
   - time_slots.court_id → courts.id
   - bookings.customer_id → users.id
   - bookings.court_id → courts.id
   - bookings.time_slot_id → time_slots.id
   - payments.booking_id → bookings.id
   - check_ins.booking_id → bookings.id (UNIQUE)
   - check_ins.checked_by → users.id
   - reviews.booking_id → bookings.id (UNIQUE)
   - reviews.customer_id → users.id
   - reviews.facility_id → facilities.id
   - facility_approval_logs.facility_id → facilities.id
   - facility_approval_logs.admin_id → users.id
   - notifications.user_id → users.id
   - facility_images.facility_id → facilities.id

3. Add Constraints:
   - UNIQUE(users.email)
   - UNIQUE(bookings.booking_code)
   - UNIQUE(reviews.booking_id)
   - UNIQUE(check_ins.booking_id)
   - Prevent double booking: (court_id, booking_date, time_slot_id) for CONFIRMED/CHECKED_IN/PENDING_CONFIRM

4. Create `database/migrations/V2__seed_test_data.sql`
   - 5 users (1 ADMIN, 2 OWNER, 2 CUSTOMER)
   - 7 sport types
   - 4 facilities (3 APPROVED, 1 PENDING)
   - 5 courts
   - 6 time slots
   - 5 bookings (various statuses)
   - Test payments & reviews

**Deliverable**: 
- ✅ `V1__create_schema.sql`
- ✅ `V2__seed_test_data.sql`
- ✅ Tables visible in SSMS on DUCK server

**Verification**:
```sql
USE sportfacilitybooking;
SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE='BASE TABLE';
-- Should return 12 tables
```

---

### Phase 1.2: JPA Entities & Mappers

**Objective**: Create 12 JPA entity classes with relationships

**Tasks**:

1. **Create Entity Classes** in `backend/src/main/java/group6/it/ou/sportfacilitybooking/entity/`:
   - `User.java` (with @Enumerated for Role)
   - `SportType.java`
   - `Facility.java` (bidirectional @OneToMany to Court, FacilityImage)
   - `FacilityImage.java` (@ManyToOne to Facility)
   - `Court.java` (@ManyToOne to Facility & SportType, @OneToMany to TimeSlot)
   - `TimeSlot.java` (@ManyToOne to Court)
   - `Booking.java` (complex relationships to Customer, Court, TimeSlot, @OneToMany to Payment, CheckIn, Review)
   - `Payment.java` (@ManyToOne to Booking)
   - `CheckIn.java` (@ManyToOne to Booking & User)
   - `Review.java` (@ManyToOne to Booking, Customer, Facility)
   - `FacilityApprovalLog.java` (@ManyToOne to Facility & Admin)
   - `Notification.java` (@ManyToOne to User)

2. **Entity Features**:
   - Use `@Id @GeneratedValue(strategy = GenerationType.IDENTITY)` for auto-increment
   - Add `@Temporal(TemporalType.TIMESTAMP)` for createdAt, updatedAt
   - Use `@Column(nullable = false, unique = true)` for constraints
   - Add `@Enumerated(EnumType.STRING)` for role, status enums
   - Configure `@ManyToOne(fetch = FetchType.LAZY)` to prevent N+1 queries
   - Use `cascade = CascadeType.REMOVE` where appropriate
   - Implement `equals()` & `hashCode()` for entity relationships

3. **Create Enum Classes**:
   - `UserRole.java`: CUSTOMER, OWNER, ADMIN
   - `FacilityStatus.java`: PENDING, APPROVED, REJECTED, SUSPENDED
   - `BookingStatus.java`: PENDING_PAYMENT, PENDING_CONFIRM, CONFIRMED, CHECKED_IN, COMPLETED, CANCELLED, REJECTED
   - `PaymentStatus.java`: PENDING, SUCCESS, FAILED, REFUNDED
   - `PaymentType.java`: DEPOSIT, REFUND
   - `NotificationType.java`: BOOKING_CREATED, BOOKING_CONFIRMED, BOOKING_CANCELLED, CHECK_IN, REVIEW_REPLY, FACILITY_APPROVED

4. **Create DTOs** in `backend/src/main/java/group6/it/ou/sportfacilitybooking/dto/`:
   - `UserDTO.java`, `UserRegistrationRequest.java`, `UserLoginRequest.java`, `UserLoginResponse.java`
   - `SportTypeDTO.java`
   - `FacilityDTO.java`, `FacilityCreateRequest.java`, `FacilityUpdateRequest.java`
   - `FacilityImageDTO.java`
   - `CourtDTO.java`, `CourtCreateRequest.java`
   - `TimeSlotDTO.java`, `TimeSlotCreateRequest.java`
   - `BookingDTO.java`, `BookingCreateRequest.java`, `BookingResponse.java`
   - `PaymentDTO.java`
   - `ReviewDTO.java`, `ReviewCreateRequest.java`
   - `NotificationDTO.java`
   - Generic `ApiResponse.java` (success, data, message, timestamp)

5. **Create Mappers** (Manual or MapStruct):
   - `UserMapper.java`
   - `FacilityMapper.java`
   - `CourtMapper.java`
   - `BookingMapper.java`
   - `etc.`

**Deliverable**:
- ✅ 12 Entity classes with relationships
- ✅ 6 Enum classes
- ✅ 15+ DTO classes
- ✅ Mapper classes
- ✅ Compile without errors: `mvn clean compile`

**Verification**:
```bash
cd backend
mvn clean compile
# Should succeed with no compilation errors
```

---

## 🔧 PHASE 2: REPOSITORY LAYER (Week 2)

### Objective: Create Spring Data JPA Repository interfaces with custom queries

**Tasks**:

1. **Create Repository Interfaces** in `backend/src/main/java/group6/it/ou/sportfacilitybooking/repository/`:
   ```java
   @Repository
   public interface UserRepository extends JpaRepository<User, Long> {
       Optional<User> findByEmail(String email);
       List<User> findByRole(UserRole role);
   }
   
   public interface BookingRepository extends JpaRepository<Booking, Long> {
       // Check for conflicts: same court, date, time slot with CONFIRMED/PENDING_CONFIRM
       @Query("SELECT COUNT(b) FROM Booking b WHERE b.court.id = :courtId " +
              "AND b.bookingDate = :date AND b.timeSlot.id = :slotId " +
              "AND b.status IN ('CONFIRMED', 'PENDING_CONFIRM', 'CHECKED_IN')")
       long countConflictingBookings(Long courtId, LocalDate date, Long slotId);
       
       List<Booking> findByCustomerId(Long customerId);
       List<Booking> findByCourtFacilityIdAndBookingDateBetween(Long facilityId, LocalDate start, LocalDate end);
   }
   
   public interface FacilityRepository extends JpaRepository<Facility, Long> {
       List<Facility> findByStatusAndDistrictContaining(FacilityStatus status, String district);
       List<Facility> findByStatus(FacilityStatus status);
       List<Facility> findByOwnerId(Long ownerId);
   }
   
   public interface TimeSlotRepository extends JpaRepository<TimeSlot, Long> {
       List<TimeSlot> findByCourtId(Long courtId);
       // Check overlap
       @Query("SELECT t FROM TimeSlot t WHERE t.court.id = :courtId " +
              "AND ((t.startTime < :endTime AND t.endTime > :startTime))")
       List<TimeSlot> findOverlappingSlots(Long courtId, LocalTime startTime, LocalTime endTime);
   }
   
   public interface PaymentRepository extends JpaRepository<Payment, Long> {
       Optional<Payment> findByVnpayTxnRef(String txnRef);
       List<Payment> findByBookingId(Long bookingId);
       List<Payment> findByStatusAndCreatedAtBetween(PaymentStatus status, LocalDateTime start, LocalDateTime end);
   }
   
   // Similar for others: CourtRepository, ReviewRepository, etc.
   ```

2. **Add Custom Queries** for complex searches:
   - Facility search by district, city, sport type
   - Booking availability calculation
   - Commission reports
   - etc.

3. **Pagination & Sorting**:
   - Use `Page<T> findAll(Pageable pageable)`
   - Default: page size 10, sort by created_at DESC

**Deliverable**:
- ✅ 12 Repository interfaces with custom queries
- ✅ Compile & test repository layer

**Verification**:
```bash
mvn clean compile
# No errors in repository layer
```

---

## 🧠 PHASE 3: SERVICE LAYER - BUSINESS LOGIC (Week 2-4)

### Objective: Implement 8 core services with complex business logic

**Tasks**:

1. **AuthService.java** - Authentication & Authorization
   ```java
   @Service
   @Transactional
   public class AuthService {
       - registerCustomer(UserRegistrationRequest)
       - registerOwner(UserRegistrationRequest)
       - login(email, password) → JWT Token
       - validateToken(token) → boolean
       - getCurrentUser(token) → User
   }
   ```

2. **FacilityService.java** - Facility Management
   ```java
   @Service
   @Transactional
   public class FacilityService {
       - searchFacilities(district, city, sportType, page) → Page<FacilityDTO>
       - getFacilityDetail(id) → FacilityDTO
       - createFacility(request, ownerId) → FacilityDTO (status=PENDING)
       - updateFacility(id, request, ownerId) → FacilityDTO (check ownership)
       - approveFacility(id, adminId) → update status to APPROVED, log approval
       - rejectFacility(id, reason, adminId)
       - suspendFacility(id, reason, adminId)
   }
   ```

3. **BookingService.java** - CORE LOGIC (Most Complex)
   ```java
   @Service
   @Transactional
   public class BookingService {
       - createBooking(request, customerId):
         * Validate: facility APPROVED, court active, slot available
         * Check conflict: no existing CONFIRMED/CHECKED_IN on same court/date/time
         * Calculate: total_price, deposit_amount (price × deposit_rate%)
         * Calculate: commission_amount (total_price × commission_rate%)
         * Create booking status=PENDING_PAYMENT
         * Generate unique booking_code (SB-YYYYMMDD-XXXXX)
         * Return vnpayUrl
       
       - confirmBooking(bookingId, ownerId):
         * Validate: booking status=PENDING_CONFIRM, ownership
         * Update status=CONFIRMED
         * Send notification to customer
         
       - rejectBooking(bookingId, reason, ownerId):
         * Validate: booking status=PENDING_CONFIRM, ownership
         * Update status=REJECTED
         * Initiate automatic refund via PaymentService
       
       - cancelBooking(bookingId, customerId):
         * Validate: booking status=CONFIRMED, ownership
         * Check cancellation window: 
           - If (bookingDate - now) >= cancel_before_hours → full refund
           - Else → no refund
         * Update status=CANCELLED
         * Create refund payment record
       
       - getBookingDetail(id)
       - getMyBookings(customerId, page)
       - getBookingsByFacility(facilityId, ownerId, page)
   }
   ```

4. **PaymentService.java** - VNPay Integration
   ```java
   @Service
   @Transactional
   public class PaymentService {
       - generateVnpayUrl(bookingId, returnUrl):
         * Create transaction reference = booking_code
         * Calculate amount = deposit_amount × 100 (VNPay format)
         * Generate payment URL with HMAC signature
         
       - processIpnCallback(params):
         * Extract vnp_TransactionNo, vnp_ResponseCode, vnp_SignValue
         * Verify HMAC-SHA512 signature
         * If valid & response=00:
           - Find booking by transaction reference
           - Update payment status=SUCCESS
           - Update booking status:
             * If facility.auto_confirm=1 → CONFIRMED
             * Else → PENDING_CONFIRM
           - Send notifications
         * If invalid → return error, don't update
       
       - initiateRefund(paymentId, refundAmount):
         * Call VNPay refund API
         * Create new payment record (type=REFUND, status=PENDING)
         * Update when refund confirms
   }
   ```

5. **TimeSlotService.java** - Time Configuration
   ```java
   @Service
   @Transactional
   public class TimeSlotService {
       - createTimeSlot(request, courtId, ownerId):
         * Validate: ownership of court's facility
         * Check overlap: no existing slots with same time range
         * Create time slot
       
       - updateTimeSlot(id, request, ownerId)
       - getCourtTimeSlots(courtId) → List<TimeSlotDTO>
       - getAvailableSlots(courtId, date):
         * Fetch all time slots for court
         * Cross-check with bookings on that date
         * Return AVAILABLE vs BOOKED status for each slot
   }
   ```

6. **CheckInService.java** - Check-in Management
   ```java
   @Service
   @Transactional
   public class CheckInService {
       - checkIn(bookingId, ownerId, note):
         * Validate: booking status=CONFIRMED, ownership
         * Create CheckIn record (checked_in_at=now)
         * Update booking status=CHECKED_IN
         * Send notification to customer
       
       - scheduleAutoCompletion():
         * Scheduled job @Scheduled(cron="0 * * * * *")
         * Find all bookings with status=CHECKED_IN where endTime has passed
         * Update status=COMPLETED
   }
   ```

7. **ReviewService.java** - Review Management
   ```java
   @Service
   @Transactional
   public class ReviewService {
       - createReview(request, bookingId, customerId):
         * Validate: booking status=COMPLETED, ownership, no duplicate review
         * Create review (validate rating 1-5)
         * Recalculate facility avg_rating = AVG(rating) of all reviews
         * Update facility total_reviews count
       
       - authorReply(reviewId, reply, ownerId):
         * Validate: ownership, review exists
         * Update owner_reply field
   }
   ```

8. **AdminService.java** - Admin Operations
   ```java
   @Service
   @Transactional
   public class AdminService {
       - getFacilitiesPending() → Page<FacilityDTO>
       - getOwnersForManagement() → Page<UserDTO>
       - lockOwner(ownerId, adminId) → set is_active=0
       - unlockOwner(ownerId, adminId)
       - getCommissionReport(startDate, endDate):
         * Query: SELECT SUM(commission_amount) FROM bookings 
           WHERE status IN ('CONFIRMED','COMPLETED','CHECKED_IN')
           AND created_at BETWEEN startDate AND endDate
         * GROUP BY facility_id
         * Return commission breakdown per facility
   }
   ```

**Service Principles**:
- Each method handles ONE responsibility
- Use `@Transactional` for atomic operations
- Throw custom exceptions: `BookingConflictException`, `UnauthorizedException`, etc.
- Log all important decisions
- Validate inputs & business rules early

**Deliverable**:
- ✅ 8 Service classes with full business logic
- ✅ Custom exceptions created
- ✅ All business rules (BR-01 to BR-10) implemented
- ✅ Unit tests can be written

---

## 🌐 PHASE 4: REST CONTROLLERS & APIS (Week 3-5)

### Objective: Implement 11 controllers for 38 REST APIs

**Tasks**:

1. **AuthController.java** (4 APIs)
   ```
   POST   /api/auth/register          → Register new account
   POST   /api/auth/login             → Login & get JWT token
   GET    /api/auth/profile           → Get current user profile
   PUT    /api/auth/profile           → Update profile
   ```

2. **SportTypeController.java** (3 APIs)
   ```
   GET    /api/sport-types            → List all sport types (Public)
   POST   /api/sport-types            → Create sport type (Admin only)
   PUT    /api/sport-types/{id}       → Update sport type (Admin only)
   ```

3. **FacilityController.java** (5 APIs)
   ```
   GET    /api/facilities?district=X&sportType=Y   → Search facilities (Public)
   GET    /api/facilities/{id}                      → Get facility detail (Public)
   POST   /api/facilities                           → Create facility (Owner)
   PUT    /api/facilities/{id}                      → Update facility (Owner)
   PATCH  /api/facilities/{id}/status               → Approve/Reject/Suspend (Admin)
   ```

4. **CourtController.java** (3 APIs)
   ```
   GET    /api/facilities/{facilityId}/courts      → List courts (Public)
   POST   /api/facilities/{facilityId}/courts      → Create court (Owner)
   PUT    /api/courts/{id}                         → Update court (Owner)
   ```

5. **TimeSlotController.java** (3 APIs)
   ```
   GET    /api/courts/{courtId}/time-slots         → List time slots (Public)
   POST   /api/courts/{courtId}/time-slots         → Create time slot (Owner)
   PUT    /api/time-slots/{id}                     → Update time slot (Owner)
   ```

6. **AvailabilityController.java** (1 API)
   ```
   GET    /api/courts/{courtId}/availability?date=YYYY-MM-DD  → Get availability (Public)
   ```

7. **BookingController.java** (8 APIs)
   ```
   POST   /api/bookings                            → Create booking (Customer)
   GET    /api/bookings/my                         → My bookings (Customer)
   GET    /api/bookings/{id}                       → Booking detail (Customer/Owner/Admin)
   PATCH  /api/bookings/{id}/cancel                → Cancel booking (Customer)
   PATCH  /api/bookings/{id}/confirm               → Confirm booking (Owner)
   PATCH  /api/bookings/{id}/reject                → Reject booking (Owner)
   POST   /api/bookings/{id}/checkin               → Check-in (Owner)
   GET    /api/facilities/{facilityId}/bookings   → Facility bookings (Owner)
   ```

8. **PaymentController.java** (2 APIs)
   ```
   GET    /api/payments/vnpay/return?vnp_*        → VNPay return (all users)
   POST   /api/payments/vnpay/ipn                 → VNPay IPN callback (all users)
   ```

9. **ReviewController.java** (3 APIs)
   ```
   POST   /api/reviews                             → Create review (Customer)
   GET    /api/facilities/{facilityId}/reviews    → List reviews (Public)
   PATCH  /api/reviews/{id}/reply                 → Reply to review (Owner)
   ```

10. **AdminController.java** (4 APIs)
    ```
    GET    /api/admin/facilities                   → Facilities pending approval (Admin)
    GET    /api/admin/owners                       → List all owners (Admin)
    PATCH  /api/admin/users/{id}/status            → Lock/unlock user (Admin)
    GET    /api/admin/reports/commission           → Commission report (Admin)
    ```

11. **NotificationController.java** (2 APIs)
    ```
    GET    /api/notifications                      → List notifications (Authenticated)
    PATCH  /api/notifications/{id}/read            → Mark as read (Authenticated)
    ```

12. **HealthController.java** (1 API)
    ```
    GET    /api/health                             → Health check (Public)
    ```

**Controller Features**:
- Use `@RestController` & `@RequestMapping`
- Add `@Validated` for request validation
- Implement global `@ExceptionHandler` in `GlobalExceptionHandler.java`
- Add `@PreAuthorize` for role-based access control
- Return `ApiResponse<T>` wrapper for all responses
- Add request logging via `@Aspect` or filter
- Proper HTTP status codes (200, 201, 204, 400, 401, 403, 404, 409, 500)

**Response Format**:
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful",
  "timestamp": "2026-03-27T10:30:00Z"
}
```

**Error Response Format**:
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "BOOKING_CONFLICT",
    "message": "Khung giờ đã được đặt",
    "details": {...}
  },
  "timestamp": "2026-03-27T10:30:00Z"
}
```

**Deliverable**:
- ✅ 11 Controller classes
- ✅ 38 API endpoints implemented
- ✅ Global exception handler
- ✅ ApiResponse wrapper
- ✅ Request validation
- ✅ Run server: `mvn spring-boot:run`
- ✅ Test one endpoint with Postman (e.g., GET /api/health)

---

## 🔐 PHASE 5: SECURITY & JWT AUTHENTICATION (Week 4-5)

### Objective: Implement JWT authentication & Spring Security

**Tasks**:

1. **JWT Configuration** in `SecurityConfig.java`:
   ```yaml
   # application.properties
   jwt.secret=your-very-secret-key-at-least-32-characters-long-please
   jwt.expiration=86400000  # 24 hours in milliseconds
   jwt.refresh-expiration=604800000  # 7 days
   ```

2. **JWT Provider.java**:
   ```java
   - generateToken(userId, email, role) → JWT token
   - getClaimsFromToken(token) → extract userId, email, role
   - validateToken(token) → boolean
   - getExpirationDateFromToken(token) → Date
   ```

3. **JWT AuthenticationFilter.java**:
   ```java
   - Extract token from Authorization header
   - Validate token
   - Set SecurityContext with Authentication
   - Pass to next filter
   ```

4. **Spring Security Configuration**:
   ```java
   @Configuration
   @EnableWebSecurity
   @EnableGlobalMethodSecurity(prePostEnabled = true)
   public class SecurityConfig {
       - Configure cors()
       - Configure csrf().disable()
       - Add JWT filter
       - Configure access control:
         * /api/auth/** → PERMIT_ALL
         * /api/health → PERMIT_ALL
         * /api/sport-types → PERMIT_ALL
         * /api/facilities → PERMIT_ALL (but filtered by status)
         * /api/facilities/{id} → PERMIT_ALL
         * /api/**/* → REQUIRE_AUTHENTICATION
   }
   ```

5. **Password Encryption** (Already included in Spring Security):
   ```java
   - Use PasswordEncoder (BCrypt) bean
   - Encode password during registration
   - Match password during login
   ```

6. **Custom Annotations**:
   ```java
   @CurrentUser → Extract current user from JWT
   @RequireRole(admin) → Custom role checker
   ```

**Deliverable**:
- ✅ JWT provider & filter
- ✅ Spring Security config
- ✅ Password encryption enabled
- ✅ Test: Register → Login → Get token → Call protected API

---

## 💳 PHASE 6: VNPAY INTEGRATION (Week 5)

### Objective: Complete VNPay payment flow

**Tasks**:

1. **VNPay Configuration** in `application.properties`:
   ```properties
   vnpay.merchant-id=YOUR_MERCHANT_ID
   vnpay.secret-key=YOUR_SECRET_KEY
   vnpay.url.pay=https://sandbox.vnpayment.vn/paymentv2/vpcpay.html
   vnpay.url.return=http://localhost:8080/api/payments/vnpay/return
   vnpay.url.ipn=http://localhost:8080/api/payments/vnpay/ipn
   vnpay.timeout=15
   ```

2. **VNPayUtil.java** - Utility class:
   ```java
   - buildPaymentUrl(params, amount, txnRef) → VNPay URL
   - signHmacSHA512(key, input) → HMAC signature
   - verifyHmacSHA512(signature, input, key) → boolean
   - formatAmount(amount) → amount × 100
   ```

3. **PaymentController - Return Handler**:
   ```java
   GET /api/payments/vnpay/return?vnp_*
   - Extract vnp_TxnRef, vnp_ResponseCode, vnp_SignValue
   - Verify signature
   - Update payment & booking status
   - Redirect to frontend success/error page
   ```

4. **PaymentController - IPN Handler**:
   ```java
   POST /api/payments/vnpay/ipn
   - Extract parameters from request body
   - Verify signature
   - Check for duplicate via vnp_TxnRef (idempotent)
   - Update payment & booking
   - Return RspCode 00 (success) to VNPay
   ```

5. **Refund Process**:
   ```java
   - Call VNPay refund API: POST with transaction reference
   - Wait for async response or check status periodically
   - Update payment record with refund status
   ```

6. **VNPay Test Data**:
   - Sandbox merchant account setup
   - Test card numbers provided by VNPay
   - Manual testing flow documented

**Deliverable**:
- ✅ VNPay configuration
- ✅ HMAC verification working
- ✅ Test payment flow in Postman
- ✅ IPN callback handler functional
- ✅ Refund process documented

---

## ✅ PHASE 7: UNIT TESTING (Week 5-6)

### Objective: Write 48 JUnit tests with ≥70% code coverage

**Tasks**:

1. **Setup Testing Dependencies**:
   ```xml
   <dependency>
       <groupId>org.springframework.boot</groupId>
       <artifactId>spring-boot-starter-test</artifactId>
       <scope>test</scope>
   </dependency>
   <dependency>
       <groupId>org.mockito</groupId>
       <artifactId>mockito-core</artifactId>
       <scope>test</scope>
   </dependency>
   <dependency>
       <groupId>org.jacoco</groupId>
       <artifactId>jacoco-maven-plugin</artifactId>
   </dependency>
   ```

2. **Test Structure** (AAA Pattern):
   ```java
   @ExtendWith(MockitoExtension.class)
   class BookingServiceTest {
       @Mock private BookingRepository bookingRepo;
       @Mock private PaymentService paymentService;
       @InjectMocks private BookingService bookingService;
       
       @Test
       void createBooking_whenSlotAvailable_shouldReturnPendingBooking() {
           // ARRANGE
           BookingRequest req = new BookingRequest(...);
           when(bookingRepo.countConflictingBookings(...)).thenReturn(0L);
           when(bookingRepo.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
           
           // ACT
           BookingResponse result = bookingService.createBooking(req, customerId);
           
           // ASSERT
           assertEquals(BookingStatus.PENDING_PAYMENT, result.getStatus());
           assertNotNull(result.getVnpayUrl());
           verify(bookingRepo, times(1)).save(any());
       }
   }
   ```

3. **Priority Service Test Classes** (Sorted by complexity & importance):

   a) **BookingServiceTest** (12 test methods)
   - createBooking_success
   - createBooking_whenConflict_throwsException
   - createBooking_calculatesCommissionCorrectly
   - cancelBooking_beforeDeadline_returnsFullRefund
   - cancelBooking_afterDeadline_returnsNoRefund
   - confirmBooking_updateStatusCorrectly
   - rejectBooking_initiatesRefund
   - etc.

   b) **PaymentServiceTest** (8 test methods)
   - processIpnCallback_validSignature_updatesBooking
   - processIpnCallback_invalidSignature_throwsException
   - processIpnCallback_idempotent_secondCallIgnored
   - calculateDeposit_correctPercentage
   - etc.

   c) **FacilityServiceTest** (6 test methods)
   - searchFacilities_byDistrict_returnFiltered
   - searchFacilities_noResults_returnEmpty
   - approveFacility_onlyAdmin_succeeds
   - approveFacility_nonAdmin_throwsForbidden
   - etc.

   d) **AuthServiceTest** (4 test methods)
   - register_uniqueEmail_succeeds
   - register_duplicateEmail_throwsConflict
   - login_correctPassword_returnsToken
   - login_wrongPassword_throwsUnauthorized

   e) **TimeSlotServiceTest** (4 test methods)
   - createTimeSlot_noOverlap_succeeds
   - createTimeSlot_withOverlap_throwsConflict
   - getAvailability_correctlyMarksSlots

   f) **ReviewServiceTest** (3 test methods)
   - createReview_onlyCompletedBooking_succeeds
   - createReview_duplicate_throwsConflict
   - updateAvgRating_afterReview

   g) **CheckInServiceTest** (2 test methods)
   - checkIn_confirmedBooking_succeeds
   - checkIn_notConfirmed_throwsException

   h) **AdminServiceTest** (3 test methods)
   - lockOwner_succeeds
   - getCommissionReport_calculatesCorrectly

4. **Code Coverage Configuration** (`pom.xml`):
   ```xml
   <plugin>
       <groupId>org.jacoco</groupId>
       <artifactId>jacoco-maven-plugin</artifactId>
       <version>0.8.8</version>
       <executions>
           <execution>
               <goals>
                   <goal>prepare-agent</goal>
               </goals>
           </execution>
           <execution>
               <id>report</id>
               <phase>test</phase>
               <goals>
                   <goal>report</goal>
               </goals>
           </execution>
       </executions>
   </plugin>
   ```

5. **Test Data Factory**:
   ```java
   class TestDataFactory {
       public static User createCustomer() { ... }
       public static Facility createApprovedFacility(User owner) { ... }
       public static Booking createPendingBooking(User customer, Court court) { ... }
       // etc.
   }
   ```

6. **Run Tests & Generate Report**:
   ```bash
   mvn clean test
   # Coverage report: target/site/jacoco/index.html
   ```

**Deliverable**:
- ✅ 48 JUnit test methods
- ✅ ≥70% code coverage on Service layer
- ✅ All tests passing: `mvn clean test`
- ✅ JaCoCo HTML report generated

---

## 📝 PHASE 8: POSTMAN API TESTING (Week 6-7)

### Objective: Create & execute Postman collection for 38 APIs

**Tasks**:

1. **Setup Postman Environment**:
   ```json
   {
     "name": "Sport Facility Booking - Dev",
     "values": [
       {"key": "BASE_URL", "value": "http://localhost:8080"},
       {"key": "CUSTOMER_TOKEN", "value": ""},
       {"key": "OWNER_TOKEN", "value": ""},
       {"key": "ADMIN_TOKEN", "value": ""},
       {"key": "FACILITY_ID", "value": ""},
       {"key": "BOOKING_ID", "value": ""},
       {"key": "VNPAY_SECRET", "value": "...sandbox key..."}
     ]
   }
   ```

2. **Postman Collection Structure** (8 Folders):

   **Folder 1: Setup & Authentication**
   - GET /api/health
   - POST /api/auth/register (CUSTOMER)
   - POST /api/auth/register (OWNER)
   - POST /api/auth/register (ADMIN)
   - POST /api/auth/login (each role)
   - Save tokens to environment variables

   **Folder 2: Sport Types & Facilities**
   - GET /api/sport-types (no token)
   - POST /api/sport-types (ADMIN)
   - GET /api/facilities (search by district/type)
   - GET /api/facilities/{id}
   - POST /api/facilities (OWNER) → save FACILITY_ID
   - PUT /api/facilities/{id} (OWNER)
   - PATCH /api/facilities/{id}/status (ADMIN - approve)

   **Folder 3: Courts & TimeSlots**
   - GET /api/facilities/{facilityId}/courts
   - POST /api/facilities/{facilityId}/courts (OWNER)
   - PUT /api/courts/{id} (OWNER)
   - GET /api/courts/{courtId}/time-slots
   - POST /api/courts/{courtId}/time-slots (OWNER)
   - PUT /api/time-slots/{id} (OWNER)

   **Folder 4: Booking Flow (Main)**
   - GET /api/courts/{courtId}/availability?date=2026-03-28
   - POST /api/bookings (CUSTOMER) → save BOOKING_ID & vnpayUrl
   - Extract VNPay URL from response
   - [Manual step: Pay via VNPay Sandbox]
   - [Simulate VNPay IPN callback]

   **Folder 5: Booking Management**
   - GET /api/bookings/{id} (CUSTOMER)
   - GET /api/bookings/my (CUSTOMER)
   - PATCH /api/bookings/{id}/confirm (OWNER - manual mode)
   - POST /api/bookings/{id}/checkin (OWNER)
   - GET /api/facilities/{facilityId}/bookings (OWNER)

   **Folder 6: Cancellation & Refunds**
   - PATCH /api/bookings/{id}/cancel (CUSTOMER - before deadline)
   - PATCH /api/bookings/{id}/cancel (CUSTOMER - after deadline - should fail)
   - [Simulate VNPay refund callback]

   **Folder 7: Reviews**
   - POST /api/reviews (CUSTOMER - only after COMPLETED)
   - GET /api/facilities/{facilityId}/reviews
   - PATCH /api/reviews/{id}/reply (OWNER)

   **Folder 8: Admin & Reports**
   - GET /api/admin/facilities (ADMIN)
   - GET /api/admin/owners (ADMIN)
   - PATCH /api/admin/users/{id}/status (ADMIN)
   - GET /api/admin/reports/commission (ADMIN)

   **Folder 9: Notifications**
   - GET /api/notifications
   - PATCH /api/notifications/{id}/read

   **Folder 10: Security & Error Cases**
   - GET /api/bookings (no token - 401)
   - GET /api/bookings (CUSTOMER token to ADMIN endpoint - 403)
   - POST /api/auth/register (invalid email - 400)
   - POST /api/bookings (conflicting slot - 409)
   - [VNPay] Invalid HMAC signature - 400

3. **Postman Test Scripts** (Pre-request & Tests):
   ```javascript
   // Pre-request Script: Set Authorization header
   pm.request.headers.add({
       key: "Authorization",
       value: "Bearer " + pm.environment.get("CUSTOMER_TOKEN")
   });
   
   // Tests Script: Verify response
   pm.test("Status 200 OK", () => {
       pm.response.to.have.status(200);
   });
   
   pm.test("Response has data field", () => {
       const body = pm.response.json();
       pm.expect(body.success).to.be.true;
       pm.expect(body.data).to.exist;
   });
   
   // Save tokens to environment
   if (pm.response.code === 200) {
       const body = pm.response.json();
       pm.environment.set("CUSTOMER_TOKEN", body.data.token);
   }
   
   // Save entity IDs for next requests
   if (pm.response.code === 201) {
       const body = pm.response.json();
       pm.environment.set("FACILITY_ID", body.data.facilityId);
   }
   ```

4. **VNPay IPN Simulation**:
   ```javascript
   // Manual test: Trigger IPN callback via Postman
   POST /api/payments/vnpay/ipn
   Body: {
     vnp_Amount: 17500000,  // 175000 * 100
     vnp_OrderInfo: "{{BOOKING_ID}}",
     vnp_ResponseCode: "00",  // Success
     vnp_TxnRef: "SB-20260327-00001",
     vnp_TransactionNo: "13451234",
     vnp_SignValue: "[HMAC-SHA512]"
   }
   ```

5. **Run Tests via Newman**:
   ```bash
   # Export collection & environment from Postman
   # Save as: api-tests/collection.json, api-tests/environment.json
   
   newman run api-tests/collection.json -e api-tests/environment.json --reporters cli,html --reporter-html-export api-tests/report.html
   ```

6. **Test Coverage Checklist**:
   - ✅ Each endpoint tested with 1 happy path + 1 error case
   - ✅ 38 endpoints × 2 cases = 76 test requests minimum
   - ✅ Authorization tests (with/without token, wrong role)
   - ✅ Validation tests (invalid input)
   - ✅ Business logic tests (conflict, deadline, etc.)

**Deliverable**:
- ✅ Postman collection with 8 folders & 76+ requests
- ✅ Environment variables configured
- ✅ Tests scripts for validation
- ✅ Newman report: `api-tests/report.html`
- ✅ All endpoints documented with examples

**Export Files**:
- `api-docs/postman/Sport_Facility_Booking.postman_collection.json`
- `api-docs/postman/Dev_Environment.postman_environment.json`
- `api-tests/report.html` (after running)

---

## 🔒 PHASE 9: SECURITY & AUTHORIZATION TESTING (Week 7)

### Objective: Verify role-based access control & data protection

**Tasks**:

1. **Authorization Matrix Testing**:
   ```
   API Endpoint             | PUBLIC | CUSTOMER | OWNER | ADMIN | Expected
   =====================================================================
   GET  /api/health        | ✅     | ✅       | ✅    | ✅    | 200
   POST /api/auth/register | ✅     | ✅       | ✅    | ✅    | 201
   POST /api/auth/login    | ✅     | ✅       | ✅    | ✅    | 200
   GET  /api/facilities    | ✅     | ✅       | ✅    | ✅    | 200 (filtered)
   POST /api/facilities    | ❌     | ❌       | ✅    | ❌    | 201 (OWNER)
   PATCH /api/facilities/{id}/status | ❌ | ❌ | ❌ | ✅ | 200 (ADMIN)
   POST /api/bookings      | ❌     | ✅       | ❌    | ❌    | 201 (CUSTOMER)
   PATCH /api/bookings/{id}/confirm | ❌ | ❌ | ✅ | ❌ | 200 (OWNER)
   GET  /api/admin/owners  | ❌     | ❌       | ❌    | ✅    | 200 (ADMIN)
   ```

2. **Test Cases**:
   - **TC-007**: Call protected API without token → 401 Unauthorized
   - **TC-016**: OWNER tries to create booking → 403 Forbidden
   - **TC-022**: OWNER tries to confirm booking of different owner → 403 Forbidden
   - **TC-025**: CUSTOMER tries to cancel booking of other customer → 403 Forbidden
   - **TC-036**: Non-admin tries to approve facility → 403 Forbidden
   - **TC-041**: OWNER configures court of different owner → 403 Forbidden

3. **Data Protection Tests**:
   - **TC-047**: Verify response doesn't include password_hash
   - Response doesn't include payment_token_secret
   - Response doesn't include vnpay_secret_key
   - Response is properly filtered by ownership (customer can see only own bookings)

4. **VNPay Security Tests**:
   - **TC-019**: Invalid HMAC signature → 400, booking NOT updated
   - Duplicate transaction reference → processed idempotent, no duplicate charge
   - Modified vnp_Amount in IPN → signature verification fails → 400

5. **Token Expiry Tests**:
   - **TC-048**: Expired JWT token → 401 Unauthorized
   - Malformed JWT → 401
   - Token from different secret → 401

**Deliverable**:
- ✅ Authorization matrix verified
- ✅ 12+ security test cases passing
- ✅ No data leakage in responses
- ✅ VNPay signature verification confirmed

---

## 🐛 PHASE 10: BUG FIXES & REGRESSION TESTING (Week 7-8)

### Objective: Identify, fix bugs, and ensure no regressions

**Tasks**:

1. **Bug Tracking**:
   - Create `docs/test-report.md` file
   - Track all bugs: BUG-001, BUG-002, etc.
   - Format:
     ```markdown
     ## BUG-001: Double booking possible
     - **Severity**: Critical
     - **Module**: Booking
     - **Test Case**: TC-014
     - **Description**: Booking created successfully despite conflict
     - **Steps to Reproduce**: [...]
     - **Expected**: HTTP 409
     - **Actual**: HTTP 201 (booking created)
     - **Root Cause**: Race condition in booking creation
     - **Fix**: Add database unique constraint
     - **Status**: FIXED ✅
     ```

2. **Bug Priority & Assignment**:
   - Critical (blocking test) → Fix immediately
   - Major (feature not working) → Fix in current week
   - Minor (cosmetic) → Backlog

3. **Regression Testing After Fixes**:
   - Re-run full test suite after each fix
   - Verify no new test failures introduced
   - Target: ≥46 out of 48 tests passing (95%+)

4. **Test Failure Analysis**:
   - If TC fails: identify root cause
   - Document in bug report
   - Fix service layer logic
   - Re-run test until passing
   - Always check for unintended side effects

**Deliverable**:
- ✅ Bug report document with root causes & fixes
- ✅ ≥46 out of 48 test cases passing
- ✅ 0 critical bugs remaining
- ✅ No regression from fixes

---

## 📚 PHASE 11: FINAL DOCUMENTATION & DEPLOYMENT (Week 8)

### Objective: Complete all documentation & prepare for deployment

**Tasks**:

1. **Code Documentation**:
   - JavaDoc comments on all public methods
   - README.md with setup instructions
   - Installation & configuration guide
   - Developer quick-start

2. **API Documentation**:
   - Export Postman collection as `api-docs/postman/Sport_Facility_Booking.postman_collection.json`
   - Generate Swagger/OpenAPI docs (if implemented)
   - Create `api-docs/API_ENDPOINTS.md` (manual listing)
   - Include curl examples for each endpoint

3. **Test Documentation**:
   - **Unit Test Report**: `target/site/jacoco/index.html`
     - Coverage breakdown by class
     - Line coverage statistics (≥70%)
   - **API Test Report**: `api-tests/report.html` (Newman output)
   - **Test Cases List**: `docs/TEST_CASES.md` (48 TCs with details)
   - **Bug Report**: `docs/TEST_REPORT.md` (issues found & fixed)

4. **Database Documentation**:
   - Schema diagram (Entity Relationship Diagram)
   - Migration scripts location & execution order
   - Sample data setup instructions
   - Backup & recovery procedures

5. **Deployment Checklist**:
   ```markdown
   ## Pre-Deployment Checklist
   - [ ] All 48 test cases passing
   - [ ] JaCoCo coverage ≥70%
   - [ ] No Critical/Major bugs open
   - [ ] All 38 APIs documented
   - [ ] Database migrations tested
   - [ ] VNPay sandbox verified
   - [ ] JWT token generation working
   - [ ] Spring Security configured
   - [ ] CORS enabled for frontend
   - [ ] Logging configured
   - [ ] Error handling complete
   - [ ] Code reviewed
   - [ ] Build clean: mvn clean package
   - [ ] JAR file generated: `target/sportfacilitybooking-1.0.jar`
   ```

6. **Build & Packaging**:
   ```bash
   mvn clean package
   # Creates: target/sportfacilitybooking-1.0-SNAPSHOT.jar
   ```

7. **Running Application**:
   ```bash
   # Option 1: Using Maven
   mvn spring-boot:run
   
   # Option 2: Using JAR
   java -jar target/sportfacilitybooking-1.0-SNAPSHOT.jar
   
   # Server starts on localhost:8080
   ```

8. **Final Deliverables Summary**:
   ```
   📦 backend/
   ├── src/main/java/group6/it/ou/sportfacilitybooking/
   │   ├── controller/          (11 controllers)
   │   ├── service/             (8 services)
   │   ├── repository/          (12 repositories)
   │   ├── entity/              (12 entities)
   │   ├── dto/                 (15+ DTOs)
   │   ├── security/            (JWT + Spring Security)
   │   ├── exception/           (Custom exceptions)
   │   ├── util/                (Utility classes)
   │   └── SportfacilitybookingApplication.java
   ├── src/test/java/           (48 unit tests)
   ├── target/
   │   ├── classes/
   │   ├── jacoco-report/       (Coverage report)
   │   └── sportfacilitybooking-1.0-SNAPSHOT.jar
   ├── pom.xml                  (Dependencies & plugins)
   └── application.properties   (Configuration)
   
   📋 docs/
   ├── IMPLEMENTATION_PLAN.md   (This file)
   ├── api-design.docx          ✅ (Original)
   ├── database-design.docx     ✅ (Original)
   ├── requirements.docx        ✅ (Original)
   ├── use-case-specification.docx ✅ (Original)
   ├── test-plan.docx           ✅ (Original)
   ├── TEST_CASES.md            (48 TC details)
   ├── TEST_REPORT.md           (Pass/fail summary & bugs)
   └── API_ENDPOINTS.md         (All 38 endpoints documented)
   
   📦 api-docs/
   ├── postman/
   │   ├── Sport_Facility_Booking.postman_collection.json
   │   ├── Dev_Environment.postman_environment.json
   │   └── Prod_Environment.postman_environment.json
   └── swagger/
       └── openapi-3.0.json     (if Swagger enabled)
   
   📁 api-tests/
   ├── report.html              (Newman test results)
   ├── collection.json          (Postman collection)
   └── environment.json         (Postman environment)
   
   📁 database/
   ├── migrations/
   │   ├── V1__create_schema.sql
   │   └── V2__seed_test_data.sql
   └── backups/
       └── sportfacilitybooking_backup.sql
   ```

**Deliverable**:
- ✅ All documentation complete & organized
- ✅ Postman collection exported
- ✅ Test reports generated
- ✅ Build successful: `mvn clean package`
- ✅ JAR file ready for deployment
- ✅ README with setup instructions
- ✅ All code merged to main branch
- ✅ Wiki/documentation pages created

---

## 📊 SUMMARY TABLE

| Phase | Duration | Key Deliverables | Status |
|-------|----------|-----------------|--------|
| 1 | Week 1-2 | 12 Entities, Mappers, Migrations | To-do |
| 2 | Week 2 | 12 Repositories with custom queries | To-do |
| 3 | Week 2-4 | 8 Services with business logic | To-do |
| 4 | Week 3-5 | 11 Controllers, 38 APIs | To-do |
| 5 | Week 4-5 | JWT Auth & Spring Security | To-do |
| 6 | Week 5 | VNPay integration & refunds | To-do |
| 7 | Week 5-6 | 48 JUnit tests, ≥70% coverage | To-do |
| 8 | Week 6-7 | Postman collection, 76+ API tests | To-do |
| 9 | Week 7 | Authorization & security tests | To-do |
| 10 | Week 7-8 | Bug fixes, regression testing | To-do |
| 11 | Week 8 | Documentation, final deployment | To-do |

---

## 🎯 SUCCESS CRITERIA

### Backend Development
- ✅ All 38 REST APIs implemented & working
- ✅ All 12 database tables created with proper relationships
- ✅ JWT authentication & Spring Security enabled
- ✅ VNPay sandwich integration complete (payment & refund)
- ✅ Global exception handler for error responses
- ✅ Request validation on all endpoints

### Testing
- ✅ 48 JUnit test methods passing (95%+ pass rate)
- ✅ JaCoCo code coverage ≥70% on Service layer
- ✅ 38 Postman API tests (1 happy path + 1 error case per endpoint)
- ✅ 12+ security/authorization tests passing
- ✅ All edge cases & business rules tested

### Data Integrity & Security
- ✅ No double bookings possible (unique constraint + application logic)
- ✅ Commission amount locked at booking creation
- ✅ Refund logic working (full/no refund based on window)
- ✅ Passwords encrypted with BCrypt
- ✅ JWT tokens validated on protected routes
- ✅ Role-based access control enforced
- ✅ VNPay signatures verified (HMAC-SHA512)

### Documentation & Deployment
- ✅ README with setup & deployment instructions
- ✅ API documentation (Postman + manually)
- ✅ Test reports with ≥46/48 passing
- ✅ Database schema documented
- ✅ Bug reports generated & resolved
- ✅ Code clean & compiles: `mvn clean package`
- ✅ JAR deployable on production environment

---

## 🚀 QUICK REFERENCE COMMANDS

```bash
# Clean & compile
mvn clean compile

# Run all tests
mvn clean test

# Generate JaCoCo coverage report
mvn clean test jacoco:report
# View report: target/site/jacoco/index.html

# Build JAR
mvn clean package

# Run Spring Boot application
mvn spring-boot:run
# Or: java -jar target/sportfacilitybooking-1.0-SNAPSHOT.jar

# Run Postman tests via Newman
newman run api-tests/collection.json -e api-tests/environment.json --reporters cli,html --reporter-html-export api-tests/report.html

# Run specific test class
mvn test -Dtest=BookingServiceTest

# Run specific test method
mvn test -Dtest=BookingServiceTest#createBooking_whenSlotAvailable_shouldReturnPendingBooking
```

---

## 📞 SUPPORT & TROUBLESHOOTING

**Common Issues**:

1. **Database Connection Failed**
   - Check SQL Server is running on DUCK
   - Verify `application.properties` connection string
   - Check username/password are correct

2. **Test Failures**
   - Ensure database migrations have run
   - Check test data is seeded
   - Verify Spring context loads correctly

3. **VNPay Integration Issues**
   - Confirm merchant ID & secret key in `application.properties`
   - Test HMAC signing locally
   - Verify IPN callback URL is reachable

4. **JWT Token Issues**
   - Check token is in Authorization header: `Bearer <token>`
   - Verify token expiry not exceeded
   - Confirm secret key is correct

---

**Last Updated**: March 27, 2026  
**Status**: Ready for Implementation  
**Prepared By**: AI Development Assistant

---
