import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000'
})

export const getTasks = () => 
  api.get('/tasks').then(res => res.data)

export const createTask = (title) => 
  api.post('/tasks', { title }).then(res => res.data)

export const toggleTask = (id) => 
  api.patch(`/tasks/${id}`).then(res => res.data)

export const updateTask = (id, title) =>
  api.put(`/tasks/${id}`, { title }).then(res => res.data)

export const deleteTask = (id) => 
  api.delete(`/tasks/${id}`).then(res => res.data)