const errorMiddleware = (error, req, res, next) => {
  const statusCode = error.statusCode || 500;

  if (statusCode === 500) console.log(error);

  return res.status(statusCode).json({
    success: false,
    message: error.message || "Internal Server Error",
    error: error.errors ? error.errors : error || [],
  });
};

export default errorMiddleware;
