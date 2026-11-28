const assert = require('assert');
const { computeStatus, toMinutes, riyadhNow } = require('../web/status.js');

const now = { date: '2026-11-28', minutes: 11 * 60 }; // 11:00

// تمت
assert.strictEqual(computeStatus({ dueTime: '10:00', graceMinutes: 60, execDate: '2026-11-28', now, done: true }), 'done');
// الساعة 11:00 والموعد 10:00 + مهلة 60 = ما فاتت لسه
assert.strictEqual(computeStatus({ dueTime: '10:00', graceMinutes: 60, execDate: '2026-11-28', now, done: false }), 'upcoming');
// بعد المهلة = فاتت
assert.strictEqual(computeStatus({ dueTime: '10:00', graceMinutes: 60, execDate: '2026-11-28', now: { date: '2026-11-28', minutes: 11 * 60 + 1 }, done: false }), 'missed');
// بدون وقت
assert.strictEqual(computeStatus({ dueTime: null, graceMinutes: 60, execDate: '2026-11-28', now, done: false }), 'no_time');
// يوم سابق ما تنفذ = فاتت
assert.strictEqual(computeStatus({ dueTime: '10:00', graceMinutes: 60, execDate: '2026-11-27', now, done: false }), 'missed');
// يوم قادم
assert.strictEqual(computeStatus({ dueTime: '10:00', graceMinutes: 60, execDate: '2026-11-29', now, done: false }), 'upcoming');

assert.strictEqual(toMinutes('10:00:00'), 600);
assert.strictEqual(toMinutes(''), null);

// توقيت الرياض = UTC+3
const r = riyadhNow(new Date('2026-11-28T07:05:00Z'));
assert.deepStrictEqual(r, { date: '2026-11-28', minutes: 10 * 60 + 5 });
const r2 = riyadhNow(new Date('2026-11-28T22:30:00Z')); // 01:30 اليوم التالي بالرياض
assert.deepStrictEqual(r2, { date: '2026-11-29', minutes: 90 });

console.log('كل الاختبارات نجحت');
