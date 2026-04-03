# Hướng dẫn Truy cập Trang Admin và Owner

## 🎯 Tổng quan

Hệ thống Sport Facility Booking có 3 loại tài khoản với quyền hạn khác nhau:

| Loại Tài Khoản | Đỉnh vào | Chức năng chính |
|---|---|---|
| **ADMIN** | `/admin/dashboard` | Duyệt sân, quản lý người dùng, xem báo cáo |
| **OWNER** | `/owner/dashboard` | Quản lý sân của mình, lịch đặt, doanh thu |
| **CUSTOMER** | `/my-bookings` | Đặt sân, xem lịch đặt, đánh giá |

---

## 🔑 Cách truy cập

### 1️⃣ Admin Dashboard

#### Bước 1: Đăng nhập với tài khoản Admin
```
Email: admin@sportbook.vn
Password: Password123!
```

#### Bước 2: Tự động chuyển hướng
- Sau khi đăng nhập thành công, hệ thống **tự động** chuyển đến `/admin/dashboard`

#### Bước 3: Sử dụng các tính năng
- 📋 Duyệt/Từ chối sân mới
- 👥 Quản lý người dùng  
- 📊 Xem báo cáo
- 🔒 Khóa/Mở khóa tài khoản

⚠️ **Lưu ý:** Nếu bạn không phải admin, bạn sẽ bị chuyển hướng về trang chủ.

---

### 2️⃣ Owner Dashboard

#### Bước 1: Đăng nhập với tài khoản Owner
```
Email: minh.le@gmail.com   (hoặc dung.pham@gmail.com)
Password: Password123!
```

#### Bước 2: Tự động chuyển hướng
- Sau khi đăng nhập thành công, hệ thống **tự động** chuyển đến `/owner/dashboard`

#### Bước 3: Sử dụng các tính năng
- 🏟️ Thêm/Sửa/Xóa sân
- 📅 Quản lý lịch đặt sân
- 💰 Xem doanh thu
- 💬 Phản hồi đánh giá

⚠️ **Lưu ý:** Nếu bạn không phải owner, bạn sẽ bị chuyển hướng về trang chủ.

---

### 3️⃣ Customer Dashboard

#### Bước 1: Đăng nhập
```
Email: an.nguyen@gmail.com  (hoặc bất kỳ tài khoản customer nào)
Password: Password123!
```

#### Bước 2: Quay về trang chủ
- Sau khi đăng nhập, bạn ở trang chủ (không bị chuyển hướng)

#### Bước 3: Truy cập các tính năng
- **Xem danh sách sân:** Từ trang chủ
- **Đặt sân:** Chọn sân → Nhấn "Đặt sân"
- **Xem lịch đặt:** Menu → "Lịch đặt của tôi" (hoặc `/my-bookings`)
- **Hủy sân:** Từ trang "Lịch đặt của tôi"
- **Đánh giá:** Sau khi sân hoàn thành

---

## 🔐 Cơ chế kiểm soát truy cập

### Frontend
- **AuthContext**: Lưu trữ `role` của người dùng
- **ProtectedRoute**: Kiểm tra role trước khi cho phép truy cập
- **Login**: Tự động chuyển hướng dựa trên role

```javascript
// Sau khi đăng nhập, app sẽ:
if (role === 'ADMIN') navigate('/admin/dashboard');
else if (role === 'OWNER') navigate('/owner/dashboard');
else navigate('/');
```

### Backend
- **JwtAuthenticationFilter**: Xác thực token JWT
- **AuthResponse**: Trả về role sau khi đăng nhập
- **ProtectedRoute**: Kiểm tra role từ JWT token

---

## 🚀 Kiểm thử Role-Based Access Control

### Test Case 1: Admin không thể vào Owner Dashboard
```
1. Đăng nhập với: admin@sportbook.vn
2. Truy cập: http://localhost:3000/owner/dashboard
3. Kết quả: Bị chuyển hướng về trang chủ (/)
```

### Test Case 2: Owner không thể vào Admin Dashboard
```
1. Đăng nhập với: minh.le@gmail.com
2. Truy cập: http://localhost:3000/admin/dashboard
3. Kết quả: Bị chuyển hướng về trang chủ (/)
```

### Test Case 3: Customer không thể vào cả hai
```
1. Đăng nhập với: an.nguyen@gmail.com
2. Truy cập: http://localhost:3000/admin/dashboard
   → Bị chuyển hướng về trang chủ (/)
3. Truy cập: http://localhost:3000/owner/dashboard
   → Bị chuyển hướng về trang chủ (/)
```

### Test Case 4: Người chưa đăng nhập không thể vào bất cứ nơi nào
```
1. Đăng xuất hoặc không đăng nhập
2. Truy cập: http://localhost:3000/admin/dashboard
   → Bị chuyển hướng đến /login
```

---

## 📝 Cấp quyền cho người dùng

Nếu muốn thay đổi role của một người dùng, dùng ngoại lệ trực tiếp:

```sql
-- Thay đổi Nguyễn Văn An thành OWNER
UPDATE users SET role = 'OWNER' WHERE email = 'an.nguyen@gmail.com';

-- Thay đổi Phạm Quốc Dũng thành ADMIN
UPDATE users SET role = 'ADMIN' WHERE email = 'dung.pham@gmail.com';
```

Sau đó **đăng nhập lại** để cập nhật token.

---

## ✅ Checklist

- [ ] Backend: AuthResponse có trường `role`
- [ ] Backend: AuthService trả về role khi login/register
- [ ] Frontend: AuthContext lưu role trong user object
- [ ] Frontend: ProtectedRoute hỗ trợ kiểm tra role
- [ ] Frontend: Login component chuyển hướng dựa trên role
- [ ] Database: Có test accounts với các role khác nhau
- [ ] Test: Admin có thể truy cập `/admin/dashboard`
- [ ] Test: Owner có thể truy cập `/owner/dashboard`
- [ ] Test: Customer không thể truy cập hai dashboard trên

---

## 🐛 Troubleshooting

### Vấn đề: Login nhưng không thấy role
**Giải pháp:** 
1. Xóa cache browser (Ctrl+Shift+Delete)
2. Chạy lại server backend (`./mvnw spring-boot:run`)
3. Đăng nhập lại

### Vấn đề: Không thể truy cập dashboard dù role đúng
**Giải pháp:**
1. Kiểm tra browser console có lỗi không
2. Kiểm tra Network tab xem API trả về role không
3. Xem file `ProtectedRoute.js` có kiểm tra `requiredRole` không

### Vấn đề: Mọi người đều có thể vào Admin/Owner
**Giải pháp:**
1. Kiểm tra `app.jsx` có gán `requiredRole` không
2. Kiểm tra backend API có trả về role không

---

## 📚 Tài liệu liên quan

- [TEST_ACCOUNTS.md](./TEST_ACCOUNTS.md) - Danh sách tài khoản test
- [src/components/AdminDashboard.js](./frontend/src/components/AdminDashboard.js) - Admin page
- [src/components/OwnerDashboard.js](./frontend/src/components/OwnerDashboard.js) - Owner page
- [src/context/AuthContext.js](./frontend/src/context/AuthContext.js) - Auth logic
