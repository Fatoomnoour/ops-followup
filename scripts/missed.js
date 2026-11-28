// منطق اكتشاف المهام الفايتة (دالة نقية قابلة للاختبار)
const { computeStatus } = require('../web/status.js');

// branches: [{id,name}]، tasks: [{id,name,due_time,grace_minutes}]
// execs: [{task_id,branch_id}] لتاريخ اليوم، sent: [{task_id,branch_id}] تنبيهات اتبعتت اليوم
function findNewMissed({ branches, tasks, execs, sent, now }) {
  const done = new Set(execs.map((e) => e.branch_id + '|' + e.task_id));
  const already = new Set(sent.map((s) => s.branch_id + '|' + s.task_id));
  const out = [];
  for (const b of branches) {
    for (const t of tasks) {
      const k = b.id + '|' + t.id;
      const st = computeStatus({
        dueTime: t.due_time, graceMinutes: t.grace_minutes, execDate: now.date, now, done: done.has(k),
      });
      if (st === 'missed' && !already.has(k)) {
        out.push({ branch_id: b.id, task_id: t.id, branch: b.name, task: t.name, due: (t.due_time || '').slice(0, 5) });
      }
    }
  }
  return out;
}

function buildEmail(missed, date) {
  const lines = missed.map((m) => `- ${m.branch}: ${m.task} (الوقت المطلوب ${m.due})`);
  return {
    subject: `تنبيه: ${missed.length} مهمة فاتت — ${date}`,
    body: `السلام عليكم،\n\nالمهام التالية فات وقتها وما انسجّل لها تنفيذ:\n\n${lines.join('\n')}\n\nلوحة الالتزام للتفاصيل.`,
  };
}

module.exports = { findNewMissed, buildEmail };
