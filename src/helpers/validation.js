const Joi = require('joi');

const registerValidation = (data) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    confirmPassword: Joi.string().valid(Joi.ref('password')).required()
  });
  return schema.validate(data);
};

const loginValidation = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  });
  return schema.validate(data);
};

const flashcardValidation = (data) => {
  const schema = Joi.object({
    question: Joi.string().min(1).max(500).required(),
    answer: Joi.string().min(1).max(1000).required(),
    category: Joi.string().max(100).optional(),
    difficulty: Joi.string().valid('easy', 'medium', 'hard').optional()
  });
  return schema.validate(data);
};

module.exports = {
  registerValidation,
  loginValidation,
  flashcardValidation
};