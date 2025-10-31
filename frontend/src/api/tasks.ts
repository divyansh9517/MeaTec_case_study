import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const taskAPI = {
  getTasks: async () => {
    const response = await axios.get(`${API_BASE_URL}/tasks`, { headers: getAuthHeaders() });
    return response.data;
  },
  createTask: async (task: { title: string; description?: string; status: string }) => {
    const response = await axios.post(`${API_BASE_URL}/tasks`, task, { headers: getAuthHeaders() });
    return response.data;
  },
  updateTask: async (id: string, task: { title: string; description?: string; status: string }) => {
    const response = await axios.put(`${API_BASE_URL}/tasks/${id}`, task, { headers: getAuthHeaders() });
    return response.data;
  },
  deleteTask: async (id: string) => {
    const response = await axios.delete(`${API_BASE_URL}/tasks/${id}`, { headers: getAuthHeaders() });
    return response.data;
  },
};
