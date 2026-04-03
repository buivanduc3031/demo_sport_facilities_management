# Test Accounts - Sport Facility Booking

Tất cả các tài khoản test dưới đây đều sử dụng mật khẩu: **`Password123!`**

## 🔐 Admin Account

- **Email:** `admin@sportbook.vn`
- **Password:** `Password123!`
- **Quyền hạn:** Quản lý toàn bộ hệ thống
- **Dashboard:** `/admin/dashboard`
- **Chức năng:** 
  - Duyệt/từ chối sân của chủ sân
  - Quản lý người dùng
  - Xem báo cáo của khách hàng
  - Xem thống kê hệ thống

---

## 🏢 Owner Accounts

### Owner 1 - Lê Hoàng Minh
- **Email:** `minh.le@gmail.com`
- **Password:** `Password123!`
- **Quyền hạn:** Quản lý sân của chính mình
- **Dashboard:** `/owner/dashboard`
- **Chức năng:**
  - Thêm/sửa/xóa sân
  - Quản lý lịch đặt sân
  - Xem doanh thu
  - Phản hồi đánh giá

### Owner 2 - Phạm Quốc Dũng
- **Email:** `dung.pham@gmail.com`
- **Password:** `Password123!`
- **Quyền hạn:** Quản lý sân của chính mình
- **Dashboard:** `/owner/dashboard`

---

## 👤 Customer Accounts

### Customer 1 - Nguyễn Văn An
- **Email:** `an.nguyen@gmail.com`
- **Password:** `Password123!`
- **Quyền hạn:** Đặt sân, xem lịch đặt của mình
- **Dashboard:** `/my-bookings`
- **Chức năng:**
  - Tìm kiếm sân
  - Đặt sân
  - Xem lịch đặt sân
  - Hủy đặt sân
  - Đánh giá sân

### Customer 2 - Trần Thị Bình
- **Email:** `binh.tran@gmail.com`
- **Password:** `Password123!`
- **Quyền hạn:** Đặt sân, xem lịch đặt của mình

### Customer 3 - Vũ Thành Long (Khóa)
- **Email:** `long.vu@gmail.com`
- **Password:** `Password123!`
- **Trạng thái:** Tài khoản đã bị khóa
- **Kết quả:** Không thể đăng nhập

---

## 🔄 Quy trình truy cập

### Cho Admin:
1. Truy cập trang chủ
2. Nhấp "Đăng nhập"
3. Nhập `admin@sportbook.vn` / `Password123!`
4. **Tự động chuyển hướng** đến `/admin/dashboard`
5. Quản lý duyệt sân, người dùng, báo cáo

### Cho Owner:
1. Truy cập trang chủ
2. Nhấp "Đăng nhập"
3. Nhập `minh.le@gmail.com` / `Password123!`
4. **Tự động chuyển hướng** đến `/owner/dashboard`
5. Quản lý sân, lịch đặt, doanh thu

### Cho Customer:
1. Truy cập trang chủ
2. Nhấp "Đăng nhập"
3. Nhập `an.nguyen@gmail.com` / `Password123!`
4. Về trang chủ (có thể xem danh sách sân)
5. Nhấp "Lịch đặt của tôi" để xem những sân đã đặt

---

## ✅ Lưu ý khi test

- Mật khẩu được mã hóa bằng **BCrypt** (có thể thay đổi trong database)
- Tất cả các tài khoản được tạo bằng Flyway migration `V1__Insert_test_users.sql`
- Nếu cần tạo tài khoản mới: Vào trang "Đăng ký" (tài khoản mới mặc định là CUSTOMER)
- Để thay đổi role của người dùng: Cập nhật trực tiếp trong database

---

## 🗄️ SQL để cập nhật role (nếu cần)

```sql
-- Thay đổi role thành OWNER
UPDATE users SET role = 'OWNER' WHERE email = 'an.nguyen@gmail.com';

-- Thay đổi role thành ADMIN
UPDATE users SET role = 'ADMIN' WHERE email = 'an.nguyen@gmail.com';

-- Khóa tài khoản
UPDATE users SET is_active = 0 WHERE email = 'an.nguyen@gmail.com';

-- Mở khóa tài khoản
UPDATE users SET is_active = 1 WHERE email = 'long.vu@gmail.com';
```
