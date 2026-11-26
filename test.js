const assert = require('assert');
const { handler } = require('./app');

let status, body;
const res = { writeHead: (s) => { status = s; }, end: (b) => { body = b; } };

handler({}, res);
assert.strictEqual(status, 200);
assert.ok(body.includes('Hello'));
console.log('All tests passed');