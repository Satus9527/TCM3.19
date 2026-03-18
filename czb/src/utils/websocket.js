class WebSocketService {
    constructor() {
        this.socket = null
        this.reconnectAttempts = 0
        this.maxReconnectAttempts = 5
        this.reconnectInterval = 3000
        this.messageHandlers = []    // 存储消息处理器
    }

    // 连接 WebSocket（直接使用 token）
    connect() {
        const token = localStorage.getItem('token')
        if (!token) {
            console.warn('未登录，无法建立 WebSocket 连接')
            return
        }

        const wsBaseUrl = import.meta.env.VITE_APP_WS_URL || 'ws://localhost:3000'
        // 根据后端实际要求拼接 token，常见方式为查询参数
        const wsUrl = `${wsBaseUrl}/api/simulation?token=${token}`

        try {
            this.socket = new WebSocket(wsUrl)
            this.setupEventHandlers()
        } catch (error) {
            console.error('WebSocket 连接失败:', error)
            this.handleReconnection()
        }
    }

    setupEventHandlers() {
        this.socket.onopen = () => {
            console.log('WebSocket 连接已建立')
            this.reconnectAttempts = 0
        }

        this.socket.onmessage = (event) => {
            try {
                const message = JSON.parse(event.data)
                this.handleMessage(message)
            } catch (e) {
                console.error('解析消息失败:', e)
            }
        }

        this.socket.onclose = () => {
            console.log('WebSocket 连接已关闭')
            this.handleReconnection()
        }

        this.socket.onerror = (error) => {
            console.error('WebSocket 错误:', error)
        }
    }

    // 处理接收到的消息，派发给所有注册的处理器
    handleMessage(message) {
        this.messageHandlers.forEach(handler => {
            try {
                handler(message)
            } catch (e) {
                console.error('消息处理器执行错误:', e)
            }
        })
    }

    // 注册消息处理器（组件调用）
    onMessage(handler) {
        this.messageHandlers.push(handler)
        return () => {
            // 返回取消注册的函数
            this.messageHandlers = this.messageHandlers.filter(h => h !== handler)
        }
    }

    // 发送消息
    send(type, payload) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify({ type, payload }))
        } else {
            console.warn('WebSocket 未连接，消息未发送')
        }
    }

    handleReconnection() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++
            setTimeout(() => {
                console.log(`尝试重新连接... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`)
                this.connect()
            }, this.reconnectInterval)
        }
    }

    disconnect() {
        if (this.socket) {
            this.socket.close()
            this.socket = null
        }
        this.messageHandlers = []
    }
}

// 导出单例
export default new WebSocketService()