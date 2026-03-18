import request from '@/utils/request'

export const collectionAPI = {
    // 获取收藏列表（多态）
    getList: (params) => request.get('/api/content/collections', { params }),
    // 添加收藏
    add: (data) => request.post('/api/content/collections', {
        content_type: data.content_type, // 'medicine' 或 'formula'
        content_id: data.content_id
    }),
    // 删除收藏
    remove: (collectionId) => request.delete(`/api/content/collections/${collectionId}`)
}