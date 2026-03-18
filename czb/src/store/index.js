import { createStore } from 'vuex'

export default createStore({
    state: {
        user: {
            isLoggedIn: false,
            info: null
        }
    },
    mutations: {
        SET_USER_INFO(state, userInfo) {
            state.user.info = userInfo
            state.user.isLoggedIn = true
            console.log('SET_USER_INFO:', userInfo)
        },
        CLEAR_USER_INFO(state) {
            state.user.info = null
            state.user.isLoggedIn = false
            console.log('CLEAR_USER_INFO')
        }
    },
    actions: {
        login({ commit }, userInfo) {
            return new Promise((resolve) => {
                console.log('登录 action 执行:', userInfo)

                // 保存用户信息到 store
                commit('SET_USER_INFO', userInfo)

                // 注意：登录时 token 已在 Login.vue 中保存，这里不再重复保存
                // 但为了兼容，如果 login action 也需要保存，可在此保存
                // 实际登录页已保存 token，这里只保存用户信息到 localStorage
                localStorage.setItem('user-info', JSON.stringify(userInfo))

                console.log('用户信息已保存到 localStorage')
                resolve(userInfo)
            })
        },
        logout({ commit }) {
            commit('CLEAR_USER_INFO')
            localStorage.removeItem('token')      // 统一使用 token
            localStorage.removeItem('user-info')
            console.log('退出登录完成')
        }
    },
    getters: {
        isLoggedIn: state => {
            // 同时检查 store 状态和 localStorage 中的 token
            const hasToken = !!localStorage.getItem('token')
            const status = state.user.isLoggedIn || hasToken
            console.log('isLoggedIn getter:', status)
            return status
        },
        userInfo: state => {
            const info = state.user.info || JSON.parse(localStorage.getItem('user-info') || '{}')
            console.log('userInfo getter:', info)
            return info
        }
    }
})