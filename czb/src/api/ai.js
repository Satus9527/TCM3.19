import request from '@/utils/request'

export const aiAPI = {
    // 症状咨询（发送 question 或 symptoms）
    consult: (data) => request.post('/api/consult', data).then(res => res.data),
    // 配伍分析（可能复用 consult）
    analyzeCompatibility: (data) => request.post('/api/consult', { ...data, type: 'analyze' }).then(res => res.data)
}