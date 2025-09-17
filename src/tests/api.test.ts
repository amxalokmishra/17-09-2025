import request from 'supertest';
import app from '../app';
import { TemplateRequest } from '../types';

describe('API Endpoints', () => {
  describe('POST /api/v1/template', () => {
    test('should generate template for valid request', async () => {
      const validRequest: TemplateRequest = {
        question_id: 'two-sum',
        title: 'Two Sum',
        description: 'Given an integer array nums and an integer target',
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

      const response = await request(app).post('/api/v1/template').send(validRequest).expect(201);

      expect(response.body).toHaveProperty('language', 'python');
      expect(response.body).toHaveProperty('template');
      expect(response.body.template).toContain('def twoSum');
    });

    test('should return 400 for invalid language', async () => {
      const invalidRequest = {
        question_id: 'test',
        title: 'Test',
        description: 'Test description',
        signature: {
          function_name: 'test',
          parameters: [],
          returns: { type: 'int' },
        },
        language: 'rust',
      };

      const response = await request(app).post('/api/v1/template').send(invalidRequest).expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body).toHaveProperty('details');
    });

    test('should return 400 for invalid type in signature', async () => {
      const invalidRequest = {
        question_id: 'test',
        title: 'Test',
        description: 'Test description',
        signature: {
          function_name: 'test',
          parameters: [{ name: 'x', type: 'invalid_type' }],
          returns: { type: 'int' },
        },
        language: 'java',
      };

      const response = await request(app).post('/api/v1/template').send(invalidRequest).expect(400);

      expect(response.body).toHaveProperty('error');
    });

    test('should return 400 for missing required fields', async () => {
      const invalidRequest = {
        title: 'Test',
      };

      const response = await request(app).post('/api/v1/template').send(invalidRequest).expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body).toHaveProperty('details');
    });

    test('should handle all supported languages', async () => {
      const languages: Array<'java' | 'python' | 'cpp' | 'javascript'> = [
        'java',
        'python',
        'cpp',
        'javascript',
      ];

      for (const language of languages) {
        const templateRequest: TemplateRequest = {
          question_id: 'test-' + language,
          title: 'Test ' + language,
          description: 'Test for ' + language,
          signature: {
            function_name: 'testFunction',
            parameters: [{ name: 'x', type: 'int' }],
            returns: { type: 'int' },
          },
          language,
        };

        const res = await request(app).post('/api/v1/template').send(templateRequest).expect(201);

        expect(res.body).toHaveProperty('language', language);
        expect(res.body).toHaveProperty('template');
      }
    });
  });

  describe('GET /health', () => {
    test('should return health status', async () => {
      const response = await request(app).get('/health').expect(200);

      expect(response.body).toHaveProperty('status', 'healthy');
      expect(response.body).toHaveProperty('service', 'code-template-generator');
    });
  });

  describe('404 Handler', () => {
    test('should return 404 for unknown routes', async () => {
      const response = await request(app).get('/unknown-route').expect(404);

      expect(response.body).toHaveProperty('error', 'Not found');
    });
  });
});
