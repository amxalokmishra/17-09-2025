import { DSLType, SupportedLanguage } from '../types';

export class TypeMapper {
  private static readonly TYPE_MAPPINGS: Record<SupportedLanguage, Record<string, string>> = {
    java: {
      int: 'int',
      long: 'long',
      float: 'float',
      double: 'double',
      bool: 'boolean',
      string: 'String',
      'int[]': 'int[]',
      'long[]': 'long[]',
      'float[]': 'float[]',
      'double[]': 'double[]',
      'bool[]': 'boolean[]',
      'string[]': 'String[]',
      'List<int>': 'List<Integer>',
      'List<long>': 'List<Long>',
      'List<float>': 'List<Float>',
      'List<double>': 'List<Double>',
      'List<bool>': 'List<Boolean>',
      'List<string>': 'List<String>',
      'List<int[]>': 'List<int[]>',
      'List<long[]>': 'List<long[]>',
      'List<float[]>': 'List<float[]>',
      'List<double[]>': 'List<double[]>',
      'List<bool[]>': 'List<boolean[]>',
      'List<string[]>': 'List<String[]>',
      'Tree<int>': 'TreeNode',
      'Tree<long>': 'TreeNode',
      'Tree<float>': 'TreeNode',
      'Tree<double>': 'TreeNode',
      'Tree<bool>': 'TreeNode',
      'Tree<string>': 'TreeNode',
      Graph: 'Map<Integer, List<Integer>>',
    },
    python: {
      int: 'int',
      long: 'int',
      float: 'float',
      double: 'float',
      bool: 'bool',
      string: 'str',
      'int[]': 'List[int]',
      'long[]': 'List[int]',
      'float[]': 'List[float]',
      'double[]': 'List[float]',
      'bool[]': 'List[bool]',
      'string[]': 'List[str]',
      'List<int>': 'List[int]',
      'List<long>': 'List[int]',
      'List<float>': 'List[float]',
      'List<double>': 'List[float]',
      'List<bool>': 'List[bool]',
      'List<string>': 'List[str]',
      'List<int[]>': 'List[List[int]]',
      'List<long[]>': 'List[List[int]]',
      'List<float[]>': 'List[List[float]]',
      'List<double[]>': 'List[List[float]]',
      'List<bool[]>': 'List[List[bool]]',
      'List<string[]>': 'List[List[str]]',
      'Tree<int>': 'TreeNode',
      'Tree<long>': 'TreeNode',
      'Tree<float>': 'TreeNode',
      'Tree<double>': 'TreeNode',
      'Tree<bool>': 'TreeNode',
      'Tree<string>': 'TreeNode',
      Graph: 'Dict[int, List[int]]',
    },
    cpp: {
      int: 'int',
      long: 'long long',
      float: 'float',
      double: 'double',
      bool: 'bool',
      string: 'string',
      'int[]': 'vector<int>',
      'long[]': 'vector<long long>',
      'float[]': 'vector<float>',
      'double[]': 'vector<double>',
      'bool[]': 'vector<bool>',
      'string[]': 'vector<string>',
      'List<int>': 'vector<int>',
      'List<long>': 'vector<long long>',
      'List<float>': 'vector<float>',
      'List<double>': 'vector<double>',
      'List<bool>': 'vector<bool>',
      'List<string>': 'vector<string>',
      'List<int[]>': 'vector<vector<int>>',
      'List<long[]>': 'vector<vector<long long>>',
      'List<float[]>': 'vector<vector<float>>',
      'List<double[]>': 'vector<vector<double>>',
      'List<bool[]>': 'vector<vector<bool>>',
      'List<string[]>': 'vector<vector<string>>',
      'Tree<int>': 'TreeNode*',
      'Tree<long>': 'TreeNode*',
      'Tree<float>': 'TreeNode*',
      'Tree<double>': 'TreeNode*',
      'Tree<bool>': 'TreeNode*',
      'Tree<string>': 'TreeNode*',
      Graph: 'unordered_map<int, vector<int>>',
    },
    javascript: {
      int: 'number',
      long: 'number',
      float: 'number',
      double: 'number',
      bool: 'boolean',
      string: 'string',
      'int[]': 'number[]',
      'long[]': 'number[]',
      'float[]': 'number[]',
      'double[]': 'number[]',
      'bool[]': 'boolean[]',
      'string[]': 'string[]',
      'List<int>': 'number[]',
      'List<long>': 'number[]',
      'List<float>': 'number[]',
      'List<double>': 'number[]',
      'List<bool>': 'boolean[]',
      'List<string>': 'string[]',
      'List<int[]>': 'number[][]',
      'List<long[]>': 'number[][]',
      'List<float[]>': 'number[][]',
      'List<double[]>': 'number[][]',
      'List<bool[]>': 'boolean[][]',
      'List<string[]>': 'string[][]',
      'Tree<int>': 'TreeNode',
      'Tree<long>': 'TreeNode',
      'Tree<float>': 'TreeNode',
      'Tree<double>': 'TreeNode',
      'Tree<bool>': 'TreeNode',
      'Tree<string>': 'TreeNode',
      Graph: 'Map<number, number[]>',
    },
  };

  static mapType(dslType: string, language: SupportedLanguage): string {
    const mapping = this.TYPE_MAPPINGS[language];
    return mapping[dslType] || dslType;
  }

  static needsImport(dslType: string, language: SupportedLanguage): boolean {
    const importsNeeded: Record<SupportedLanguage, string[]> = {
      java: ['List', 'Tree', 'Graph'],
      python: ['List', 'Tree', 'Graph', 'Dict'],
      cpp: ['vector', 'unordered_map', 'Tree'],
      javascript: ['Tree'],
    };

    return importsNeeded[language].some((type) => dslType.includes(type));
  }

  static getImports(types: string[], language: SupportedLanguage): string[] {
    const imports: string[] = [];
    const hasListTypes = types.some((t) => t.includes('List') || t.includes('[]'));
    const hasTreeTypes = types.some((t) => t.includes('Tree'));
    const hasGraphTypes = types.some((t) => t.includes('Graph'));

    switch (language) {
      case 'java':
        if (hasListTypes) {
          imports.push('import java.util.*;');
        }
        break;
      case 'python':
        if (hasListTypes || hasGraphTypes) {
          imports.push('from typing import List, Dict, Optional');
        }
        break;
      case 'cpp':
        imports.push('#include <iostream>');
        imports.push('#include <vector>');
        imports.push('#include <string>');
        if (hasGraphTypes) {
          imports.push('#include <unordered_map>');
        }
        imports.push('using namespace std;');
        break;
      case 'javascript':
        break;
    }

    return imports;
  }
}
