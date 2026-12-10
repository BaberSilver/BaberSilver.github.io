// Example programs offered in the editor. Add your own here.
const SAMPLES = [
 {
  "name": "Factorial (recursion)",
  "source": "int factorial(int n){\n    if (n <= 1) {\n        return 1;\n    }\n    return n * factorial(n - 1);\n}\n\nprint(factorial(5));\n"
 },
 {
  "name": "Loop and conditions",
  "source": "int i = 1;\nwhile (i <= 10) {\n    if (i % 2 == 0) {\n        print(i);\n    }\n    i = i + 1;\n}\n"
 },
 {
  "name": "A mistake to catch",
  "source": "int x;\nchar c = 'a';\nx = c + 1;\nprint(y);\n"
 },
 {
  "name": "input1.cpp",
  "source": "int pick(int a, int b, int c) {\n    return a * 100 + b * 10 + c;\n}\n\nint main() {\n    int x;\n    x = 3;\n    return pick(x, pick(0, 0, 2) + 1, x - 1);\n}\n"
 },
 {
  "name": "input2.cpp",
  "source": "int fact(int n){\n    if (n <= 1) {\n        return 1;\n    }\n    return n * fact(n - 1);\n}\n\nint fib(int n){\n    if (n < 2) {\n        return n;\n    }\n    return fib(n - 1) + fib(n - 2);\n}\n\nint gcd(int a, int b){\n    if (b == 0) {\n        return a;\n    }\n    return gcd(b, a % b);\n}\n\nint power(int base, int exp){\n    int r = 1;\n    while (exp > 0) {\n        r = r * base;\n        exp = exp - 1;\n    }\n    return r;\n}\n\nint f = fact(5);\nint g = gcd(48, 18);\nint p = power(2, 10);\n"
 },
 {
  "name": "input3.cpp",
  "source": "int max(int a, int b) {\n    int r;\n    if (a > b) {\n        r = a;\n    } else {\n        r = b;\n    }\n    return r;\n}\n\nint main() {\n    int x;\n    x = max(7, 12);\n    return x;\n}\n"
 }
];
