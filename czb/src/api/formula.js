import request from '@/utils/request'

export const formulaAPI = {
    getList: (params) => request.get('/api/formulas', { params }).then(res => res.data),
    getDetail: (id) => request.get(`/api/formulas/${id}`).then(res => res.data),
    create: (data) => request.post('/api/formulas', data).then(res => res.data),
    update: (id, data) => request.put(`/api/formulas/${id}`, data).then(res => res.data),
    delete: (id) => request.delete(`/api/formulas/${id}`).then(res => res.data)
}