const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export async function apiRequest(path, { body, headers, accessToken, ...options } = {}) {
  const isFormData = body instanceof FormData;
  const requestHeaders = new Headers(headers);

  if (body !== undefined && !isFormData && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }
  if (accessToken) requestHeaders.set('Authorization', `Bearer ${accessToken}`);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: requestHeaders,
    body: body === undefined || isFormData ? body : JSON.stringify(body),
  });

  if (response.status === 204) {
    return null;
  }

  let payload;

  try {
    payload = await response.json();
  } catch {
    if (!response.ok) {
      throw new ApiError(response.status, 'HTTP_ERROR', `API request failed with status ${response.status}`);
    }

    throw new ApiError(response.status, 'INVALID_RESPONSE', 'API returned an invalid JSON response');
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      typeof payload?.error?.code === 'string' ? payload.error.code : 'HTTP_ERROR',
      typeof payload?.error?.message === 'string'
        ? payload.error.message
        : `API request failed with status ${response.status}`,
    );
  }

  if (!payload || typeof payload !== 'object' || !Object.hasOwn(payload, 'data')) {
    throw new ApiError(response.status, 'INVALID_RESPONSE', 'API response is missing the data field');
  }

  return payload.data;
}
