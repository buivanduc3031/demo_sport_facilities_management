import apiClient from './api';

const facilityService = {
  // Lấy danh sách sân
  getFacilities: (page = 0, size = 10, search = '') => {
    return apiClient.get('/api/facilities', {
      params: { page, size, search },
    });
  },

  // Lấy chi tiết sân
  getFacilityDetail: (id) => {
    return apiClient.get(`/api/facilities/${id}`);
  },

  // Lấy danh sách sân theo chủ sân
  getOwnerFacilities: (ownerId) => {
    return apiClient.get(`/api/facilities/owner/${ownerId}`);
  },

  // Tạo sân (yêu cầu authentication)
  createFacility: (data, ownerId) => {
    return apiClient.post('/api/facilities', data, {
      params: { ownerId }
    });
  },

  // Cập nhật sân (yêu cầu authentication)
  updateFacility: (id, data) => {
    return apiClient.put(`/api/facilities/${id}`, data);
  },

  // Xóa sân (yêu cầu authentication)
  deleteFacility: (id) => {
    return apiClient.delete(`/api/facilities/${id}`);
  },
};

export default facilityService;
