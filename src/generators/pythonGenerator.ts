import { BaseGenerator } from './base';
import { Signature } from '../types';
import { TypeMapper } from '../services/typeMapper';

export class PythonGenerator extends BaseGenerator {
  constructor() {
    super('python');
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

class Solution:
    def ${methodSignature}:
        ${this.getDefaultReturn(signature.returns.type)}

if __name__ == "__main__":
    ${ioHandler}`.trim();
  }

  private getImports(signature: Signature): string {
    const types = [...signature.parameters.map((p) => p.type), signature.returns.type];
    const imports = TypeMapper.getImports(types, 'python');
    imports.push('import sys');
    imports.push('import json');
    return imports.join('\n');
  }

  private buildMethodSignature(signature: Signature): string {
    const params = [
      'self',
      ...signature.parameters.map((p) => {
        const mappedType = TypeMapper.mapType(p.type, 'python');
        return `${p.name}: ${mappedType}`;
      }),
    ];
    const returnType = TypeMapper.mapType(signature.returns.type, 'python');
    return `${signature.function_name}(${params.join(', ')}) -> ${returnType}`;
  }

  private getDefaultReturn(type: string): string {
    if (type === 'int' || type === 'long') {
      return 'return 0';
    } else if (type === 'bool') {
      return 'return False';
    } else if (type === 'float' || type === 'double') {
      return 'return 0.0';
    } else if (type === 'string') {
      return 'return ""';
    } else if (type.includes('[]') || type.includes('List')) {
      return 'return []';
    } else if (type === 'Graph') {
      return 'return {}';
    } else {
      return 'return None';
    }
  }

  private buildIOHandler(signature: Signature): string {
    const params = signature.parameters.map((p) => p.name).join(', ');

    return `import sys
    import json

    data = json.loads(sys.stdin.read())
    solution = Solution()
    ${this.buildParameterParsing(signature)}

    result = solution.${signature.function_name}(${params})
    print(json.dumps(result))`;
  }

  private buildParameterParsing(signature: Signature): string {
    return signature.parameters
      .map((param) => {
        return `${param.name} = data['${param.name}']`;
      })
      .join('\n    ');
  }
}
