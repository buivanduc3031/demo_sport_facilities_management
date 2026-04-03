# User Profile Management Guide

## 📋 Overview

Hệ thống đã cung cấp đầy đủ chức năng quản lý thông tin cá nhân cho người dùng:

1. **Xem Profile** - Hiển thị tất cả thông tin cá nhân
2. **Cập nhật Profile** - Sửa đổi thông tin (tên, username, điện thoại, avatar)
3. **Đổi Mật khẩu** - Thay đổi mật khẩu an toàn

---

## 🔑 API Endpoints

### 1. Get User Profile
```
GET /api/auth/profile
Headers: Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "fullName": "Nguyễn Văn A",
    "username": "nguyenvana",
    "email": "a@example.com",
    "phone": "0901234567",
    "role": "CUSTOMER",
    "isActive": true,
    "avatarUrl": "https://example.com/avatar.jpg"
  },
  "message": "Lấy thông tin profile thành công"
}
```

---

### 2. Update User Profile
```
PUT /api/auth/profile
Headers: 
  Authorization: Bearer {token}
  Content-Type: application/json
```

**Request Body:**
```json
{
  "fullName": "Nguyễn Văn A",
  "username": "nguyenvana",
  "phone": "0901234567",
  "avatarUrl": "https://example.com/avatar.jpg"
}
```

**Notes:**
- `fullName` - Bắt buộc, tối đa 100 ký tự
- `username` - Tùy chọn, độc nhất, tối đa 50 ký tự
- `phone` - Tùy chọn, tối đa 15 ký tự
- `avatarUrl` - Tùy chọn, phải là URL hợp lệ, tối đa 500 ký tự

**Response:**
```json
{
  "success": true,
  "data": { ...updated user data... },
  "message": "Cập nhật profile thành công"
}
```

---

### 3. Update Password
```
POST /api/auth/update-password
Headers:
  Authorization: Bearer {token}
  Content-Type: application/json
```

**Request Body:**
```json
{
  "oldPassword": "Password123!",
  "newPassword": "NewPassword456!",
  "confirmPassword": "NewPassword456!"
}
```

**Validation Rules:**
- `oldPassword` - Phải đúng với mật khẩu hiện tại
- `newPassword` - Tối thiểu 6 ký tự, tối đa 50 ký tự
- `confirmPassword` - Phải trùng với `newPassword`
- Mật khẩu mới phải khác mật khẩu cũ

**Response:**
```json
{
  "success": true,
  "data": { ...user data... },
  "message": "Cập nhật mật khẩu thành công"
}
```

---

## 🖥️ Frontend Components

### 1. UserProfile Component
**Path:** `/profile`

Hiển thị thông tin cá nhân đầy đủ:
- Ảnh đại diện (avatar)
- Tên đầy đủ
- Tên đăng nhập
- Email
- Số điện thoại
- Loại tài khoản (ADMIN/OWNER/CUSTOMER)

**Features:**
- Nút "Cập nhật thông tin" → đến `/profile/edit`
- Nút "Đổi mật khẩu" → đến `/profile/change-password`

---

### 2. EditProfile Component
**Path:** `/profile/edit`

Form cập nhật thông tin cá nhân:
- **Tên đầy đủ** (bắt buộc)
- **Tên đăng nhập** (tùy chọn)
- **Số điện thoại** (tùy chọn)
- **URL ảnh đại diện** (tùy chọn)

**Features:**
- Preview ảnh đại diện khi nhập URL
- Xác thực dữ liệu phía client
- Phản hồi lỗi/thành công
- Quay lại `/profile` sau khi lưu thành công

---

### 3. ChangePassword Component
**Path:** `/profile/change-password`

Form đổi mật khẩu:
- **Mật khẩu cũ** (bắt buộc)
- **Mật khẩu mới** (bắt buộc, tối thiểu 6 ký tự)
- **Xác nhận mật khẩu** (phải trùng với mật khẩu mới)

