import request from '@/utils/request'

export const recommendAPI = {
    /**
     * 根据症状推荐方剂
     * @param {Object} data
     * @param {string[]} data.symptoms - 症状列表（必需）
     * @param {string} [data.tongue_desc] - 舌象描述（可选）
     * @param {Object} [data.user_profile] - 用户信息（可选，包含 age, gender, height, weight, medical_history, allergies 等）
     */
    getFormulaRecommendation: (data) => request.post('/api/recommend/formula', data).then(res => res.data)
}