import api from './api';

export const cloudinaryService = {
  /**
   * Upload facility image
   * @param {File} file - Image file to upload
   * @returns {Promise} Upload response with image details
   */
  uploadFacilityImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await api.post('/cloudinary/upload/facility', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to upload facility image');
    }
  },

  /**
   * Upload user profile image
   * @param {File} file - Image file to upload
   * @returns {Promise} Upload response with image details
   */
  uploadUserProfileImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await api.post('/cloudinary/upload/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to upload profile image');
    }
  },

  /**
   * Upload review image
   * @param {File} file - Image file to upload
   * @returns {Promise} Upload response with image details
   */
  uploadReviewImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await api.post('/cloudinary/upload/review', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to upload review image');
    }
  },

  /**
   * Upload image with custom folder
   * @param {File} file - Image file to upload
   * @param {string} folder - Folder path (optional)
   * @returns {Promise} Upload response with image details
   */
  uploadImage: async (file, folder = null) => {
    const formData = new FormData();
    formData.append('file', file);
    if (folder) {
      formData.append('folder', folder);
    }
    
    try {
      const response = await api.post('/cloudinary/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to upload image');
    }
  },

  /**
   * Delete image from Cloudinary
   * @param {string} publicId - Public ID of the image to delete
   * @returns {Promise} Delete response
   */
  deleteImage: async (publicId) => {
    try {
      const response = await api.delete(`/cloudinary/delete/${publicId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete image');
    }
  },

  /**
   * Get secure URL for an image
   * @param {string} publicId - Public ID of the image
   * @returns {Promise} Secure URL
   */
  getSecureUrl: async (publicId) => {
    try {
      const response = await api.get(`/cloudinary/secure-url/${publicId}`);
      return response.data.secureUrl;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get secure URL');
    }
  },

  /**
   * Validate file before upload
   * @param {File} file - File to validate
   * @param {number} maxSizeMB - Maximum file size in MB
   * @returns {Object} { isValid: boolean, error: string }
   */
  validateFile: (file, maxSizeMB = 10) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    const maxBytes = maxSizeMB * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: `Invalid file type. Allowed types: ${allowedTypes.join(', ')}`,
      };
    }

    if (file.size > maxBytes) {
      return {
        isValid: false,
        error: `File size exceeds ${maxSizeMB}MB limit`,
      };
    }

    return { isValid: true, error: null };
  },
};

export default cloudinaryService;
