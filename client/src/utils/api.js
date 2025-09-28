import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:4000/api',
  timeout: 5000
});

// attach JWT if exists
API.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = 'Bearer ' + token;
  return cfg;
});

export default API;
