const Joi = require("joi");

const roleSchema = Joi.object({
  role_name: Joi.string().min(3).max(50).required()
});

module.exports = roleSchema;