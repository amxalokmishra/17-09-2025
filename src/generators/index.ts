import { BaseGenerator } from './base';
import { JavaGenerator } from './javaGenerator';
import { PythonGenerator } from './pythonGenerator';
import { CppGenerator } from './cppGenerator';
import { JavaScriptGenerator } from './javascriptGenerator';
import { SupportedLanguage } from '../types';

export class GeneratorFactory {
  static create(language: SupportedLanguage): BaseGenerator {
    switch (language) {
      case 'java':
        return new JavaGenerator();
      case 'python':
        return new PythonGenerator();
      case 'cpp':
        return new CppGenerator();
      case 'javascript':
        return new JavaScriptGenerator();
      default:
        throw new Error(`Unsupported language: ${language}`);
    }
  }
}

export { BaseGenerator } from './base';
export { JavaGenerator } from './javaGenerator';
export { PythonGenerator } from './pythonGenerator';
export { CppGenerator } from './cppGenerator';
export { JavaScriptGenerator } from './javascriptGenerator';
