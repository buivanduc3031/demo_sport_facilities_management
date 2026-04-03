package group6.it.ou.sportfacilitybooking.dto;

public class CloudinaryUploadResponse {
    private String publicId;
    private String url;
    private String secureUrl;
    private String filename;
    private Long bytes;
    private Integer width;
    private Integer height;
    private String format;
    private String resourceType;

    // Constructor
    public CloudinaryUploadResponse() {
    }

    public CloudinaryUploadResponse(String publicId, String url, String secureUrl, String filename, 
                                   Long bytes, Integer width, Integer height, String format, String resourceType) {
        this.publicId = publicId;
        this.url = url;
        this.secureUrl = secureUrl;
        this.filename = filename;
        this.bytes = bytes;
        this.width = width;
        this.height = height;
        this.format = format;
        this.resourceType = resourceType;
    }

    // Getters and Setters
    public String getPublicId() {
        return publicId;
    }

    public void setPublicId(String publicId) {
        this.publicId = publicId;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getSecureUrl() {
        return secureUrl;
    }

    public void setSecureUrl(String secureUrl) {
        this.secureUrl = secureUrl;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public Long getBytes() {
        return bytes;
    }

    public void setBytes(Long bytes) {
        this.bytes = bytes;
    }

    public Integer getWidth() {
        return width;
    }

    public void setWidth(Integer width) {
        this.width = width;
    }

    public Integer getHeight() {
        return height;
    }

    public void setHeight(Integer height) {
        this.height = height;
    }

    public String getFormat() {
        return format;
    }

    public void setFormat(String format) {
        this.format = format;
    }

    public String getResourceType() {
        return resourceType;
    }

    public void setResourceType(String resourceType) {
        this.resourceType = resourceType;
    }

    // Builder pattern
    public static CloudinaryUploadResponseBuilder builder() {
        return new CloudinaryUploadResponseBuilder();
    }

    public static class CloudinaryUploadResponseBuilder {
        private String publicId;
        private String url;
        private String secureUrl;
        private String filename;
        private Long bytes;
        private Integer width;
        private Integer height;
        private String format;
        private String resourceType;

        public CloudinaryUploadResponseBuilder publicId(String publicId) {
            this.publicId = publicId;
            return this;
        }

        public CloudinaryUploadResponseBuilder url(String url) {
            this.url = url;
            return this;
        }

        public CloudinaryUploadResponseBuilder secureUrl(String secureUrl) {
            this.secureUrl = secureUrl;
            return this;
        }

        public CloudinaryUploadResponseBuilder filename(String filename) {
            this.filename = filename;
            return this;
        }

        public CloudinaryUploadResponseBuilder bytes(Long bytes) {
            this.bytes = bytes;
            return this;
        }

        public CloudinaryUploadResponseBuilder width(Integer width) {
            this.width = width;
            return this;
        }

        public CloudinaryUploadResponseBuilder height(Integer height) {
            this.height = height;
            return this;
        }

        public CloudinaryUploadResponseBuilder format(String format) {
            this.format = format;
            return this;
        }

        public CloudinaryUploadResponseBuilder resourceType(String resourceType) {
            this.resourceType = resourceType;
            return this;
        }

        public CloudinaryUploadResponse build() {
            CloudinaryUploadResponse response = new CloudinaryUploadResponse();
            response.publicId = this.publicId;
            response.url = this.url;
            response.secureUrl = this.secureUrl;
            response.filename = this.filename;
            response.bytes = this.bytes;
            response.width = this.width;
            response.height = this.height;
            response.format = this.format;
            response.resourceType = this.resourceType;
            return response;
        }
    }
}
