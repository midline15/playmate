import { apiRequest } from './api.js';

export function signupUser(details) {
  return apiRequest('/api/auth/signup', { method: 'POST', body: details });
}

export function loginUser(credentials) {
  return apiRequest('/api/auth/login', { method: 'POST', body: credentials });
}

export function refreshSession() {
  return apiRequest('/api/auth/refresh', { method: 'POST' });
}

export function logoutUser() {
  return apiRequest('/api/auth/logout', { method: 'POST' });
}
