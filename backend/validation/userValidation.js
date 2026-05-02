const Joi = require("joi");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = Joi.object({
  first_name: Joi.string().min(2).required(),
  last_name: Joi.string().allow(null, ""),
  email_id: Joi.string()
  .pattern(emailRegex)
  .required()
  .messages({
    "string.pattern.base": "Invalid email format",
    "string.empty": "Email is required",
  }),
  password: Joi.string().min(6).required(),
  confirm_password: Joi.any()
  .valid(Joi.ref("password"))
  .required()
  .messages({
    "any.only": "Password and confirm password must match",
  }),
  role_id: Joi.number().integer().required(),
  country: Joi.string().required(),
  state: Joi.string().required(),
  city: Joi.string().required(),
  phone_no: Joi.number().required()
});

const loginSchema = Joi.object({
  email_id: Joi.string()
    .pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    .required()
    .messages({
      "string.pattern.base": "Invalid email format",
      "string.empty": "Email is required",
      "any.required": "Email is required",
    }),

  password: Joi.string()
    .min(6)
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6 characters",
      "any.required": "Password is required",
    }),
});

module.exports = {
  userSchema,
  loginSchema,
};