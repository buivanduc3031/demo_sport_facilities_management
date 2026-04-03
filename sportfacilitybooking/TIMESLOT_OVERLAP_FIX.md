# Fix TimeSlot Overlap Validation Error

## Problem
When adding consecutive time slots (e.g., 7-8 AM and 8-9 AM) to the same court, the system incorrectly reported an overlap error, even though these slots are adjacent and don't actually overlap.

**Example:**
- Add TimeSlot: 7:00 - 8:00 ✅ (success)
- Add TimeSlot: 8:00 - 9:00 ❌ (error: "TimeSlot overlaps with existing slot")

## Root Cause
The original overlap detection logic used `<=` and `>=` operators:
```java
// INCORRECT - treats adjacent slots as overlapping
!startTime.isAfter(ts.getEndTime()) && !endTime.isBefore(ts.getStartTime())
// Equivalent to: startTime <= ts.getEndTime() && endTime >= ts.getStartTime()
```

For slots 7-8 and 8-9:
- `8:00 <= 8:00` ✓ (true)
- `9:00 >= 7:00` ✓ (true)
- **Result: Incorrectly detected as overlap** ❌

## Solution
Changed the comparison to use strict inequalities (`<` and `>`):
```java
// CORRECT - adjacent slots do NOT overlap
startTime.isBefore(endTime2) && endTime.isAfter(startTime2)
```

For slots 7-8 and 8-9:
- `8:00 < 8:00` ✗ (false)
- `9:00 > 7:00` ✓ (true)
- **Result: No overlap** ✅

### Additional Improvements
1. **Day-of-week awareness**: The overlap check now properly handles the `dayOfWeek` field:
   - `dayOfWeek = NULL` means the slot applies to all days
   - Two slots only overlap if they're on the same day OR either is for all days
   - Different days = NO overlap

2. **Unified overlap logic**: Created `doTimesOverlap()` helper method used by both:
   - `createTimeSlot()` - when adding new slots
   - `updateTimeSlot()` - when modifying existing slots

## Changes Made
**File:** `backend/src/main/java/group6/it/ou/sportfacilitybooking/service/TimeSlotService.java`

1. Fixed `createTimeSlot()` method - added day-of-week checking
2. Fixed `updateTimeSlot()` method - uses new `doesOverlap()` helper
3. Added `doTimesOverlap()` method - correct overlap detection logic
4. Added `doesOverlap()` method - handles day-of-week logic

## Test Cases
✅ **Adjacent slots** (no overlap):
- Existing: 7:00-8:00, New: 8:00-9:00 → ALLOWED

✅ **Overlapping slots** (detected):
- Existing: 7:00-8:30, New: 8:00-9:00 → BLOCKED

✅ **Same time slots** (detected):
- Existing: 7:00-8:00, New: 7:00-8:00 → BLOCKED

✅ **Different days** (no overlap):
- Existing: Mon 7:00-8:00, New: Tue 7:00-8:00 → ALLOWED

✅ **All-days slot** (overlap with any):
- Existing: NULL (all days) 7:00-8:00, New: Mon 7:00-8:00 → BLOCKED

## Deployment
1. Backend needs to be rebuilt: `mvn clean package`
2. Restart the Spring Boot application
3. Users can now add consecutive time slots without encountering overlap errors
