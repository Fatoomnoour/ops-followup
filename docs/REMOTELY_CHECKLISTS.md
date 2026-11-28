# قوائم ريموتلي وحالة استيرادها (28/11/2026)

مصدر الحقيقة لأي ايجنت يكمل شغل الاستيراد. القراءة كانت من ريموتلي (app.remotely.store، حساب الأدمن، قراءة فقط) عبر المتصفح السحابي. ما نخترع خطوات ولا أنواع ما اتقرت.

## القواعد
- الاستيراد يعمل قائمة في `ops.checklists` وخطواتها في `ops.checklist_actions` بدون جدولة (ما فيه `schedules` ولا `task_runs`). الوصف: «مستورد من ريموتلي (رقم …)».
- كل الخطوات `required=true`، والنوع كما في ريموتلي (camera أو ok).
- الأسماء العربية ترجمتي أنا للأسماء الإنجليزية (الإنجليزي محفوظ في `name->>'en'`)، وتتعدل لو فاطمة حبت. أسماء بدون ترجمة واضحة تُركت بالإنجليزي.
- الجدولة (وقت، أيام، فروع) تنعمل بعد ما فاطمة تحدد الوقت والفروع لكل قائمة عبر `ops_create_task` أو صفحة `/v2/builder.html`. لا نجدول من عندنا.
- ريموتلي 17 قائمة كلها بتاريخ إنشاء 12/12/2024 ماعدا «Tasks of branch supervisors» (21/05/2025، 0 خطوة، Geofenced، ما اتستوردت).

## الجدول (رقم ريموتلي ← رقمنا في ops.checklists)
| ريموتلي | الاسم في ريموتلي | خطواتها | عندنا | الحالة |
|---|---|---|---|---|
| 1406 | open glinder filter | 1 كاميرا (وصف: kindly open glinder filter and clean it) | 19 | مستوردة |
| 1407 | Espresso Grinder | 1 كاميرا | 22 | مستوردة |
| 1408 | Sweets expiration date | كاميرا + Ok | 12 | مستوردة |
| 1409 | Open and clean Ice cream Machine | 1 كاميرا | 9 | مستوردة |
| 1410 | Cleaning requirements | 4 كاميرا (الطاولات، الأرضيات، الثلاجة، المايكرويف) | 10 | مستوردة |
| 1411 | Saturday inspections | 3 كاميرا (المكيف، فلتر ماكينة الثلج، Lupine soap coffee day) | 13 | مستوردة |
| 1412 | Backflash shore basket steam head soap (baowdr) | 1 كاميرا | 11 | مستوردة |
| 1413 | Ice cream machine inspection | 1 كاميرا (Wash Ice cream machine) | 20 | مستوردة |
| 1414 | Filter grinder pills (photo) | 1 كاميرا | 17 | مستوردة |
| 1415 | Shore basket steam head | 3 كاميرا (Esteem solution، Backflash، Basket shower screen) | 16 | مستوردة |
| 1416 | All items are ready | 1 Ok | 15 | مستوردة |
| 1419 | Clean the glass and panel | 3 كاميرا (الزجاج، اللوحة، المنطقة المحيطة) | 14 | مستوردة |
| 1420 | Wash tools with soap | 1 كاميرا (Kindly take a photo) | 21 | مستوردة |
| 1421 | Complete washing with soap | 1 كاميرا (Kindly take a photo) | 18 | مستوردة |
| 1417 | Check the cash box | 1 خطوة نوع Check بـ2 خيارات | — | **ما اتستوردت**: أسماء الخيارات مو ظاهرة في الجدول، تحتاج فتح الخطوة |
| 1418 | Check delivery apps devices | 1 خطوة نوع Check بـ3 خيارات | — | **ما اتستوردت**: نفس السبب |
| — | Tasks of branch supervisors | 0 خطوة | — | ما اتستوردت (فاضية، Geofenced) |

ملاحظة: الرقم 1422 في ريموتلي رجّع صفحة فاضية (غير متوفر).

## جدولة ريموتلي الحالية (ملاحظة، ما اتنقلت)
ظهر في تبويب Tasks لقائمة «Espresso Grinder» (1407) ليوم 28/11: 6 مهام، واحدة لكل موقع، كلها بحالة Next وتبدأ «11:00 PM»: عيون الجواء، بريدة علي، البدائع، رياض الخبراء (اسم الموظف Nuzhah)، الرس، عنيزة. المنطقة الزمنية المعروضة في المتصفح غير مؤكدة، فوقت التشغيل الفعلي بتوقيت الرياض: غير متوفر، المصدر: يتأكد من فاطمة أو من إعدادات المهمة في ريموتلي.

أرقام التنفيذ التي ظهرت في قائمة ريموتلي (إجمالي مهام، تمّ/فات/جاي) لقراءة فقط:
- Cleaning requirements: 8 تمّت، 5 فاتت، 6 قادمة (من 19)
- Wash tools with soap: 2 تمّت، 1 فاتت، 2 قادمة (من 5)
- Check delivery apps devices / Check the cash box / All items are ready: 1 تمّت، 1 فاتت، 6 قادمة (من 8 لكل قائمة)
- Filter grinder pills (photo): 0 تمّت، 6 قادمة، 2 جارية (من 8)
- Ice cream machine inspection: 5 قادمة (من 5)
- Open and clean Ice cream Machine: 2 فاتت (من 2)
- Espresso Grinder: 6 قادمة (من 6)، open glinder filter: 11 فاتت (من 11)
- Sweets expiration date: 2 قادمة، Complete washing with soap: 2 قادمة

## الخطوة التالية
1. فاطمة تحدد لكل قائمة: الوقت، الأيام، الفروع، ومدة السماح (الافتراضي عندنا 60 دقيقة).
2. نفتح خطوتي «Check» (1417 و1418) في ريموتلي، نقرا أسماء الخيارات، ونستوردهم كنوع `check` أو `select`.
3. القوالب (Templates) الـ25 في ريموتلي لسه ما اتقرت.
4. بعد أي تغيير: حدّث HANDOFF.md وملف المشروع 04 وسجل التغييرات.
