# ملف التسليم — اقرأه أول شي في أي جلسة جديدة

آخر تحديث: 2026-11-28 (مساءً) · المشروع: نظام متابعة مهام الفروع (بديل ريموتلي) · المسؤولة: فاطمة

> الهدف من الملف: لو الجلسة انقطعت، أي جلسة ثانية تقرأ هذا الملف وتكمل من نفس النقطة بدون ما تعيد شي. بعد أي شغل يتحدّث هذا الملف وملف `docs/BUILD_GUIDE.md` وملف المشروع `claude/04_ops_followup_السيستم.md`.

## 1) القرار المعتمد (28/11)

عندنا نسختان. **المعتمدة هي النسخة الثانية (v2)**، وكل تطوير جديد عليها:

| | النسخة الأولى (v1) | النسخة الثانية (v2) ✅ المعتمدة |
|---|---|---|
| القاعدة | جداول `public` (branches, tasks, executions, profiles, alerts_sent) | مخطط `ops` الكامل |
| التنبيه | GitHub Actions + Apps Script + Gmail | pg_cron + Edge Function + Resend |
| الصفحات | `web/index.html` و`web/manager.html` | `web/v2/index.html` (الموظف فقط حالياً) |
| الحالة | تجربة ناجحة، تُعتبر قديمة | قيد التفعيل |

قواعد التعامل مع v1: ما نحذف جداولها ولا ملفاتها قبل موافقة فاطمة. تنبيه v1 معطّل أصلاً (متغير `ALERTS_ENABLED` غير مفعّل). لو v2 اشتغلت بالكامل نعرض على فاطمة أرشفة v1.

## 2) وين كل شي

| الشي | المكان |
|---|---|
| الريبو | https://github.com/Fatoomnoour/ops-followup (عام، الفرع main) |
| الموقع | https://fatoomnoour.github.io/ops-followup/ — صفحة v2: `/v2/` |
| قاعدة البيانات | Supabase مشروع `ops-followup`، المعرّف `iihnmroziiishqxczczi`، المنطقة eu-west-1 |
| الأدلة | `docs/BUILD_GUIDE.md` (الخطة)، `docs/V2_STATUS.md` (حالة v2)، وهذا الملف |
| ملف المشروع | `claude/04_ops_followup_السيستم.md` في مشروع «السيستم المشترك» |

الأسرار (RESEND_API_KEY, ALERT_FROM, service_role) في Supabase Edge Function Secrets فقط. ما تنكتب في الريبو ولا الشات.

## 3) اللي موجود فعلاً في v2 (تحقّقت منه من Supabase يوم 28/11)

- جداول `ops`: businesses, projects, sites, profiles, profile_sites, checklists, checklist_actions, schedules, schedule_targets, task_runs, submissions, tickets, corrective_actions, notification_outbox, audit_log. كلها RLS مفعّل.
- أنواع الخطوات (`action_type`): camera, photo, check, ok, yes_no, select, conditional, number, text, voice, file, date, time, datetime, stopwatch.
- حالات المهمة: next, in_progress, done, missed.
- المهام المجدولة (pg_cron): `ops-generate-runs` (00:05 الرياض)، `ops-mark-missed` و`ops-send-alerts` (كل 10 دقايق)، `ops-purge-photos` (يومياً، يحذف الصور الأقدم من 14 يوم).
- Edge Functions: `send-ops-alerts` و`purge-ops-photos` (كلاهما ACTIVE).
- مخزن صور خاص `run-photos` (حد 1 ميجا).
- دوال الصفحة: `public.ops_my_runs()` و`public.ops_submit()`.
- البيانات الحالية: شركة واحدة، موقعان (عنيزة - الدريس، عيون الجواء)، قائمة واحدة «تنظيف الطاحونة» بجدولة واحدة، ومشرفة تجريبية واحدة اسمها «فاطمة (مشرفة تجريبية)» مربوطة بالموقعين.
- مهام اليوم 28/11 للموقعين انقلبت «فائتة» وأُرسل تنبيهان (حالة `sent` في الـ outbox). **ما تأكدت إن الإيميل وصل فعلاً.** لازم فاطمة تتأكد من بريدها.

