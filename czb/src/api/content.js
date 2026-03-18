import request from '@/utils/request'

export const contentAPI = {
    // 个性化内容（如首页推荐）
    getPersonalized: () => request.get('/api/content/personalized'),
    // 模拟方案等
    getSimulations: () => request.get('/api/content/simulations')
}