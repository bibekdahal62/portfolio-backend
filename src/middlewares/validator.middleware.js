import ApiError from "../utils/ApiError.js";

const validator = (schema) => {
  return (req, res, next) => {
    try {
      const validatedData = schema.parse(req.body);

      req.body = validatedData;

      next();
    } catch (error) {
      if (error.name === "ZodError") {
        const errors = error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        }));

        return next(new ApiError(400, "Validation failed", errors));
      }

      next(error);
    }
  };
};

export default validator;
