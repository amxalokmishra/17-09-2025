# Universal Code-Template Generator API

A production-ready HTTP API that generates executable code templates for coding interview platforms, similar to LeetCode, HackerRank, and CodeSignal.

## Features

- 🚀 **Multi-Language Support**: Generates templates for Java 17, Python 3.12, C++20, and JavaScript (Node 20)
- 🎯 **DSL Type System**: Language-agnostic type system that maps to idiomatic types in each language
- ✅ **Input Validation**: Comprehensive request validation with detailed error messages
- 📝 **Automatic Boilerplate**: Handles all I/O operations and boilerplate code
- 🧪 **Well-Tested**: Comprehensive unit tests for all scenarios

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Type System](#type-system)
- [Examples](#examples)
- [Development](#development)
- [Testing](#testing)
- [Architecture](#architecture)

## Installation

### Prerequisites

- Node.js 20.x or higher
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd code-template-generator
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

4. Start the server:
```bash
npm start
```

For development with hot-reload:
```bash
npm run dev
```

## Usage

### Starting the Server

```bash
# Production
npm start

# Development (with hot-reload)
npm run dev
```

The server will start on port 3000 by default (configurable via PORT environment variable).

### Health Check

```bash
curl http://localhost:3000/health
```

## API Documentation

### POST /api/v1/template

Generates a code template for a given problem and language.

#### Request

```json
{
  "question_id": "two-sum",
  "title": "Two Sum",
  "description": "Given an integer array nums and an integer target, return indices of the two numbers such that they add up to target.",
  "signature": {
    "function_name": "twoSum",
    "parameters": [
      { "name": "nums", "type": "int[]" },
      { "name": "target", "type": "int" }
    ],
    "returns": { "type": "int[]" }
  },
  "language": "python"
}
```

#### Response (201 Created)

```json
{
  "language": "python",
  "template": "from typing import List, Dict, Optional\\nimport sys\\nimport json\\n\\nclass Solution:\\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\\n        # Write your logic here\\n        return []\\n\\nif __name__ == \\"__main__\\":\\n    # Do not edit below this line\\n    import sys\\n    import json\\n\\n    data = json.loads(sys.stdin.read())\\n    solution = Solution()\\n\\n    # Parse input data\\n    nums = data['nums']\\n    target = data['target']\\n\\n    result = solution.twoSum(nums, target)\\n    print(json.dumps(result))"
}
```

#### Error Response (400 Bad Request)

```json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "language",
      "message": "\"language\" must be one of [java, python, cpp, javascript]"
    }
  ]
}
```

## Type System

The API uses a language-agnostic DSL for types that maps to idiomatic types in each language:

| DSL Type | Java | Python | C++ | JavaScript |
|----------|------|---------|-----|------------|
| `int` | `int` | `int` | `int` | `number` |
| `long` | `long` | `int` | `long long` | `number` |
| `float` | `float` | `float` | `float` | `number` |
| `double` | `double` | `float` | `double` | `number` |
| `bool` | `boolean` | `bool` | `bool` | `boolean` |
| `string` | `String` | `str` | `string` | `string` |
| `int[]` | `int[]` | `List[int]` | `vector<int>` | `number[]` |
| `List<int>` | `List<Integer>` | `List[int]` | `vector<int>` | `number[]` |
| `Tree<int>` | `TreeNode` | `TreeNode` | `TreeNode*` | `TreeNode` |
| `Graph` | `Map<Integer, List<Integer>>` | `Dict[int, List[int]]` | `unordered_map<int, vector<int>>` | `Map<number, number[]>` |

## Examples

### Example 1: Fibonacci (Single Primitive Input)

**Request:**
```json
{
  "question_id": "fibonacci",
  "title": "Fibonacci",
  "description": "Calculate the nth fibonacci number",
  "signature": {
    "function_name": "fibonacci",
    "parameters": [{ "name": "n", "type": "int" }],
    "returns": { "type": "int" }
  },
  "language": "java"
}
```

**Generated Java Template:**
```java
import java.util.*;
import java.io.*;
import com.fasterxml.jackson.databind.ObjectMapper;

public class Solution {
    public int fibonacci(int n) {
        // Write your logic here
        return 0;
    }

    public static void main(String[] args) {
        // Do not edit below this line
        Scanner scanner = new Scanner(System.in);
        ObjectMapper mapper = new ObjectMapper();

        try {
            String input = scanner.nextLine();
            Map<String, Object> data = mapper.readValue(input, Map.class);

            Solution solution = new Solution();
            int n = (Integer) data.get("n");

            int result = solution.fibonacci(n);
            System.out.println(mapper.writeValueAsString(result));
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

### Example 2: Tree Problem

**Request:**
```json
{
  "question_id": "lca",
  "title": "Lowest Common Ancestor",
  "description": "Find the lowest common ancestor in a binary tree",
  "signature": {
    "function_name": "lowestCommonAncestor",
    "parameters": [
      { "name": "root", "type": "Tree<int>" },
      { "name": "p", "type": "Tree<int>" },
      { "name": "q", "type": "Tree<int>" }
    ],
    "returns": { "type": "Tree<int>" }
  },
  "language": "python"
}
```

## Development

### Project Structure

```
├── src/
│   ├── index.ts              # Entry point
│   ├── app.ts                 # Express application
│   ├── types/                 # TypeScript type definitions
│   ├── generators/            # Language-specific template generators
│   │   ├── base.ts           # Base generator class
│   │   ├── javaGenerator.ts
│   │   ├── pythonGenerator.ts
│   │   ├── cppGenerator.ts
│   │   └── javascriptGenerator.ts
│   ├── services/              # Business logic
│   │   ├── templateService.ts
│   │   └── typeMapper.ts
│   ├── middleware/            # Express middleware
│   │   └── validation.ts
│   ├── routes/               # API routes
│   │   └── templateRoutes.ts
│   └── tests/                # Unit tests
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

### Adding a New Language

1. Create a new generator class in `src/generators/`:
```typescript
export class NewLanguageGenerator extends BaseGenerator {
  constructor() {
    super('newlanguage');
  }

  generate(questionId: string, title: string, description: string, signature: Signature): string {
    // Implementation
  }
}
```

2. Add type mappings in `src/services/typeMapper.ts`

3. Update the factory in `src/generators/index.ts`

4. Add validation for the new language in `src/middleware/validation.ts`

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

### Test Coverage

The test suite covers:
- ✅ All 4 sample scenarios from requirements
- ✅ API endpoint validation
- ✅ Error handling
- ✅ Type mapping for all languages
- ✅ Template generation for each language

## Architecture

### Design Principles

1. **Separation of Concerns**: Clear separation between API layer, business logic, and template generation
2. **Factory Pattern**: Used for creating language-specific generators
3. **Base Class Pattern**: Common functionality abstracted into BaseGenerator
4. **Validation Layer**: Joi-based validation before processing
5. **Type Safety**: Full TypeScript implementation with strict typing

### Key Components

- **Express Server**: Handles HTTP requests and responses
- **Template Service**: Orchestrates template generation
- **Generator Classes**: Language-specific template generation logic
- **Type Mapper**: Maps DSL types to language-specific types
- **Validation Middleware**: Validates incoming requests

## License

ISC