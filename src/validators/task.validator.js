const Joi = require('joi');

const createTaskSchema = Joi.object({
  title: Joi.string().min(1).max(200).required().messages({
    'any.required': 'Task title is required',
    'string.max': 'Title cannot exceed 200 characters',
  }),
  description: Joi.string().max(1000).allow('').default(''),
  priority: Joi.string().valid('low', 'medium', 'high').default('medium'),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().min(1).max(200),
  description: Joi.string().max(1000).allow(''),
  priority: Joi.string().valid('low', 'medium', 'high'),
  completed: Joi.boolean(),
}).min(1).messages({
  'object.min': 'At least one field is required to update',
});

module.exports = { createTaskSchema, updateTaskSchema };
