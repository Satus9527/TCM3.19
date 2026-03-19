// medicine.js
import request from '@/utils/request'

export const medicineAPI = {
    // 新增 returnFullResponse 参数，用于获取完整响应（包含 headers）
    search: (params, returnFullResponse = false) =>
        request.get('/api/medicines', {
            params,
            returnFullResponse  // 该属性会传递给拦截器
        }),
    getDetail: (id) => request.get(`/api/medicines/${id}`),
    getCategories: () => request.get('/api/medicine-categories'),
    getProperties: () => request.get('/api/medicine-properties'),
    getEfficacies: () => request.get('/api/medicine-efficacies')
}