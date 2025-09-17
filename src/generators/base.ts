import { Signature, SupportedLanguage } from '../types';
import { TypeMapper } from '../services/typeMapper';

export abstract class BaseGenerator {
  protected language: SupportedLanguage;

  constructor(language: SupportedLanguage) {
    this.language = language;
  }

  abstract generate(
    questionId: string,
    title: string,
    description: string,
    signature: Signature,
  ): string;

  protected getTreeNodeClass(): string {
    switch (this.language) {
      case 'java':
        return `
class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;
    TreeNode() {}
    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}`;
      case 'python':
        return `
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right`;
      case 'cpp':
        return `
struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
};`;
      case 'javascript':
        return `
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}`;
      default:
        return '';
    }
  }

  protected hasTreeType(signature: Signature): boolean {
    const allTypes = [...signature.parameters.map((p) => p.type), signature.returns.type];
    return allTypes.some((t) => t.includes('Tree'));
  }

  protected parseComplexType(type: string): any {
    const cleanType = type.replace(/\s+/g, '');

    if (cleanType.startsWith('List<') && cleanType.endsWith('>')) {
      const innerType = cleanType.slice(5, -1);
      if (innerType.endsWith('[]')) {
        return {
          isList: true,
          isNestedList: true,
          baseType: innerType.slice(0, -2),
        };
      }
      return {
        isList: true,
        isNestedList: false,
        baseType: innerType,
      };
    }

    if (cleanType.endsWith('[]')) {
      return {
        isArray: true,
        baseType: cleanType.slice(0, -2),
      };
    }

    return {
      isSimple: true,
      baseType: cleanType,
    };
  }
}
