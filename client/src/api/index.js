import axios from 'axios';

// Create an Axios instance
const API = axios.create({
  baseURL: 'http://localhost:3000/api', // Your backend URL
  withCredentials: true, // This is crucial for sending cookies
});

// User API calls
export const registerUser = (userData) => API.post('/user/register', userData);
export const loginUser = (credentials) => API.post('/user/login', credentials);
export const logoutUser = () => API.post('/user/logout');

// Todo API calls
export const getAllTodos = () => API.get('/todo/getTodo');
export const createTodo = (todoData) => API.post('/todo/createTodo', todoData);
export const updateTodo = (id, todoData) => API.put(`/todo/${id}`, todoData);
export const deleteTodo = (id) => API.delete(`/todo/deleteTodo/${id}`);

export default API;