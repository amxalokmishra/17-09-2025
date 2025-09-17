import { BaseGenerator } from './base';
import { Signature } from '../types';
import { TypeMapper } from '../services/typeMapper';

export class CppGenerator extends BaseGenerator {
  constructor() {
    super('cpp');
  }

  generate(
    _questionId: string,
    _title: string,
    _description: string,
    signature: Signature,
  ): string {
    const imports = this.getImports(signature);
    const treeNodeClass = this.hasTreeType(signature) ? this.getTreeNodeClass() : '';
    const methodSignature = this.buildMethodSignature(signature);
    const ioHandler = this.buildIOHandler(signature);

    return `${imports}
${treeNodeClass}

class Solution {
public:
    ${methodSignature} {
        ${this.getDefaultReturn(signature.returns.type)}
    }
};

int main() {
    ${ioHandler}
    return 0;
}`.trim();
  }

  private getImports(signature: Signature): string {
    const types = [...signature.parameters.map((p) => p.type), signature.returns.type];
    const imports = TypeMapper.getImports(types, 'cpp');
    imports.push('#include <sstream>');
    imports.push('#include <algorithm>');
    return imports.join('\n');
  }

  private buildMethodSignature(signature: Signature): string {
    const returnType = TypeMapper.mapType(signature.returns.type, 'cpp');
    const params = signature.parameters
      .map((p) => {
        const mappedType = TypeMapper.mapType(p.type, 'cpp');
        if (
          mappedType.includes('vector') ||
          mappedType.includes('map') ||
          mappedType.includes('string')
        ) {
          return `${mappedType}& ${p.name}`;
        }
        return `${mappedType} ${p.name}`;
      })
      .join(', ');
    return `${returnType} ${signature.function_name}(${params})`;
  }

  private getDefaultReturn(type: string): string {
    const mappedType = TypeMapper.mapType(type, 'cpp');
    if (type === 'int' || type === 'long') {
      return 'return 0;';
    } else if (type === 'bool') {
      return 'return false;';
    } else if (type === 'float' || type === 'double') {
      return 'return 0.0;';
    } else if (type === 'string') {
      return 'return "";';
    } else if (mappedType.includes('vector')) {
      return 'return {};';
    } else if (mappedType.includes('map')) {
      return 'return {};';
    } else if (mappedType.includes('TreeNode*')) {
      return 'return nullptr;';
    } else {
      return 'return {};';
    }
  }

  private buildIOHandler(signature: Signature): string {
    return `Solution solution;
    string line;
    getline(cin, line);

    ${this.buildParameterParsing(signature)}

    auto result = solution.${signature.function_name}(${signature.parameters.map((p) => p.name).join(', ')});

    ${this.buildOutputHandler(signature.returns.type)}`;
  }

  private buildParameterParsing(signature: Signature): string {
    return signature.parameters
      .map((param) => {
        const mappedType = TypeMapper.mapType(param.type, 'cpp');
        return `${mappedType} ${param.name};`;
      })
      .join('\n    ');
  }

  private buildOutputHandler(returnType: string): string {
    const mappedType = TypeMapper.mapType(returnType, 'cpp');

    if (mappedType.includes('vector')) {
      return `cout << "[";
    for (size_t i = 0; i < result.size(); ++i) {
        cout << result[i];
        if (i < result.size() - 1) cout << ",";
    }
    cout << "]" << endl;`;
    } else if (mappedType === 'string') {
      return `cout << "\\"" << result << "\\"" << endl;`;
    } else if (mappedType === 'bool') {
      return `cout << (result ? "true" : "false") << endl;`;
    } else {
      return `cout << result << endl;`;
    }
  }
}
