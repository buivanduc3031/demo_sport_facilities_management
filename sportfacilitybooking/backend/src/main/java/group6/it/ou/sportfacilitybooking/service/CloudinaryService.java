package group6.it.ou.sportfacilitybooking.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import group6.it.ou.sportfacilitybooking.dto.CloudinaryUploadResponse;
import group6.it.ou.sportfacilitybooking.exception.FileUploadException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;
import java.util.UUID;

@Service
public class CloudinaryService {

    @Autowired
    private Cloudinary cloudinary;

    @Value("${file.upload.max-size}")
    private Long maxFileSize;

    @Value("${file.upload.allowed-types}")
    private String allowedTypes;

    /**
     * Upload a single file to Cloudinary
     * @param file MultipartFile to upload
     * @param folder Cloudinary folder path (optional)
     * @return CloudinaryUploadResponse with upload details
     */
    public CloudinaryUploadResponse uploadFile(MultipartFile file, String folder) {
        try {
            // Validate file
            validateFile(file);

            // Generate unique filename
            String filename = generateUniqueFilename(file.getOriginalFilename());

            // Prepare upload options
            Map uploadOptions = buildUploadOptions(folder, filename);

            // Upload to Cloudinary
            Map uploadResult = cloudinary.uploader().upload(
                    file.getBytes(),
                    uploadOptions
            );

            System.out.println("File uploaded successfully: " + filename);

            // Build response
            CloudinaryUploadResponse.CloudinaryUploadResponseBuilder builder = 
                CloudinaryUploadResponse.builder();
            builder.publicId((String) uploadResult.get("public_id"));
            builder.url((String) uploadResult.get("url"));
            builder.secureUrl((String) uploadResult.get("secure_url"));
            builder.filename(filename);
            builder.bytes((Long) uploadResult.get("bytes"));
            builder.width((Integer) uploadResult.get("width"));
            builder.height((Integer) uploadResult.get("height"));
            builder.format((String) uploadResult.get("format"));
            builder.resourceType((String) uploadResult.get("resource_type"));
            return builder.build();

        } catch (IOException e) {
            System.err.println("Failed to upload file: " + e.getMessage());
            throw new FileUploadException("Failed to upload file: " + e.getMessage(), e);
        }
    }

    /**
     * Upload facility image
     * @param file MultipartFile to upload
     * @return CloudinaryUploadResponse with upload details
     */
    public CloudinaryUploadResponse uploadFacilityImage(MultipartFile file) {
        return uploadFile(file, "facilities");
    }

    /**
     * Upload user profile image
     * @param file MultipartFile to upload
     * @return CloudinaryUploadResponse with upload details
     */
    public CloudinaryUploadResponse uploadUserProfileImage(MultipartFile file) {
        return uploadFile(file, "users/profiles");
    }

    /**
     * Upload review image
     * @param file MultipartFile to upload
     * @return CloudinaryUploadResponse with upload details
     */
    public CloudinaryUploadResponse uploadReviewImage(MultipartFile file) {
        return uploadFile(file, "reviews");
    }

    /**
     * Delete file from Cloudinary
     * @param publicId Public ID of the file to delete
     */
    public void deleteFile(String publicId) {
        try {
            cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
            System.out.println("File deleted successfully: " + publicId);
        } catch (IOException e) {
            System.err.println("Failed to delete file: " + e.getMessage());
            throw new FileUploadException("Failed to delete file: " + e.getMessage(), e);
        }
    }

    /**
     * Get secure URL for a public ID
     * @param publicId Public ID
     * @return Secure URL
     */
    public String getSecureUrl(String publicId) {
        return cloudinary.url()
                .secure(true)
                .generate(publicId);
    }

    /**
     * Validate uploaded file
     * @param file MultipartFile to validate
     */
    private void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new FileUploadException("File is empty");
        }

        if (file.getSize() > maxFileSize) {
            throw new FileUploadException(
                    String.format("File size exceeds maximum limit of %d bytes", maxFileSize)
            );
        }

        String contentType = file.getContentType();
        if (!isAllowedType(contentType)) {
            throw new FileUploadException(
                    String.format("File type '%s' is not allowed. Allowed types: %s", 
                    contentType, allowedTypes)
            );
        }
    }

    /**
     * Check if file type is allowed
     * @param contentType MIME type
     * @return true if allowed
     */
    private boolean isAllowedType(String contentType) {
        String[] allowed = allowedTypes.split(",");
        for (String type : allowed) {
            if (type.trim().equalsIgnoreCase(contentType)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Generate unique filename
     * @param originalFilename Original filename
     * @return Unique filename with UUID
     */
    private String generateUniqueFilename(String originalFilename) {
        String extension = getFileExtension(originalFilename);
        String timestamp = String.valueOf(System.currentTimeMillis());
        return UUID.randomUUID().toString() + "_" + timestamp + extension;
    }

    /**
     * Extract file extension
     * @param filename Filename
     * @return File extension with dot
     */
    private String getFileExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            return "";
        }
        return filename.substring(filename.lastIndexOf("."));
    }

    /**
     * Build upload options for Cloudinary
     * @param folder Folder path
     * @param filename Filename
     * @return Map of upload options
     */
    private Map buildUploadOptions(String folder, String filename) {
        Map options = ObjectUtils.asMap(
                "resource_type", "auto",
                "quality", "auto",
                "fetch_format", "auto"
        );

        if (folder != null && !folder.isEmpty()) {
            options.put("folder", "sportfacilitybooking/" + folder);
            options.put("public_id", filename);
        }

        // Optimization settings
        options.put("transformation", new Object[] {
                ObjectUtils.asMap("quality", "auto", "fetch_format", "auto")
        });

        return options;
    }
}
