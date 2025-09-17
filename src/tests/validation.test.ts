import { templateRequestSchema } from '../middleware/validation';
import { TemplateRequest } from '../types';

describe('Validation', () => {
  describe('Template Request Validation', () => {
    test('should accept valid request', () => {
      const validRequest: TemplateRequest = {
        question_id: 'two-sum',
        title: 'Two Sum',
        description: 'Find two numbers that add up to target',
        signature: {
          function_name: 'twoSum',
          parameters: [
            { name: 'nums', type: 'int[]' },
            { name: 'target', type: 'int' },
          ],
          returns: { type: 'int[]' },
        },
        language: 'python',
      };

      const result = templateRequestSchema.validate(validRequest);
      expect(result.error).toBeUndefined();
    });

    test('should reject invalid question_id', () => {
      const invalidRequest = {
        question_id: 'invalid id with spaces',
        title: 'Test',
        description: 'Test',
        signature: {
          function_name: 'test',
          parameters: [],
          returns: { type: 'int' },
        },
        language: 'java',
      };

      const result = templateRequestSchema.validate(invalidRequest);
      expect(result.error).toBeDefined();
    });

    test('should reject invalid function name', () => {
      const invalidRequest = {
        question_id: 'test',
        title: 'Test',
        description: 'Test',
        signature: {
          function_name: '123invalid',
          parameters: [],
          returns: { type: 'int' },
        },
        language: 'java',
      };

      const result = templateRequestSchema.validate(invalidRequest);
      expect(result.error).toBeDefined();
    });

    test('should reject invalid parameter name', () => {
      const invalidRequest = {
        question_id: 'test',
        title: 'Test',
        description: 'Test',
        signature: {
          function_name: 'test',
          parameters: [{ name: '123invalid', type: 'int' }],
          returns: { type: 'int' },
        },
        language: 'java',
      };

      const result = templateRequestSchema.validate(invalidRequest);
      expect(result.error).toBeDefined();
    });

    test('should reject unsupported type', () => {
      const invalidRequest = {
        question_id: 'test',
        title: 'Test',
        description: 'Test',
        signature: {
          function_name: 'test',
          parameters: [{ name: 'x', type: 'unsupported' }],
          returns: { type: 'int' },
        },
        language: 'java',
      };

      const result = templateRequestSchema.validate(invalidRequest);
      expect(result.error).toBeDefined();
    });

    test('should reject unsupported language', () => {
      const invalidRequest = {
        question_id: 'test',
        title: 'Test',
        description: 'Test',
        signature: {
          function_name: 'test',
          parameters: [],
          returns: { type: 'int' },
        },
        language: 'golang',
      };

      const result = templateRequestSchema.validate(invalidRequest);
      expect(result.error).toBeDefined();
    });

    test('should accept all valid DSL types', () => {
      const types = [
        'int',
        'long',
        'float',
        'double',
        'bool',
        'string',
        'int[]',
        'List<int>',
        'Tree<int>',
        'Graph',
      ];

      for (const type of types) {
        const request: TemplateRequest = {
          question_id: 'test',
          title: 'Test',
          description: 'Test',
          signature: {
            function_name: 'test',
            parameters: [{ name: 'param', type: type as any }],
            returns: { type: type as any },
          },
          language: 'java',
        };

        const result = templateRequestSchema.validate(request);
        expect(result.error).toBeUndefined();
      }
    });
  });
});
