const test = require('node:test');
const assert = require('node:assert/strict');
const remaining = require('./src/duration');

test('counts across months and stops at zero', () => {
  assert.deepEqual(remaining((45 * 86400 + 3723) * 1000),
    {days: '45', hours: '01', minutes: '02', seconds: '03'});
  assert.deepEqual(remaining(-1), {days: '0', hours: '00', minutes: '00', seconds: '00'});
  assert.equal(remaining(86400000 - 1).hours, '23');
});
