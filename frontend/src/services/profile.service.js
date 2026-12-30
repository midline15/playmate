import { apiRequest } from './api.js';

export function getMyProfile(accessToken) {
  return apiRequest('/api/users/me', { accessToken });
}

export function updateMyProfile(changes, accessToken) {
  return apiRequest('/api/users/me', { method: 'PATCH', body: changes, accessToken });
}
