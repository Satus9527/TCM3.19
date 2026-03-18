import request from '@/utils/request'

export const userAPI = {
    getInfo: () => request.get('/api/user/info'),
    updateInfo: (data) => request.put('/api/user/info', data),
    getStats: () => request.get('/api/user/stats'),
    getActivities: (limit) => request.get('/api/user/activities', { params: { limit } }),
    getTips: () => request.get('/api/user/tips')
}