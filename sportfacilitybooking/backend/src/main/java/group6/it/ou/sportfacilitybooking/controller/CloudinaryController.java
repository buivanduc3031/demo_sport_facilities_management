package group6.it.ou.sportfacilitybooking.controller;

import group6.it.ou.sportfacilitybooking.dto.CloudinaryUploadResponse;
import group6.it.ou.sportfacilitybooking.exception.FileUploadException;
import group6.it.ou.sportfacilitybooking.service.CloudinaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/cloudinary")
public class CloudinaryController {

    @Autowired
    private CloudinaryService cloudinaryService;

    /**
     * Upload facility image
     * POST /api/cloudinary/upload/facility
     */
    @PostMapping("/upload/facility")
    public ResponseEntity<?> uploadFacilityImage(@RequestParam("file") MultipartFile file) {
        try {
            CloudinaryUploadResponse response = cloudinaryService.uploadFacilityImage(file);
            return ResponseEntity.ok(response);
        } catch (FileUploadException e) {
            System.err.println("File upload error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(buildErrorResponse(e.getMessage()));
        } catch (Exception e) {
            System.err.println("Unexpected error during file upload: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(buildErrorResponse("An unexpected error occurred"));
        }
    }

    /**
     * Upload user profile image
     * POST /api/cloudinary/upload/profile
     */
    @PostMapping("/upload/profile")
    public ResponseEntity<?> uploadUserProfileImage(@RequestParam("file") MultipartFile file) {
        try {
            CloudinaryUploadResponse response = cloudinaryService.uploadUserProfileImage(file);
            return ResponseEntity.ok(response);
        } catch (FileUploadException e) {
            System.err.println("Profile image upload error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(buildErrorResponse(e.getMessage()));
        } catch (Exception e) {
            System.err.println("Unexpected error during profile image upload: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(buildErrorResponse("An unexpected error occurred"));
        }
    }

    /**
     * Upload review image
     * POST /api/cloudinary/upload/review
     */
    @PostMapping("/upload/review")
    public ResponseEntity<?> uploadReviewImage(@RequestParam("file") MultipartFile file) {
        try {
            CloudinaryUploadResponse response = cloudinaryService.uploadReviewImage(file);
            return ResponseEntity.ok(response);
        } catch (FileUploadException e) {
            System.err.println("Review image upload error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(buildErrorResponse(e.getMessage()));
        } catch (Exception e) {
            System.err.println("Unexpected error during review image upload: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(buildErrorResponse("An unexpected error occurred"));
        }
    }

    /**
     * Generic upload endpoint with custom folder
     * POST /api/cloudinary/upload?folder=custom_folder
     */
    @PostMapping("/upload")
    public ResponseEntity<?> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "folder", required = false) String folder) {
        try {
            CloudinaryUploadResponse response = cloudinaryService.uploadFile(file, folder);
            return ResponseEntity.ok(response);
        } catch (FileUploadException e) {
            System.err.println("File upload error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(buildErrorResponse(e.getMessage()));
        } catch (Exception e) {
            System.err.println("Unexpected error during file upload: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(buildErrorResponse("An unexpected error occurred"));
        }
    }

    /**
     * Delete file from Cloudinary
     * DELETE /api/cloudinary/delete/{publicId}
     */
    @DeleteMapping("/delete/{publicId}")
    public ResponseEntity<?> deleteFile(@PathVariable String publicId) {
        try {
            cloudinaryService.deleteFile(publicId);
            Map<String, String> response = new HashMap<>();
            response.put("message", "File deleted successfully");
            return ResponseEntity.ok(response);
        } catch (FileUploadException e) {
            System.err.println("File deletion error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(buildErrorResponse(e.getMessage()));
        } catch (Exception e) {
            System.err.println("Unexpected error during file deletion: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(buildErrorResponse("An unexpected error occurred"));
        }
    }

    /**
     * Get secure URL for a public ID
     * GET /api/cloudinary/secure-url/{publicId}
     */
    @GetMapping("/secure-url/{publicId}")
    public ResponseEntity<?> getSecureUrl(@PathVariable String publicId) {
        try {
            String secureUrl = cloudinaryService.getSecureUrl(publicId);
            Map<String, String> response = new HashMap<>();
            response.put("secureUrl", secureUrl);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.err.println("Error getting secure URL: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(buildErrorResponse("Failed to get secure URL"));
        }
    }

    /**
     * Build error response
     */
    private Map<String, Object> buildErrorResponse(String message) {
        Map<String, Object> errorResponse = new HashMap<>();
        errorResponse.put("error", true);
        errorResponse.put("message", message);
        return errorResponse;
    }
}
