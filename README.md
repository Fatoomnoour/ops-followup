# نظام متابعة التشغيل (تجربة الطاحونة)

بديل مجاني لريموتلي. الفكرة: مهمة مجدولة ← الموظف ينفّذها ويرفع صورة ← النظام يعرف إذا فاتت ← لوحة التزام للمشرف.

**نطاق التجربة:** فرعين (عنيزة - الدريس، عيون الجواء) ومهمة واحدة (تنظيف الطاحونة 10:00 بصورة).

> الريبو عام. ممنوع نحط فيه باسوردات أو مفاتيح أو أرقام جوالات أو بيانات عملاء أو أرقام مبيعات.

## الملفات
- `supabase/schema.sql` — الجداول والصلاحيات ومخزن الصور (خاص).
- `supabase/seed.sql` — بيانات التجربة (فرعين + مهمة الطاحونة).
- `web/index.html` — صفحة الموظف (المهام + رفع الصورة).
- `web/manager.html` — لوحة المشرف.
- `web/status.js` — منطق الحالة (تم / فاتت / قادمة / بدون وقت) بتوقيت الرياض.
- `tests/status.test.js` — اختبار المنطق: `node tests/status.test.js`

## التشغيل (تسوّينه فاطمة بنفسها)
1. سجّلي في https://supabase.com وأنشئي مشروع جديد (مجاني).
2. من SQL Editor شغّلي `supabase/schema.sql` ثم `supabase/seed.sql`.
3. من Authentication أنشئي حساب لكل فرع وحساب للمشرف، وربطيهم بملف `profiles` (التعليمات في آخر `seed.sql`).
4. `web/config.js` فيه رابط المشروع والمفتاح العام (publishable) فقط. ما نحط فيه `service_role` أبداً.
5. النشر تلقائي على GitHub Pages: فعّلي من Settings > Pages ثم Source: GitHub Actions. الصفحات: `index.html` للموظف و`manager.html` للمشرف. (Pages المجاني يتطلب الريبو عام.)

## قيم افتراضية تحتاج قرارك
- مهلة التنفيذ بعد الوقت المطلوب: 60 دقيقة (قيمة افتراضية للتجربة).
- أوقات باقي المهام: غير متوفرة (تحددها فاطمة).

## تنبيه المشرف بالإيميل (مجاني)
GitHub Actions كل نصف ساعة ← يفحص المهام الفايتة ← يرسل إيميل واحد عن كل مهمة (ما يتكرر) عبر Google Apps Script.
1. في Supabase شغّلي `supabase/alerts.sql`.
2. في https://script.google.com أنشئي مشروع والصقي `apps-script/Alert.gs`، وأضيفي Script Properties (`ALERT_TOKEN` و`MANAGER_EMAIL`)، ثم Deploy كـ Web app (Execute as: Me، Access: Anyone) وانسخي الرابط.
3. في GitHub > Settings > Secrets and variables > Actions أضيفي Secrets: `SUPABASE_URL` و`SUPABASE_SERVICE_ROLE_KEY` و`ALERT_WEBHOOK_URL` و`ALERT_TOKEN`، وVariable باسم `ALERTS_ENABLED` قيمته `true`.
4. جرّبي من تبويب Actions ← تنبيه المهام الفايتة ← Run workflow.
> مفتاح `service_role` يروح في GitHub Secrets فقط، ولا يندكتب في أي ملف ولا في الشات.

## لسه ما انبنى
- التقرير الأسبوعي.
- باقي المهام والفروع.
