import request from '@/utils/request'

export const medicineAPI = {
    // 返回完整响应（包含分页信息）
    search: (params) => request.get('/api/medicines', { params }),
    getDetail: (id) => request.get(`/api/medicines/${id}`),
    getCategories: () => request.get('/api/medicine-categories'),
    getProperties: () => request.get('/api/medicine-properties'),
    getEfficacies: () => request.get('/api/medicine-efficacies')
}