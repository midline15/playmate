import { AppError } from '../utils/app-error.js';

export function validateRequest(schema) {
  return (request, _response, next) => {
    const result = schema.safeParse(request.body);

    if (!result.success) {
      next(new AppError(400, 'VALIDATION_ERROR', 'Request validation failed'));
      return;
    }

    request.body = result.data;
    next();
  };
}
