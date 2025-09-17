import { TemplateRequest, TemplateResponse } from '../types';
import { GeneratorFactory } from '../generators';

export class TemplateService {
  generateTemplate(request: TemplateRequest): TemplateResponse {
    try {
      const generator = GeneratorFactory.create(request.language);
      const template = generator.generate(
        request.question_id,
        request.title,
        request.description,
        request.signature,
      );

      return {
        language: request.language,
        template,
      };
    } catch (error) {
      throw new Error(
        `Failed to generate template: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}
