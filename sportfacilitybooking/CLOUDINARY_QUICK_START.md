# Cloudinary Integration - Quick Reference

## 🚀 Quick Start (3 Steps)

### 1. Get Credentials from Cloudinary
- Go to https://cloudinary.com/console
- Copy your `cloud_name`, `api_key`, and `api_secret`

### 2. Update Backend Configuration
Edit `backend/src/main/resources/application.properties`:
```properties
cloudinary.cloud-name=your_cloud_name
cloudinary.api-key=your_api_key
cloudinary.api-secret=your_api_secret
```

### 3. Build Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

---

## 📡 Available Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/cloudinary/upload/facility` | Upload facility image |
| POST | `/api/cloudinary/upload/profile` | Upload user profile image |
| POST | `/api/cloudinary/upload/review` | Upload review image |
| POST | `/api/cloudinary/upload` | Generic upload with custom folder |
| DELETE | `/api/cloudinary/delete/{publicId}` | Delete image |
| GET | `/api/cloudinary/secure-url/{publicId}` | Get secure URL |

---

## 💡 Backend Integration

### Using CloudinaryService in Your Service Class

```java
@Autowired
private CloudinaryService cloudinaryService;

// Upload facility image
CloudinaryUploadResponse response = cloudinaryService.uploadFacilityImage(multipartFile);
String imageUrl = response.getSecureUrl();

// Delete image
cloudinaryService.deleteFile(imagePublicId);
```

---

## ⚛️ Frontend Integration

### Import CloudinaryService

```javascript
import cloudinaryService from '../services/cloudinaryService';

// Upload facility image
const response = await cloudinaryService.uploadFacilityImage(file);

// Upload profile image
const response = await cloudinaryService.uploadUserProfileImage(file);

// Upload review image
const response = await cloudinaryService.uploadReviewImage(file);

// Delete image
await cloudinaryService.deleteImage(publicId);

// Validate file before upload
const validation = cloudinaryService.validateFile(file, 10); // 10MB limit
if (!validation.isValid) {
  console.error(validation.error);
}
```

---

## 🎯 Upload Response Object

```javascript
{
  publicId: "sportfacilitybooking/facilities/uuid_timestamp.jpg",
  url: "http://res.cloudinary.com/...",
  secureUrl: "https://res.cloudinary.com/...",  // Use this one
  filename: "uuid_timestamp.jpg",
  bytes: 102400,
  width: 1920,
  height: 1080,
  format: "jpg",
  resourceType: "image"
}
```

---

## 📋 File Constraints

- **Max Size**: 10 MB
- **Allowed Types**: 
  - image/jpeg
  - image/png
  - image/gif
  - image/webp

---

## 🔍 Where to Use

### Facility Management
- Upload facility images during facility creation/update
- Display images in facility details
- Delete old images when replacing with new ones

### User Profiles
- Upload profile pictures during registration/profile update
- Store the `secureUrl` in database
- Display in user dashboard

### Reviews
- Allow users to attach images to reviews
- Store image URL with review record
- Display in review list

---

## 📝 Database Integration

When storing images in your database:

```java
@Entity
public class Facility {
    // ... existing fields ...
    
    @Column
    private String imageUrl;  // Store secureUrl here
    
    @Column
    private String imagePublicId;  // Store publicId for deletion
}
```

Update entity:
```java
facility.setImageUrl(response.getSecureUrl());
facility.setImagePublicId(response.getPublicId());
```

---

## ❌ Error Handling

```javascript
try {
  const response = await cloudinaryService.uploadFacilityImage(file);
} catch (error) {
  console.error(error.message); // e.g., "File type 'video/mp4' is not allowed"
}
```

---

## 🧪 Testing with Postman

1. Create new POST request to `http://localhost:8081/api/cloudinary/upload/facility`
2. Go to Body → form-data
3. Add key `file` (select File type)
4. Select an image file
5. Send request
6. Verify response contains `secureUrl`

---

## 📚 Complete Documentation

See [CLOUDINARY_SETUP.md](./CLOUDINARY_SETUP.md) for full documentation.

---

## ⚡ Implementation Checklist

- [x] Cloudinary dependency added to pom.xml
- [x] CloudinaryConfig class created
- [x] CloudinaryService with upload/delete logic
- [x] CloudinaryController with REST endpoints
- [x] DTOs for request/response
- [x] Exception handling
- [x] Frontend service methods
- [x] File validation (frontend & backend)
- [x] Comprehensive documentation

**Ready to use!** Just add your credentials and start uploading.

