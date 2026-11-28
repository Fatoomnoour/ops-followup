// يشتغل من GitHub Actions: يفحص المهام الفايتة ويرسل تنبيه واحد لكل مهمة فاتت.
// المتغيرات تجي من GitHub Secrets (ما تنكتب في الكود):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ALERT_WEBHOOK_URL, ALERT_TOKEN
// DRY_RUN=1 يطبع بدون إرسال أو تسجيل.
const { riyadhNow } = require('../web/status.js');
const { findNewMissed, buildEmail } = require('./missed.js');

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ALERT_WEBHOOK_URL, ALERT_TOKEN, DRY_RUN } = process.env;

async function rest(path, opts = {}) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...opts,
    headers: {
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
      ...(opts.headers || {}),
    },
  });
  if (!r.ok) throw new Error(`${path}: ${r.status} ${await r.text()}`);
  return r.status === 204 || opts.method === 'POST' ? null : r.json();
}

(async () => {
  for (const k of ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY']) if (!process.env[k]) throw new Error(`ناقص: ${k}`);
  if (!DRY_RUN) for (const k of ['ALERT_WEBHOOK_URL', 'ALERT_TOKEN']) if (!process.env[k]) throw new Error(`ناقص: ${k}`);

  const now = riyadhNow();
  const [branches, tasks, execs, sent] = await Promise.all([
    rest('branches?select=id,name'),
    rest('tasks?select=id,name,due_time,grace_minutes&active=eq.true'),
    rest(`executions?select=task_id,branch_id&exec_date=eq.${now.date}`),
    rest(`alerts_sent?select=task_id,branch_id&exec_date=eq.${now.date}`),
  ]);

  const missed = findNewMissed({ branches, tasks, execs, sent, now });
  if (!missed.length) return console.log('ما فيه مهام فايتة جديدة');

  const mail = buildEmail(missed, now.date);
  if (DRY_RUN) return console.log(mail.subject + '\n' + mail.body);

  const res = await fetch(ALERT_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' }, // Apps Script يقبل text/plain بدون preflight
    body: JSON.stringify({ token: ALERT_TOKEN, subject: mail.subject, body: mail.body }),
    redirect: 'follow',
  });
  const txt = await res.text();
  if (!res.ok || !txt.includes('ok')) throw new Error('فشل الإرسال: ' + res.status + ' ' + txt.slice(0, 200));

  // نسجّل بعد نجاح الإرسال عشان ما يتكرر التنبيه
  await rest('alerts_sent', {
    method: 'POST',
    body: JSON.stringify(missed.map((m) => ({ task_id: m.task_id, branch_id: m.branch_id, exec_date: now.date }))),
  });
  console.log('تم إرسال تنبيه عن', missed.length, 'مهمة');
})().catch((e) => { console.error(e.message); process.exit(1); });
