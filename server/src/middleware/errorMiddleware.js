export function notFound(_req, res, next) {
  res.status(404);
  const error = new Error('Route not found');
  next(error);
}

export function errorHandler(err, _req, res, _next) {
  const statusCode =
    (res.statusCode && res.statusCode !== 200 ? res.statusCode : 0) ||
    err.statusCode ||
    500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Server error',
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
}
