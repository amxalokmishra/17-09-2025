#!/bin/bash

echo "Testing complex scenarios..."

# Test Tree problem
echo -n "Testing Tree problem (Java)... "
response=$(curl -s -X POST http://localhost:3000/api/v1/template \
  -H "Content-Type: application/json" \
  -d '{"question_id":"lca","title":"Lowest Common Ancestor","description":"Find LCA","signature":{"function_name":"lowestCommonAncestor","parameters":[{"name":"root","type":"Tree<int>"},{"name":"p","type":"Tree<int>"},{"name":"q","type":"Tree<int>"}],"returns":{"type":"Tree<int>"}},"language":"java"}')

if echo "$response" | grep -q "TreeNode" && echo "$response" | grep -q "lowestCommonAncestor"; then
  echo "✓ Success"
else
  echo "✗ Failed"
fi

# Test Graph problem
echo -n "Testing Graph problem (Python)... "
response=$(curl -s -X POST http://localhost:3000/api/v1/template \
  -H "Content-Type: application/json" \
  -d '{"question_id":"detect-cycle","title":"Detect Cycle","description":"Detect cycle in graph","signature":{"function_name":"detectCycle","parameters":[{"name":"graph","type":"Graph"}],"returns":{"type":"bool"}},"language":"python"}')

if echo "$response" | grep -q "Dict" && echo "$response" | grep -q "detectCycle"; then
  echo "✓ Success"
else
  echo "✗ Failed"
fi

# Test Nested Lists
echo -n "Testing Nested Lists (C++)... "
response=$(curl -s -X POST http://localhost:3000/api/v1/template \
  -H "Content-Type: application/json" \
  -d '{"question_id":"merge-k-lists","title":"Merge K Lists","description":"Merge k sorted lists","signature":{"function_name":"mergeKLists","parameters":[{"name":"lists","type":"List<int[]>"}],"returns":{"type":"List<int>"}},"language":"cpp"}')

if echo "$response" | grep -q "vector" && echo "$response" | grep -q "mergeKLists"; then
  echo "✓ Success"
else
  echo "✗ Failed"
fi

echo ""
echo "All complex scenarios tested!"