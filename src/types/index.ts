export type DSLType =
  | 'int'
  | 'long'
  | 'float'
  | 'double'
  | 'bool'
  | 'string'
  | 'int[]'
  | 'long[]'
  | 'float[]'
  | 'double[]'
  | 'bool[]'
  | 'string[]'
  | 'List<int>'
  | 'List<long>'
  | 'List<float>'
  | 'List<double>'
  | 'List<bool>'
  | 'List<string>'
  | 'List<int[]>'
  | 'List<long[]>'
  | 'List<float[]>'
  | 'List<double[]>'
  | 'List<bool[]>'
  | 'List<string[]>'
  | 'Tree<int>'
  | 'Tree<long>'
  | 'Tree<float>'
  | 'Tree<double>'
  | 'Tree<bool>'
  | 'Tree<string>'
  | 'Graph';

export type SupportedLanguage = 'java' | 'python' | 'cpp' | 'javascript';

export interface Parameter {
  name: string;
  type: DSLType | string;
}

export interface ReturnType {
  type: DSLType | string;
}

export interface Signature {
  function_name: string;
  parameters: Parameter[];
  returns: ReturnType;
}

export interface TemplateRequest {
  question_id: string;
  title: string;
  description: string;
  signature: Signature;
  language: SupportedLanguage;
}

export interface TemplateResponse {
  language: SupportedLanguage;
  template: string;
}

export interface ErrorResponse {
  error: string;
  details?: any;
}
