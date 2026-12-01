import axios from 'axios';

export const API_ORIGIN = 'http://localhost:8000';

const api = axios.create({
  baseURL: `${API_ORIGIN}/api`,
  withCredentials: true,
  withXSRFToken: true, // send the Sanctum XSRF-TOKEN cookie to the Laravel server (port 8000)
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export default api;
