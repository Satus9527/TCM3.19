import request from '@/utils/request'

export const synergyAPI = {
    // 分析药材协同作用
    analyze: (medicineIds) => request.post('/api/synergy/analyze', { medicineIds })
}