**Features:**
- Validation real-time
- Kiểm tra mật khẩu xác nhận
- Thông báo tài khoản sẽ tự động logout sau khi đổi mật khẩu
- Chuyển hướng đến `/login` sau khi đổi thành công

---

## 🧭 Navigation

Ở thanh Navigation, người dùng đã đăng nhập sẽ thấy:

```
👤 [Tên người dùng] ▼
  ├─ 👤 Thông tin cá nhân
  ├─ ✏️ Cập nhật thông tin
  ├─ 🔐 Đổi mật khẩu
  ├─ ─────────────────
  └─ 🚪 Đăng xuất
```

---

## 🔐 Security Considerations

1. **Mật khẩu cũ** - Phải xác thực trước khi cho phép đổi mật khẩu
2. **JWT Token** - Tất cả requests đều cần token trong header `Authorization: Bearer {token}`
3. **HTTPS** - Nên dùng HTTPS cho production (URL avatar phải là HTTPS)
4. **BCrypt** - Mật khẩu được mã hóa bằng BCryptPasswordEncoder
5. **Validation** - Kiểm tra độ dài, định dạng ở cả backend và frontend

---

## 📝 User Entity Changes

Thêm field mới:

```java
@Column(name = "username", unique = true, length = 50)
private String username;
```

**Properties:**
- Độc nhất (unique)
- Tùy chọn (nullable)
- Tối đa 50 ký tự
- Có thể để trống (null)

---

## ✅ Testing Checklist

- [ ] Xem profile - Hiển thị đúng thông tin
- [ ] Cập nhật profile - Lưu dữ liệu thành công
- [ ] Xóa avatar URL - Hiển thị icon mặc định
- [ ] Thay đổi username - Kiểm tra độc nhất
- [ ] Đổi mật khẩu - Yêu cầu mật khẩu cũ đúng
- [ ] Đổi mật khẩu - Xác thực mật khẩu mới ≠ mật khẩu cũ
- [ ] Đổi mật khẩu - Test mật khẩu tối thiểu 6 ký tự
- [ ] Navigation - Dropdown menu hoạt động đúng
- [ ] Logout từ dropdown - Đăng xuất thành công
- [ ] Protected routes - Chuyển hướng nếu chưa đăng nhập

---

## 🐛 Common Issues & Solutions

### Issue: Avatar URL không hiển thị
**Solution:** 
- Kiểm tra URL có hợp lệ không
- URL phải hỗ trợ CORS policy
- Thử dùng https://via.placeholder.com/150

### Issue: Username bị trùng lặp
**Solution:**
- Mỗi username phải độc nhất
- Chọn username khác
- Tên đăng nhập là tùy chọn, có thể để trống

### Issue: Không thể đổi mật khẩu
**Solution:**
- Mật khẩu cũ phải đúng
- Mật khẩu mới phải khác mật khẩu cũ
- Xác nhận mật khẩu phải trùng với mật khẩu mới

### Issue: Token hết hạn
**Solution:**
- Đăng nhập lại để lấy token mới
- Token được lưu trong localStorage
- Xóa token cũ khi logout

---

## 📚 Related Files

- [Backend User Entity](./backend/src/main/java/group6/it/ou/sportfacilitybooking/entity/User.java)
- [Backend AuthService](./backend/src/main/java/group6/it/ou/sportfacilitybooking/service/AuthService.java)
- [Backend AuthController](./backend/src/main/java/group6/it/ou/sportfacilitybooking/controller/AuthController.java)
- [Frontend UserProfile](./frontend/src/components/UserProfile.js)
- [Frontend EditProfile](./frontend/src/components/EditProfile.js)
- [Frontend ChangePassword](./frontend/src/components/ChangePassword.js)
- [Frontend AuthContext](./frontend/src/context/AuthContext.js)
- [Frontend Navigation](./frontend/src/components/Navigation.js)
