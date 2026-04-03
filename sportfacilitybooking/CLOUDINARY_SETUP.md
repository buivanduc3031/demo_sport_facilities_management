# Cloudinary Image Upload Integration Guide

This document provides complete setup and usage instructions for the Cloudinary image upload functionality in the Sport Facility Booking application.

## 📋 Table of Contents

1. [Setup Instructions](#setup-instructions)
2. [Backend Configuration](#backend-configuration)
3. [Frontend Implementation](#frontend-implementation)
4. [API Endpoints](#api-endpoints)
5. [Usage Examples](#usage-examples)
6. [Error Handling](#error-handling)

---

## 🚀 Setup Instructions

### Step 1: Create a Cloudinary Account

1. Visit [Cloudinary Console](https://cloudinary.com/console)
2. Sign up for a free account
3. Verify your email
4. Navigate to Dashboard to get your credentials:
   - **Cloud Name**
   - **API Key**
   - **API Secret**

### Step 2: Configure Backend Credentials

Update `backend/src/main/resources/application.properties`:

```properties
cloudinary.cloud-name=your_cloud_name
cloudinary.api-key=your_api_key
cloudinary.api-secret=your_api_secret
```

Replace `your_cloud_name`, `your_api_key`, and `your_api_secret` with your actual Cloudinary credentials.

### Step 3: Build and Run Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The Cloudinary SDK will be installed automatically through Maven.

---

## ⚙️ Backend Configuration

### Architecture Overview

```
CloudinaryConfig (Bean Configuration)
    ↓
    Cloudinary SDK Bean
    ↓
CloudinaryService (Business Logic)
    ↓
CloudinaryController (Endpoints)
```

### Files Created

| File | Purpose |
|------|---------|
| `config/CloudinaryConfig.java` | Initializes Cloudinary bean with credentials |
| `service/CloudinaryService.java` | Handles upload, delete, and file operations |
| `controller/CloudinaryController.java` | REST endpoints for file operations |
| `dto/CloudinaryUploadResponse.java` | Response DTO for upload operations |
| `exception/FileUploadException.java` | Custom exception for upload errors |

### Key Features

- **File Validation**: Checks file size and MIME type before upload
- **Unique Naming**: Generates unique filenames to prevent conflicts
- **Folder Organization**: Separates uploads by type (facilities, users, reviews)
- **Secure URLs**: Generates secure URLs for sensitive content
- **Error Handling**: Comprehensive error handling and logging

---

## 💻 Frontend Implementation

### Service Methods

The `cloudinaryService` in `frontend/src/services/cloudinaryService.js` provides:

| Method | Purpose |
|--------|---------|
| `uploadFacilityImage(file)` | Upload facility images |
| `uploadUserProfileImage(file)` | Upload user profile images |
| `uploadReviewImage(file)` | Upload review images |
| `uploadImage(file, folder)` | Generic upload with custom folder |
| `deleteImage(publicId)` | Delete image from Cloudinary |
| `getSecureUrl(publicId)` | Get secure URL for image |
| `validateFile(file, maxSizeMB)` | Client-side file validation |

---

## 🔌 API Endpoints

### Facility Image Upload

**POST** `/api/cloudinary/upload/facility`

**Request:**
```
Content-Type: multipart/form-data
Body: file (binary)
```

**Response (200 OK):**
```json
{
  "publicId": "sportfacilitybooking/facilities/550e8400-e29b-41d4-a716-446655440000_1648567890123.jpg",
  "url": "http://res.cloudinary.com/...",
  "secureUrl": "https://res.cloudinary.com/...",
  "filename": "550e8400-e29b-41d4-a716-446655440000_1648567890123.jpg",
  "bytes": 102400,
  "width": 1920,
  "height": 1080,
  "format": "jpg",
  "resourceType": "image"
}
```

### User Profile Image Upload

**POST** `/api/cloudinary/upload/profile`

**Request:**
```
Content-Type: multipart/form-data
Body: file (binary)
```

**Response (200 OK):**
Same as facility upload

### Review Image Upload

**POST** `/api/cloudinary/upload/review`

**Request:**
```
Content-Type: multipart/form-data
Body: file (binary)
```

**Response (200 OK):**
Same as facility upload

### Generic Upload

**POST** `/api/cloudinary/upload?folder=custom_folder`

**Request:**
```
Content-Type: multipart/form-data
Body: file (binary), folder (optional)
```

**Response (200 OK):**
Same as facility upload

### Delete Image

**DELETE** `/api/cloudinary/delete/{publicId}`

**Response (200 OK):**
```json
{
  "message": "File deleted successfully"
}
```

### Get Secure URL

**GET** `/api/cloudinary/secure-url/{publicId}`

**Response (200 OK):**
```json
{
  "secureUrl": "https://res.cloudinary.com/..."
}
```

---

## 📝 Usage Examples

### Backend Service Usage

```java
@Service
public class FacilityService {

    @Autowired
    private CloudinaryService cloudinaryService;

    public void updateFacilityImage(Long facilityId, MultipartFile imageFile) {
        // Upload image
        CloudinaryUploadResponse response = cloudinaryService.uploadFacilityImage(imageFile);
        
        // Save URL to database
        Facility facility = facilityRepository.findById(facilityId).orElseThrow();
        facility.setImageUrl(response.getSecureUrl());
        facility.setImagePublicId(response.getPublicId());
        facilityRepository.save(facility);
    }

    public void deleteFacilityImage(String publicId) {
        cloudinaryService.deleteFile(publicId);
    }
}
```

### Frontend Component Usage

#### Using in React Component

```jsx
import { useState } from 'react';
import cloudinaryService from '../services/cloudinaryService';

function FacilityImageUpload() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file
    const validation = cloudinaryService.validateFile(file, 10);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Upload facility image
      const response = await cloudinaryService.uploadFacilityImage(file);
      setUploadedImage({
        url: response.secureUrl,
        publicId: response.publicId,
        name: response.filename
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!uploadedImage) return;

    setLoading(true);
    try {
      await cloudinaryService.deleteImage(uploadedImage.publicId);
      setUploadedImage(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={loading}
      />
      
      {loading && <p>Uploading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {uploadedImage && (
        <div>
          <img src={uploadedImage.url} alt="Uploaded" style={{ maxWidth: '300px' }} />
          <button onClick={handleDelete} disabled={loading}>Delete Image</button>
        </div>
      )}
    </div>
  );
}

export default FacilityImageUpload;
```

#### Using in Profile Update

```jsx
import cloudinaryService from '../services/cloudinaryService';

async function updateUserProfile(userId, profileData) {
  let imageUrl = profileData.profileImage;

  // If new image is selected
  if (profileData.newImageFile) {
    try {
      const uploadResponse = await cloudinaryService.uploadUserProfileImage(
        profileData.newImageFile
      );
      imageUrl = uploadResponse.secureUrl;
    } catch (error) {
      console.error('Image upload failed:', error);
      throw error;
    }
  }

  // Update user with new image URL
  const response = await userService.updateUser(userId, {
    ...profileData,
    profileImageUrl: imageUrl
  });

  return response;
}
```

#### Using in Review Image Upload

```jsx
async function submitReview(facilityId, reviewData, reviewImageFile) {
  let imageUrl = null;

  if (reviewImageFile) {
    try {
      const uploadResponse = await cloudinaryService.uploadReviewImage(
        reviewImageFile
      );
      imageUrl = uploadResponse.secureUrl;
    } catch (error) {
      console.error('Review image upload failed:', error);
      throw error;
    }
  }

  const response = await reviewService.createReview({
    facilityId,
    ...reviewData,
    imageUrl
  });

  return response;
}
```

---

## ⚠️ Error Handling

### Common Errors and Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| Invalid credentials | Wrong API key/secret | Verify credentials in `application.properties` |
| File size exceeds limit | File > 10MB | Reduce file size or increase limit in properties |
| Unsupported file type | Non-image file | Ensure file is JPEG, PNG, GIF, or WebP |
| Network timeout | Slow connection | Retry upload with better connection |
| Cloudinary service down | Service unavailable | Check Cloudinary status page |

### Error Response Format

**400 Bad Request:**
```json
{
  "error": true,
  "message": "File size exceeds maximum limit of 10485760 bytes"
}
```

**500 Internal Server Error:**
```json
{
  "error": true,
  "message": "An unexpected error occurred"
}
```

### Frontend Error Handling

```jsx
try {
  const response = await cloudinaryService.uploadFacilityImage(file);
  // Handle success
} catch (error) {
  console.error('Upload error:', error.message);
  // Display user-friendly error message
  setErrorMessage(error.message);
}
```

---

## 🔒 Security Considerations

1. **API Secret**: Never expose your API Secret in frontend code
2. **Credentials Storage**: Keep credentials in `.properties` files (not in version control)
3. **Signed URLs**: Use signed URLs for sensitive images
4. **File Validation**: Always validate files on both client and server
5. **Access Control**: Implement role-based access to image upload endpoints

---

## 📚 Resources

- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Cloudinary JavaScript SDK](https://cloudinary.com/documentation/javascript_integration)
- [Cloudinary Upload API](https://cloudinary.com/documentation/image_upload_api_reference)
- [Best Practices](https://cloudinary.com/documentation/image_best_practices)

---

## 🎯 Configuration File Locations

```
sportfacilitybooking/
├── backend/
│   ├── src/main/resources/
│   │   └── application.properties          ← Add credentials here
│   └── src/main/java/group6/it/ou/sportfacilitybooking/
│       ├── config/
│       │   └── CloudinaryConfig.java
│       ├── controller/
│       │   └── CloudinaryController.java
│       ├── service/
│       │   └── CloudinaryService.java
│       ├── dto/
│       │   └── CloudinaryUploadResponse.java
│       └── exception/
│           └── FileUploadException.java
└── frontend/src/services/
    └── cloudinaryService.js
```

---

## ✅ Testing Checklist

- [ ] Backend builds without errors
- [ ] Cloudinary credentials correctly configured
- [ ] Facility image upload works
- [ ] User profile image upload works
- [ ] Review image upload works
- [ ] Image deletion works
- [ ] Error handling displays correctly
- [ ] Frontend validation works
- [ ] Images display correctly in application
- [ ] Secure URLs are used for sensitive content

---

## 📞 Support

For issues or questions:
1. Check the [Cloudinary FAQ](https://cloudinary.com/documentation/faq)
2. Review error logs in `backend/logs/sportfacilitybooking.log`
3. Check browser console for frontend errors
4. Verify credentials in Cloudinary Dashboard

