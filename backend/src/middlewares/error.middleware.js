export function errorMiddleware(error, _request, response, next) {
  if (response.headersSent) {
    return next(error);
  }

  const statusCode = Number.isInteger(error.statusCode)
    && error.statusCode >= 400
    && error.statusCode <= 599
    ? error.statusCode
    : 500;
  const isServerError = statusCode >= 500;

  response.status(statusCode).json({
    error: {
      code: isServerError
        ? 'INTERNAL_SERVER_ERROR'
        : (typeof error.code === 'string' ? error.code : 'REQUEST_ERROR'),
      message: isServerError ? 'Internal server error' : error.message,
    },
  });
}
