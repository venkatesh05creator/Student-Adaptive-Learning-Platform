const ApiError = require('../utils/ApiError');

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const errorMessages = error.details.map((detail) => detail.message);
    throw new ApiError(400, 'Validation Error', errorMessages);
  }
  Object.assign(req, value);
  return next();
};

module.exports = { validate };
