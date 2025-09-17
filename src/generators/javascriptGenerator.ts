import { BaseGenerator } from './base';
import { Signature } from '../types';
import { TypeMapper } from '../services/typeMapper';

export class JavaScriptGenerator extends BaseGenerator {
  constructor() {
    super('javascript');
  }

  generate(
    _questionId: string,
    _title: string,
    _description: string,
    signature: Signature,
  ): string {
    const treeNodeClass = this.hasTreeType(signature) ? this.getTreeNodeClass() : '';
    const functionDef = this.buildFunctionDef(signature);
    const ioHandler = this.buildIOHandler(signature);

    return `${treeNodeClass}

/**
 * ${this.buildJSDocComment(signature)}
 */
const ${functionDef} {
    ${this.getDefaultReturn(signature.returns.type)}
};

${ioHandler}`.trim();
  }

  private buildJSDocComment(signature: Signature): string {
    const paramDocs = signature.parameters
      .map((p) => ` * @param {${TypeMapper.mapType(p.type, 'javascript')}} ${p.name}`)
      .join('\n');
    const returnDoc = ` * @return {${TypeMapper.mapType(signature.returns.type, 'javascript')}}`;
    return `${paramDocs}\n${returnDoc}`;
  }

  private buildFunctionDef(signature: Signature): string {
    const params = signature.parameters.map((p) => p.name).join(', ');
    return `${signature.function_name} = (${params}) =>`;
  }

  private getDefaultReturn(type: string): string {
    const mappedType = TypeMapper.mapType(type, 'javascript');
    if (mappedType === 'number') {
      return 'return 0;';
    } else if (mappedType === 'boolean') {
      return 'return false;';
    } else if (mappedType === 'string') {
      return 'return "";';
    } else if (mappedType.includes('[]')) {
      return 'return [];';
    } else if (mappedType.includes('Map')) {
      return 'return new Map();';
    } else {
      return 'return null;';
    }
  }

  private buildIOHandler(signature: Signature): string {
    const params = signature.parameters.map((p) => p.name).join(', ');

    return `const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let input = '';
rl.on('line', (line) => {
    input += line;
});

rl.on('close', () => {
    const data = JSON.parse(input);
    ${this.buildParameterExtraction(signature)}

    const result = ${signature.function_name}(${params});
    console.log(JSON.stringify(result));
});`;
  }

  private buildParameterExtraction(signature: Signature): string {
    return signature.parameters
      .map((param) => {
        return `const ${param.name} = data.${param.name};`;
      })
      .join('\n    ');
  }
}
