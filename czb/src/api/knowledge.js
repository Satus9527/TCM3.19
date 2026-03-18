import request from '@/utils/request'

export const knowledgeAPI = {
    getList: (params) => request.get('/api/knowledge', { params }),
    getDetail: (id) => request.get(`/api/knowledge/${id}`),
    search: (data) => request.post('/api/knowledge/search', data)
}