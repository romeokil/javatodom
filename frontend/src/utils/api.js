import axios from 'axios';

// Configure your Spring Boot backend URL here
const API_BASE_URL = 'http://localhost:8080/api/todos';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const todoApi = {
  // Get all todos
  getAllTodos: async ()=> {
    const response = await api.get('');
    return response.data;
  },

  // Get single todo by ID
  getTodoById: async (id)=> {
    const response = await api.get(`/${id}`);
    return response.data;
  },

  // Create new todo
  createTodo: async (todo)=> {
    const response = await api.post('', todo);
    return response.data;
  },

  // Update existing todo
  updateTodo: async (id, todo) => {
    const response = await api.put(`/${id}`, todo);
    return response.data;
  },

  // Delete todo
  deleteTodo: async (id)=> {
    await api.delete(`/${id}`);
  },
};