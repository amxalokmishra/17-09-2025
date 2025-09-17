import { GeneratorFactory } from '../generators';
import { Signature } from '../types';

describe('Template Generators', () => {
  describe('Single primitive input - Fibonacci(n: int) → int', () => {
    const signature: Signature = {
      function_name: 'fibonacci',
      parameters: [{ name: 'n', type: 'int' }],
      returns: { type: 'int' },
    };

    test('Java generator', () => {
      const generator = GeneratorFactory.create('java');
      const template = generator.generate(
        'fibonacci',
        'Fibonacci',
        'Calculate fibonacci number',
        signature,
      );

      expect(template).toContain('public int fibonacci(int n)');
      expect(template).toContain('class Solution');
      expect(template).toContain('return 0;');
    });

    test('Python generator', () => {
      const generator = GeneratorFactory.create('python');
      const template = generator.generate(
        'fibonacci',
        'Fibonacci',
        'Calculate fibonacci number',
        signature,
      );

      expect(template).toContain('def fibonacci(self, n: int) -> int:');
      expect(template).toContain('class Solution:');
      expect(template).toContain('return 0');
    });

    test('C++ generator', () => {
      const generator = GeneratorFactory.create('cpp');
      const template = generator.generate(
        'fibonacci',
        'Fibonacci',
        'Calculate fibonacci number',
        signature,
      );

      expect(template).toContain('int fibonacci(int n)');
      expect(template).toContain('class Solution');
      expect(template).toContain('return 0;');
    });

    test('JavaScript generator', () => {
      const generator = GeneratorFactory.create('javascript');
      const template = generator.generate(
        'fibonacci',
        'Fibonacci',
        'Calculate fibonacci number',
        signature,
      );

      expect(template).toContain('fibonacci = (n) =>');
      expect(template).toContain('return 0;');
    });
  });

  describe('Multiple mixed inputs - MergeKLists(lists: List<List<int>>) → List<int>', () => {
    const signature: Signature = {
      function_name: 'mergeKLists',
      parameters: [{ name: 'lists', type: 'List<int[]>' }],
      returns: { type: 'List<int>' },
    };

    test('Java generator', () => {
      const generator = GeneratorFactory.create('java');
      const template = generator.generate(
        'merge-k-lists',
        'Merge K Lists',
        'Merge k sorted lists',
        signature,
      );

      expect(template).toContain('List<Integer> mergeKLists(List<int[]> lists)');
      expect(template).toContain('import java.util.*;');
    });

    test('Python generator', () => {
      const generator = GeneratorFactory.create('python');
      const template = generator.generate(
        'merge-k-lists',
        'Merge K Lists',
        'Merge k sorted lists',
        signature,
      );

      expect(template).toContain('mergeKLists(self, lists: List[List[int]]) -> List[int]:');
      expect(template).toContain('from typing import List');
    });
  });

  describe('Tree input - LowestCommonAncestor(root: Tree, p: Tree, q: Tree) → Tree<int>', () => {
    const signature: Signature = {
      function_name: 'lowestCommonAncestor',
      parameters: [
        { name: 'root', type: 'Tree<int>' },
        { name: 'p', type: 'Tree<int>' },
        { name: 'q', type: 'Tree<int>' },
      ],
      returns: { type: 'Tree<int>' },
    };

    test('Java generator', () => {
      const generator = GeneratorFactory.create('java');
      const template = generator.generate('lca', 'LCA', 'Find lowest common ancestor', signature);

      expect(template).toContain(
        'TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q)',
      );
      expect(template).toContain('class TreeNode');
    });

    test('Python generator', () => {
      const generator = GeneratorFactory.create('python');
      const template = generator.generate('lca', 'LCA', 'Find lowest common ancestor', signature);

      expect(template).toContain(
        'lowestCommonAncestor(self, root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:',
      );
      expect(template).toContain('class TreeNode:');
    });
  });

  describe('Graph input - DetectCycle(graph: Graph) → bool', () => {
    const signature: Signature = {
      function_name: 'detectCycle',
      parameters: [{ name: 'graph', type: 'Graph' }],
      returns: { type: 'bool' },
    };

    test('Java generator', () => {
      const generator = GeneratorFactory.create('java');
      const template = generator.generate(
        'detect-cycle',
        'Detect Cycle',
        'Detect cycle in graph',
        signature,
      );

      expect(template).toContain('boolean detectCycle(Map<Integer, List<Integer>> graph)');
    });

    test('Python generator', () => {
      const generator = GeneratorFactory.create('python');
      const template = generator.generate(
        'detect-cycle',
        'Detect Cycle',
        'Detect cycle in graph',
        signature,
      );

      expect(template).toContain('detectCycle(self, graph: Dict[int, List[int]]) -> bool:');
      expect(template).toContain('return False');
    });

    test('C++ generator', () => {
      const generator = GeneratorFactory.create('cpp');
      const template = generator.generate(
        'detect-cycle',
        'Detect Cycle',
        'Detect cycle in graph',
        signature,
      );

      expect(template).toContain('bool detectCycle(unordered_map<int, vector<int>>& graph)');
      expect(template).toContain('#include <unordered_map>');
    });
  });
});
