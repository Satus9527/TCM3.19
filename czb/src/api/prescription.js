import request from '@/utils/request'

export const prescriptionAPI = {
    analyze: (data) => request.post('/api/prescriptions/analyze', data),
    save: (data) => request.post('/api/prescriptions', data),
    getList: (params) => request.get('/api/prescriptions', { params }),
    getDetail: (id) => request.get(`/api/prescriptions/${id}`),
    delete: (id) => request.delete(`/api/prescriptions/${id}`),
    export: (id) => request.get(`/api/prescriptions/${id}/export`, { responseType: 'blob' })
}