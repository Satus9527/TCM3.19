import request from '@/utils/request'

export const learningAPI = {
    getRecords: (params) => request.get('/api/learning/records', { params }),
    addRecord: (data) => request.post('/api/learning/records', data).then(res => res.data),
    updateRecord: (id, data) => request.put(`/api/learning/records/${id}`, data).then(res => res.data),
    deleteRecord: (id) => request.delete(`/api/learning/records/${id}`).then(res => res.data)
}