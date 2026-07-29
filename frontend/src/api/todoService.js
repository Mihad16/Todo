import axios from 'axios';

// Base API endpoint targeting Django backend REST server
const API_URL = 'http://127.0.0.1:8000/api/todos/';

// Create an Axios instance with pre-configured headers
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fetch all Todo items from Django backend
export const getTodos = () => api.get('');

// Create a new Todo item in Django database
export const createTodo = (todoData) => api.post('', todoData);

// Update an existing Todo item by ID
export const updateTodo = (id, todoData) => api.put(`${id}/`, todoData);

// Delete a Todo item by ID
export const deleteTodo = (id) => api.delete(`${id}/`);

export default api;
