# REVIEW FEATURE IMPLEMENTATION

## Tổng Quan
Chức năng đánh giá sân cho phép người dùng đánh giá sân sau khi đã check-in thành công.

## Các Thay Đổi

### Backend

#### 1. ReviewService.java
- **Thay đổi**: Check-in status từ `COMPLETED` → `CHECKED_IN`
- **Lý do**: Người dùng có thể đánh giá ngay sau khi check-in, không cần chờ đến khi booking hoàn tất
- **Validation**: Kiểm tra booking status là `CHECKED_IN` trước khi cho phép tạo review
- **Error messages**: Sử dụng tiếng Việt
  - "Chỉ có thể đánh giá khi đã check-in"
  - "Chỉ khách hàng mới có thể đánh giá"
  - "Bạn đã đánh giá cho đặt sân này rồi"

#### 2. ReviewService - recalculateFacilityRating()
- **Implement**: Tính toán rating trung bình của sân
- **Logic**:
  - Lấy tất cả review của sân (isVisible = true)
  - Tính trung bình cả điểm rating
  - Cập nhật field `avgRating` của facility (làm tròn 2 chữ số)
  - Được gọi tự động sau mỗi khi tạo review mới

#### 3. ReviewDTO.java
- **Thêm fields**:
  - `String customerName`: Tên người đánh giá
  - `LocalDateTime createdAt`: Thời gian tạo review

#### 4. ReviewMapper.java
- **Map thêm**:
  - `entity.getCustomer().getFullName()` → `dto.customerName`
  - `entity.getCreatedAt()` → `dto.createdAt`

### Frontend

#### 1. reviewService.js (Cập nhật)
```javascript
createReview: (bookingId, customerId, data) => {
  return apiClient.post('/api/reviews', data, {
    params: { bookingId, customerId },
  });
}
```

#### 2. ReviewModal.js (Tạo mới)
**Chức năng**:
- Modal form để nhập đánh giá
- Chọn sao (1-5)
- Nhập nhận xét (tối đa 1000 ký tự)
- Gửi lên server

**Props**:
- `show`: boolean - hiển thị modal
- `onHide`: function - đóng modal
- `booking`: object - thông tin booking cần đánh giá
- `userId`: number - ID của người dùng
- `onSuccess`: function - callback khi đánh giá thành công

#### 3. MyBookings.js (Cập nhật)
**Thêm**:
- Import ReviewModal component
- State: `showReviewModal`, `selectedBooking`
- Nút "⭐ Đánh giá sân" hiển thị khi `booking.status === 'CHECKED_IN'`
- Handler: `handleOpenReviewModal()`, `handleReviewSuccess()`

**Luồng**:
1. User click nút "Đánh giá sân" → mở modal
2. User chọn sao và nhập comment → gửi
3. Modal đóng → load lại danh sách booking

#### 4. FacilityDetail.js (Cập nhật)
**Cải tiến display reviews**:
- Hiển thị đầy đủ sao (⭐) thay vì chỉ số
- Hiển thị tên khách hàng (customerName)
- Hiển thị ngày tạo review
- Hiển thị phản hồi từ chủ sân (nếu có)
- Số lượng review trong tiêu đề

## Flow Luồng

### Quy Trình Đánh Giá
```
1. Khách hàng check-in booking
   ↓
2. Booking status = CHECKED_IN
   ↓
3. Trong "Đặt sân của tôi", nút "⭐ Đánh giá sân" xuất hiện
   ↓
4. User click nút → Modal ReviewModal mở
   ↓
5. User chọn sao (1-5) + nhập nhận xét
   ↓
6. Click "Gửi đánh giá"
   ↓
7. API: POST /api/reviews?bookingId=X&customerId=Y
   ↓
8. Backend kiểm tra: booking CHECKED_IN + phải là khách hàng + chưa review
   ↓
9. Lưu review vào DB
   ↓
10. Tính toán lại avgRating của facility
    ↓
11. Trả về ReviewDTO có customerName + createdAt
    ↓
12. Frontend hiển thị success → reload danh sách booking
```

### Hiển Thị Review Trên Chi Tiết Sân
```
1. /facility/{id} - FacilityDetail
   ↓
2. Load: facilityService.getFacilityDetail(id)
        courtService.getCourtsByFacility(id)
        reviewService.getReviewsByFacility(id)
   ↓
3. Hiển thị:
   - Tên khách hàng
   - ⭐ Rating (1-5 sao)
   - Nhận xét
   - Ngày đánh giá
   - Phản hồi từ owner (nếu có)
```

## API Endpoints

### Tạo Review
```
POST /api/reviews?bookingId=X&customerId=Y
Body: {
  "rating": 5,
  "comment": "Sân rất đẹp..."
}
Response: {
  "id": 1,
  "bookingId": 1,
  "customerId": 1,
  "customerName": "Nguyễn Văn A",
  "facilityId": 1,
  "rating": 5,
  "comment": "Sân rất đẹp...",
  "ownerReply": null,
  "isVisible": true,
  "createdAt": "2024-01-20T10:30:00"
}
```

### Lấy Review của Sân
```
GET /api/reviews/facility/{facilityId}?page=0&size=10
Response: {
  "content": [...],
  "currentPage": 0,
  "totalPages": 1,
  "totalElements": 5,
  "hasNextPage": false,
  "hasPreviousPage": false
}
```

## Validation Rules

### ReviewCreateRequest
- `bookingId`: Required, must be valid booking ID
- `rating`: Required, min 1, max 5
- `comment`: Required, min 1 char, max 1000 chars

### Business Rules
- Chỉ có thể review khi booking status = CHECKED_IN
- Chỉ khách hàng của booking mới có thể review
- Mỗi booking chỉ được review 1 lần
- Review chỉ hiển thị nếu isVisible = true

## Database Impact
- Không cần migration mới (schema không thay đổi)
- rating field kiểu TINYINT (1-5)
- Facility.avgRating tự động cập nhật

## Testing Checklist

- [ ] Backend compile successfully
- [ ] Check-in booking → status = CHECKED_IN
- [ ] Click "Đánh giá sân" → ReviewModal hiển thị
- [ ] Submit review → được lưu vào DB
- [ ] Facility avgRating tính toán đúng
- [ ] FacilityDetail hiển thị reviews đúng
- [ ] Không thể review 2 lần cùng booking
- [ ] Phản hồi từ owner hiển thị đúng

## Files Modified

### Backend
- `src/main/java/group6/it/ou/sportfacilitybooking/service/ReviewService.java`
- `src/main/java/group6/it/ou/sportfacilitybooking/dto/ReviewDTO.java`
- `src/main/java/group6/it/ou/sportfacilitybooking/mapper/ReviewMapper.java`

### Frontend
- `src/services/reviewService.js` (Cập nhật)
- `src/components/ReviewModal.js` (Tạo mới)
- `src/components/MyBookings.js` (Cập nhật)
- `src/components/FacilityDetail.js` (Cập nhật)
