import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const getSpaces = () => api.get('/spaces').then(r => r.data)
export const createSpace = (data) => api.post('/spaces', data).then(r => r.data)
export const getSpace = (id) => api.get(`/spaces/${id}`).then(r => r.data)
export const createPost = (spaceId, data) => api.post(`/spaces/${spaceId}/posts`, data).then(r => r.data)
