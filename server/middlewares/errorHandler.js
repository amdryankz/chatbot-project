const errorHandler = (err, req, res, next) => {
  const errorMap = {
    LoginError: { status: 401, message: "Invalid Email or Password" },
    SequelizeUniqueConstraintError: {
      status: 400,
      message: err.errors?.map((e) => e.message),
    },
    SequelizeValidationError: {
      status: 400,
      message: err.errors?.map((e) => e.message),
    },
    JsonWebTokenError: { status: 401, message: "Invalid Token" },
    ValidationError: { status: 400, message: err.message },
    UnauthorizedError: { status: 401, message: "Unauthorized" },
    ForbiddenError: { status: 403, message: "Forbidden" },
    NotFoundError: { status: 404, message: "Not Found" },
  };

  const { status = 500, message = "Internal Server Error" } = errorMap[err.name] || {};

  res.status(status).json({ message, error: err.message });
};

module.exports = errorHandler;
