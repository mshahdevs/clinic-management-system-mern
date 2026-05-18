export const notFound = (req, res, next) => {
  const error = new Error(`Not found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  if (
    err.message.includes('timed out') ||
    err.message.includes('Network Error') ||
    err.name === 'MongoNetworkError'
  ) {
    statusCode = 503;
    message = 'Service Unavailable. Please try again later.';
  }

  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token. Please login again.';
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Session expired. Please login again.';
  }

  res.status(statusCode).json({
    success: false,
    message,
    data: {
      stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    },
  });
};
