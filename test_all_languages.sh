#!/bin/bash

echo "Testing all language generators..."

for lang in java python cpp javascript; do
  echo -n "Testing $lang... "
  response=$(curl -s -X POST http://localhost:3000/api/v1/template \
    -H "Content-Type: application/json" \
    -d "{\"question_id\":\"test\",\"title\":\"Test\",\"description\":\"Test\",\"signature\":{\"function_name\":\"test\",\"parameters\":[{\"name\":\"x\",\"type\":\"int\"}],\"returns\":{\"type\":\"int\"}},\"language\":\"$lang\"}")

  if echo "$response" | grep -q "template"; then
    echo "✓ Success"
  else
    echo "✗ Failed"
    echo "$response"
  fi
done

echo ""
echo "Testing invalid language (should fail)..."
response=$(curl -s -X POST http://localhost:3000/api/v1/template \
  -H "Content-Type: application/json" \
  -d "{\"question_id\":\"test\",\"title\":\"Test\",\"description\":\"Test\",\"signature\":{\"function_name\":\"test\",\"parameters\":[{\"name\":\"x\",\"type\":\"int\"}],\"returns\":{\"type\":\"int\"}},\"language\":\"rust\"}")

if echo "$response" | grep -q "error"; then
  echo "✓ Correctly rejected invalid language"
else
  echo "✗ Should have rejected invalid language"
fi