## 4) غير مكتمل أو مو متأكد منه

1. **Site URL في Supabase Auth لسه localhost.** لازم يتغير إلى `https://fatoomnoour.github.io/ops-followup/` من [URL Configuration](https://supabase.com/dashboard/project/iihnmroziiishqxczczi/auth/url-configuration) (فاطمة تسويها، أو أطلب منها).
2. **SMTP للإيميلات.** كود الدخول بالإيميل بدون SMTP مخصص محدود الإرسال. المرسل المذكور `alerts@mail.rshaf.sa` — ما تحققت إن دومين الإرسال موثّق في Resend.
3. **صفحة المشرف في v2 غير موجودة.** الموجودة صفحة موظف فقط. لوحة المشرف القديمة (`web/manager.html`) تقرأ جداول v1.
4. **صفحة v2 ما اتجرّبت في متصفح حقيقي** بعد الدمج.
5. حسابات الموظفين الفعليين ما أنشئت، والمشرفين الفعليين بانتظار قرار فاطمة بالإيميلات.
6. حسابي التجريبي `rshaf.mkt@gmail.com` مربوط في v1 (مشرف). مو مربوط في ops.
7. تحذيرات أمان معروفة: دالتا `public.is_manager` و`public.my_branch` قابلتان للتنفيذ من المسجّلين (لازم لسياسات v1)، وحماية كلمات السر المسرّبة معطّلة. جدولا `alerts_sent` و`notification_outbox` بلا سياسات عن قصد.

## 5) الخطوة التالية بالترتيب

1. تغيير Site URL، ثم تجربة `/v2/` بإيميل فاطمة التجريبي والتأكد من وصول الكود.
2. التأكد من وصول إيميل التنبيه، وضبط الاسم الظاهر للمرسل.
3. بناء **لوحة المشرف v2** (`web/v2/manager.html`): تقرأ `task_runs` وتعرض الحالة والصور والنسبة حسب اليوم والموقع.
4. بناء **صفحة بناء القوائم والجدولة** (المدير يضيف قائمة وخطواتها ووقتها ومواقعها).
5. التذاكر والإجراءات التصحيحية (الجداول موجودة، تنقص الصفحات).
6. التقارير: تصدير CSV وتقرير أسبوعي.
7. فتح خطوات قوائم ريموتلي الـ17 وقوالبه الـ25 واستيرادها للجداول (الأسماء وعدد الخطوات محفوظة في الشيت التجريبي: `1dGe_rFbCsM0FCpQ9ktbq2uAfTT1LxH7TLkU46WqW5XI`).
8. حسابات الفروع الفعلية.

## 6) قواعد ثابتة للشغل على هذا المشروع

- أدوات مجانية فقط. لا باسوردات ولا مفاتيح ولا توكنات في الشات أو الريبو.
- فاطمة ما تقدر تنسخ نص من الشات: كل خطوة تنبعث كرابط يُضغط، والنص المنسوخ يُرسل في كارت.
- نصوص الواجهة والإيميلات بالسعودي الأبيض، والرد على فاطمة بالمصري.
- ما نخترع أرقام: أوقات المهام غير الطاحونة (10:00) «غير متوفر».
- كل براند منفصل. هذا النظام الآن لرشف فقط، ولا يُخلط مع آرميما أو بيرك.
- كل migration يعقبه فحص `get_advisors` (security).
- بعد أي تغيير: حدّث هذا الملف + BUILD_GUIDE + ملف المشروع + سجل التغييرات.

## 7) أوامر تحقق سريعة

- الاختبارات: `node tests/status.test.js && node tests/missed.test.js`
- حالة مهام اليوم: `select id, site_id, status, start_at, end_at from ops.task_runs order by id desc;`
- المهام المجدولة: `select jobname, schedule, active from cron.job;`
- الإيميلات الصادرة: `select id, kind, status, sent_at from ops.notification_outbox order by id desc;`

## 8) سجل التسليم

| التاريخ | اللي صار |
|---|---|
| 2026-11-28 | جلستان متوازيتان: واحدة بنت v1، وثانية بنت v2. اتخذ قرار الاعتماد على v2 ودُمج فرع `ops-v2-staff-page` في main وكُتب هذا الملف |
