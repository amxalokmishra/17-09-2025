import { Router, Request, Response } from 'express';
import { TemplateService } from '../services/templateService';
import { validateTemplateRequest } from '../middleware/validation';
import { TemplateRequest } from '../types';

const router = Router();
const templateService = new TemplateService();

router.post(
  '/api/v1/template',
  validateTemplateRequest,
  (req: Request<{}, {}, TemplateRequest>, res: Response) => {
    try {
      const response = templateService.generateTemplate(req.body);
      res.status(201).json(response);
    } catch (error) {
      res.status(500).json({
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  },
);

router.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', service: 'code-template-generator' });
});

export default router;
