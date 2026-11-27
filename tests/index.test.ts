/**
 * Auth module — smoke tests.
 */

import { start, generateToken, verifyToken } from "../src/index";

let passed = 0;
let failed = 0;

function assert(label: string, condition: boolean): void {
  if (condition) { console.log(`  ✅ ${label}`); passed++; }
  else           { console.error(`  ❌ ${label}`); failed++; }
}

const token = generateToken({ userId: "test-123" });

assert("start is a function",         typeof start         === "function");
assert("generateToken is a function", typeof generateToken === "function");
assert("verifyToken is a function",   typeof verifyToken   === "function");
assert("generateToken returns a string",  typeof token === "string");
assert("token has 3 JWT segments",        token.split(".").length === 3);
assert("verifyToken decodes valid token", verifyToken(token) !== null);
assert("verifyToken rejects tampered token", verifyToken(token + "x") === null);

console.log(`\n${passed}/${passed + failed} assertions passed`);
if (failed > 0) process.exit(1);
