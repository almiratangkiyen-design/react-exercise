import axios from 'axios';
import api, { API_ORIGIN } from './axios';

export const getPosts = async () => {
  const response = await api.get('/posts');
  return response.data;
};

export const createPost = async (message) => {
  // Sanctum CSRF handshake (needed even for guests because the API is stateful)
  await axios.get(`${API_ORIGIN}/sanctum/csrf-cookie`, { withCredentials: true });

  const response = await api.post('/posts', { message });
  return response.data;
};
