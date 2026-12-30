import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/app-error.js';

export function authenticateAccessToken(request, _response, next) {
  const authorization = request.get('authorization');
  const match = typeof authorization === 'string'
    ? authorization.match(/^Bearer\s+(.+)$/i)
    : null;

  if (!match) {
    next(new AppError(401, 'AUTHENTICATION_REQUIRED', 'Authentication is required'));
    return;
  }

  try {
    const claims = jwt.verify(match[1], env.JWT_ACCESS_SECRET, { algorithms: ['HS256'] });

    if (
      typeof claims === 'string'
      || claims.tokenType !== 'access'
      || (typeof claims.sub !== 'string' && typeof claims.sub !== 'number')
      || !['USER', 'ADMIN'].includes(claims.role)
    ) {
      throw new Error('Invalid access token claims');
    }

    request.auth = { userId: String(claims.sub), role: claims.role };
    next();
  } catch {
    next(new AppError(401, 'INVALID_ACCESS_TOKEN', 'Access token is invalid or expired'));
  }
}

export function requireRole(...roles) {
  return (request, _response, next) => {
    if (!request.auth || !roles.includes(request.auth.role)) {
      next(new AppError(403, 'FORBIDDEN', 'You do not have permission to perform this action'));
      return;
    }

    next();
  };
}
