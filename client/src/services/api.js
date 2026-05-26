// src/services/api.js - All API calls are here
import axios from 'axios';

// Base URL for all API requests
const API = axios.create({
  baseURL: 'https://event-management-task-4mu5.onrender.com/api' // Uses the proxy setting in package.json
});

// ===== AUTH APIs =====
export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);

// ===== EVENT APIs =====
export const createEvent = (data) => API.post('/events', data);
export const getEvents = () => API.get('/events');

// ===== TASK APIs =====
export const createTask = (data) => API.post('/tasks', data);
export const getAllTasks = () => API.get('/tasks');
export const getMyTasks = (userId) => API.get(`/tasks/my/${userId}`);
export const updateTaskStatus = (id, status) => API.put(`/tasks/${id}`, { status });
export const getSuggestedStaff = () => API.get('/tasks/suggest-staff');

// ===== USER APIs =====
export const getAllUsers = () => API.get('/users');
export const getStaff = () => API.get('/users/staff');
