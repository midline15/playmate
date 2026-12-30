import { REFRESH_COOKIE_NAME, clearRefreshCookie, setRefreshCookie } from '../utils/auth-cookie.js';
import * as authService from '../services/auth.service.js';

function sendAuthResult(response, result) {
  setRefreshCookie(response, result.refreshToken);
  const { refreshToken: _refreshToken, ...data } = result;
  response.json({ data });
}

export async function signup(request, response) {
  sendAuthResult(response, await authService.signup(request.body));
}

export async function login(request, response) {
  sendAuthResult(response, await authService.login(request.body));
}

export async function refresh(request, response) {
  sendAuthResult(response, await authService.refresh(request.cookies[REFRESH_COOKIE_NAME]));
}

export async function logout(request, response) {
  await authService.logout(request.cookies[REFRESH_COOKIE_NAME]);
  clearRefreshCookie(response);
  response.status(204).end();
}
