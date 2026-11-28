-- بيانات التجربة: فرعين + مهمة الطاحونة فقط. شغّليه بعد schema.sql

insert into branches (name) values ('عنيزة - الدريس'), ('عيون الجواء')
on conflict (name) do nothing;

-- الوقت 10:00 من فاطمة. المهلة 60 دقيقة قيمة افتراضية للتجربة.
insert into tasks (code, name, shift, due_time, grace_minutes, photo_required)
values ('T01', 'تنظيف الطاحونة', 'am', '10:00', 60, true)
on conflict (code) do nothing;

-- بعد إنشاء حسابات الدخول من Supabase > Authentication، اربطيها (غيّري الإيميلات):
-- insert into profiles (user_id, role, branch_id)
-- select u.id, 'employee', b.id from auth.users u, branches b
-- where u.email = 'EMPLOYEE_EMAIL_HERE' and b.name = 'عيون الجواء';
--
-- insert into profiles (user_id, role) select id, 'manager' from auth.users where email = 'MANAGER_EMAIL_HERE';
