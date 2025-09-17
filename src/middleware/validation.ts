import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
import { TemplateRequest } from '../types';

const DSL_TYPES = [
  'int',
  'long',
  'float',
  'double',
  'bool',
  'string',
  'int[]',
  'long[]',
  'float[]',
  'double[]',
  'bool[]',
  'string[]',
  'List<int>',
  'List<long>',
  'List<float>',
  'List<double>',
  'List<bool>',
  'List<string>',
  'List<int[]>',
  'List<long[]>',
  'List<float[]>',
  'List<double[]>',
  'List<bool[]>',
  'List<string[]>',
  'Tree<int>',
  'Tree<long>',
  'Tree<float>',
  'Tree<double>',
  'Tree<bool>',
  'Tree<string>',
  'Graph',
];

const parameterSchema = Joi.object({
  name: Joi.string()
    .required()
    .pattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
  type: Joi.string()
    .required()
    .valid(...DSL_TYPES),
});

const returnSchema = Joi.object({
  type: Joi.string()
    .required()
    .valid(...DSL_TYPES),
});

const signatureSchema = Joi.object({
  function_name: Joi.string()
    .required()
    .pattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
  parameters: Joi.array().items(parameterSchema).required(),
  returns: returnSchema.required(),
});

export const templateRequestSchema = Joi.object<TemplateRequest>({
  question_id: Joi.string()
    .required()
    .pattern(/^[a-zA-Z0-9-_]+$/),
  title: Joi.string().required().min(1).max(200),
  description: Joi.string().required().min(1).max(5000),
  signature: signatureSchema.required(),
  language: Joi.string().required().valid('java', 'python', 'cpp', 'javascript'),
});

export const validateTemplateRequest = (req: Request, res: Response, next: NextFunction): void => {
  const { error } = templateRequestSchema.validate(req.body, { abortEarly: false });

  if (error) {
    res.status(400).json({
      error: 'Validation failed',
      details: error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      })),
    });
    return;
  }

  next();
};
