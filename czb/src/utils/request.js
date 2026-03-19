// request.js
import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'
import store from '@/store'

const request = axios.create({
    baseURL: import.meta.env.VITE_APP_API_BASE_URL || 'http://localhost:3000',
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' }
})

request.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) config.headers.Authorization = `Bearer ${token}`
        return config
    },
    (error) => Promise.reject(error)
)

request.interceptors.response.use(
    (response) => {
        // 新增：如果请求配置了 returnFullResponse，则直接返回完整响应
        if (response.config.returnFullResponse) {
            return response
        }

        const res = response.data
        // 1. 如果返回的是数组（某些列表接口直接返回数组），直接返回
        if (Array.isArray(res)) {
            return res
        }
        // 2. 如果包含 data 字段且 data 是数组，返回 data（如 { data: [...] }）
        if (res && Array.isArray(res.data)) {
            return res.data
        }
        // 3. 如果包含 code===200 或 success===true，返回 data 部分
        if ((res.code !== undefined && res.code === 200) || (res.success !== undefined && res.success === true)) {
            return res.data !== undefined ? res.data : res
        }
        // 4. 如果包含 message 且 data 存在（如 { message, data }），视为成功
        if (res.message && res.data !== undefined) {
            return res.data
        }
        // 5. 业务失败
        const msg = res.message || res.error?.message || '请求失败'
        ElMessage.error(msg)
        return Promise.reject(new Error(msg))
    },
    (error) => {
        // 原有错误处理不变
        if (error.response?.status === 401) {
            localStorage.removeItem('token')
            store.commit('CLEAR_USER_INFO')
            if (router.currentRoute.value.path !== '/login') {
                router.push('/login')
                ElMessage.error('登录已过期，请重新登录')
            }
        } else if (error.response?.status === 409) {
            return Promise.reject(error)
        } else {
            ElMessage.error(error.response?.data?.message || '网络错误')
        }
        return Promise.reject(error)
    }
)

export default request