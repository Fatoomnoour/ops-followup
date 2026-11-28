// منطق حالة المهمة (بدون أي اعتماد خارجي) — يشتغل في المتصفح وفي node للاختبار.
// الحالات: done | missed | upcoming | no_time

(function (root) {
  const TZ = 'Asia/Riyadh';

  // التاريخ والدقائق الحالية بتوقيت الرياض
  function riyadhNow(now) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(now || new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    return {
      date: `${get('year')}-${get('month')}-${get('day')}`,
      minutes: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10),
    };
  }

  // "10:00" أو "10:00:00" -> دقائق، وأي قيمة ناقصة -> null
  function toMinutes(t) {
    if (!t) return null;
    const m = /^(\d{1,2}):(\d{2})/.exec(String(t));
    return m ? parseInt(m[1], 10) * 60 + parseInt(m[2], 10) : null;
  }

  // execDate: تاريخ المهمة YYYY-MM-DD، now: كائن من riyadhNow
  function computeStatus({ dueTime, graceMinutes, execDate, now, done }) {
    if (done) return 'done';
    const due = toMinutes(dueTime);
    if (due === null) return 'no_time';
    if (execDate < now.date) return 'missed';
    if (execDate > now.date) return 'upcoming';
    return now.minutes > due + (graceMinutes || 0) ? 'missed' : 'upcoming';
  }

  const api = { riyadhNow, toMinutes, computeStatus };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.OpsStatus = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
