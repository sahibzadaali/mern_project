import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api/items',
});

export const getItems = (page, limit, search) => api.get('/', { params: { page, limit, search } });
export const getItemById = (id) => api.get(`/${id}`);
export const createItem = (data) => api.post('/', data);
export const updateItem = (id, data) => api.put(`/${id}`, data);
export const deleteItem = (id) => api.delete(`/${id}`);
export const register = (data) => api.post('/register', data);
export const login = (data) => api.post('/login', data);

export default api;
