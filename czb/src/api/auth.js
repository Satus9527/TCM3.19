import request from '@/utils/request'

export const authAPI = {
    // 登录：至少提供 username/email/phone 之一
    login: (data) => {
        // data 可能包含 { username, email, phone, password }
        return request.post('/api/auth/login', data).then(res => res.data)
    },
    // 注册：必填 username, password, role；可选 email, phone
    register: (data) => {
        // data 应包含 { username, password, role, email?, phone? }
        return request.post('/api/auth/register', data).then(res => res.data)
    },
    refreshToken: () => request.post('/api/auth/refresh').then(res => res.data),
    logout: () => request.post('/api/auth/logout').then(res => res.data),
    getUserInfo: () => request.get('/api/user/info').then(res => res.data)
}