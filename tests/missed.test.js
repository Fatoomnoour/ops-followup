const assert = require('assert');
const { findNewMissed, buildEmail } = require('../scripts/missed.js');

const branches = [{ id: 'b1', name: 'عنيزة - الدريس' }, { id: 'b2', name: 'عيون الجواء' }];
const tasks = [
  { id: 't1', name: 'تنظيف الطاحونة', due_time: '10:00:00', grace_minutes: 60 },
  { id: 't2', name: 'بدون وقت', due_time: null, grace_minutes: 60 },
];
const late = { date: '2026-11-28', minutes: 12 * 60 };      // 12:00 بعد المهلة
const early = { date: '2026-11-28', minutes: 10 * 60 + 30 }; // داخل المهلة

// فرع نفّذ وفرع لا: ينبّه عن الفرع الثاني فقط، والمهمة بدون وقت ما تنبّه
let r = findNewMissed({ branches, tasks, execs: [{ branch_id: 'b2', task_id: 't1' }], sent: [], now: late });
assert.deepStrictEqual(r.map((x) => x.branch_id + '|' + x.task_id), ['b1|t1']);

// داخل المهلة = ما فيه تنبيه
assert.strictEqual(findNewMissed({ branches, tasks, execs: [], sent: [], now: early }).length, 0);

// اتبعت له تنبيه قبل = ما يتكرر
assert.strictEqual(findNewMissed({ branches, tasks, execs: [], sent: [{ branch_id: 'b1', task_id: 't1' }, { branch_id: 'b2', task_id: 't1' }], now: late }).length, 0);

const mail = buildEmail(r, '2026-11-28');
assert.ok(mail.subject.includes('1 مهمة') && mail.body.includes('عنيزة - الدريس') && mail.body.includes('10:00'));

console.log('اختبارات التنبيه نجحت');
