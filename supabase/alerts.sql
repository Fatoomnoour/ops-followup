-- جدول يمنع تكرار التنبيه لنفس المهمة في نفس اليوم. شغّليه في SQL Editor بعد schema.sql
-- بدون أي سياسة = ما أحد يقدر يوصله إلا مفتاح service_role (يستخدمه سكربت GitHub Actions فقط).

create table if not exists alerts_sent (
  task_id uuid not null references tasks(id),
  branch_id uuid not null references branches(id),
  exec_date date not null,
  sent_at timestamptz not null default now(),
  primary key (task_id, branch_id, exec_date)
);

alter table alerts_sent enable row level security;
