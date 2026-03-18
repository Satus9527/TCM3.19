import request from '@/utils/request'

export const uploadAPI = {
    uploadFile: (formData) => request.post('/api/files/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    getFiles: () => request.get('/api/files'),
    deleteFile: (id) => request.delete(`/api/files/${id}`)
}