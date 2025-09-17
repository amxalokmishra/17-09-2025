import { BaseGenerator } from './base';
import { Signature } from '../types';
import { TypeMapper } from '../services/typeMapper';

export class JavaGenerator extends BaseGenerator {
  constructor() {
    super('java');
  }

  generate(
    _questionId: string,
    _title: string,
    _description: string,
    signature: Signature,
  ): string {
    const imports = this.getImports(signature);
    const treeNodeClass = this.hasTreeType(signature) ? this.getTreeNodeClass() : '';
    const className = 'Solution';
    const methodSignature = this.buildMethodSignature(signature);
    const ioHandler = this.buildIOHandler(signature);

    return `${imports}
${treeNodeClass}

public class ${className} {
    public ${methodSignature} {
        ${this.getDefaultReturn(signature.returns.type)}
    }

    public static void main(String[] args) {
        ${ioHandler}
    }
}`.trim();
  }

  private getImports(signature: Signature): string {
    const types = [...signature.parameters.map((p) => p.type), signature.returns.type];
    const imports = TypeMapper.getImports(types, 'java');
    imports.push('import java.io.*;');
    imports.push('import com.fasterxml.jackson.databind.ObjectMapper;');
    return imports.join('\n');
  }

  private buildMethodSignature(signature: Signature): string {
    const returnType = TypeMapper.mapType(signature.returns.type, 'java');
    const params = signature.parameters
      .map((p) => `${TypeMapper.mapType(p.type, 'java')} ${p.name}`)
      .join(', ');
    return `${returnType} ${signature.function_name}(${params})`;
  }

  private getDefaultReturn(type: string): string {
    const mappedType = TypeMapper.mapType(type, 'java');
    if (mappedType.includes('int') && !mappedType.includes('[') && !mappedType.includes('List')) {
      return 'return 0;';
    } else if (mappedType.includes('boolean')) {
      return 'return false;';
    } else if (mappedType.includes('float') || mappedType.includes('double')) {
      return 'return 0.0;';
    } else if (
      mappedType.includes('String') &&
      !mappedType.includes('[') &&
      !mappedType.includes('List')
    ) {
      return 'return "";';
    } else {
      return 'return null;';
    }
  }

  private buildIOHandler(signature: Signature): string {
    return `Scanner scanner = new Scanner(System.in);
        ObjectMapper mapper = new ObjectMapper();

        try {
            String input = scanner.nextLine();
            Map<String, Object> data = mapper.readValue(input, Map.class);

            Solution solution = new Solution();
            ${this.buildParameterParsing(signature)}

            ${TypeMapper.mapType(signature.returns.type, 'java')} result = solution.${signature.function_name}(${signature.parameters.map((p) => p.name).join(', ')});
            System.out.println(mapper.writeValueAsString(result));
        } catch (Exception e) {
            e.printStackTrace();
        }`;
  }

  private buildParameterParsing(signature: Signature): string {
    return signature.parameters
      .map((param) => {
        const mappedType = TypeMapper.mapType(param.type, 'java');
        const parseLogic = this.getParseLogic(param.type, param.name);
        return `${mappedType} ${param.name} = ${parseLogic};`;
      })
      .join('\n            ');
  }

  private getParseLogic(type: string, name: string): string {
    const mappedType = TypeMapper.mapType(type, 'java');

    if (type === 'int') {
      return `(Integer) data.get("${name}")`;
    } else if (type === 'long') {
      return `((Number) data.get("${name}")).longValue()`;
    } else if (type === 'float') {
      return `((Number) data.get("${name}")).floatValue()`;
    } else if (type === 'double') {
      return `((Number) data.get("${name}")).doubleValue()`;
    } else if (type === 'bool') {
      return `(Boolean) data.get("${name}")`;
    } else if (type === 'string') {
      return `(String) data.get("${name}")`;
    } else if (type.includes('[]') || type.includes('List')) {
      return `mapper.convertValue(data.get("${name}"), ${mappedType}.class)`;
    } else {
      return `mapper.convertValue(data.get("${name}"), ${mappedType}.class)`;
    }
  }
}
