// أدوات مشتركة بين صفحة الموظف وصفحة المشرف
const cfg = window.OPS_CONFIG;
const sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

const STATUS_LABEL = { done: 'تم', missed: 'فاتت', upcoming: 'قادمة', no_time: 'بدون وقت' };

function el(tag, attrs = {}, ...children) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const c of children) n.append(c);
  return n;
}

// يصغّر الصورة قبل الرفع عشان نوفّر في التخزين المجاني
async function compressImage(file, maxSide = 1280, quality = 0.75) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res) => c.toBlob(res, 'image/jpeg', quality));
}

// شاشة الدخول: تستدعي onReady(user) بعد نجاح الدخول
function setupAuth(root, onReady) {
  async function show() {
    const { data } = await sb.auth.getSession();
    if (data.session) return onReady(data.session.user);
    root.replaceChildren(
      el('h2', {}, 'تسجيل الدخول'),
      el('input', { id: 'email', type: 'email', placeholder: 'الإيميل', autocomplete: 'username' }),
      el('input', { id: 'pass', type: 'password', placeholder: 'كلمة المرور', autocomplete: 'current-password' }),
      el('button', {
        onclick: async () => {
          const { error } = await sb.auth.signInWithPassword({
            email: document.getElementById('email').value.trim(),
            password: document.getElementById('pass').value,
          });
          if (error) alert('تعذّر الدخول: ' + error.message);
          else show();
        },
      }, 'دخول'),
    );
  }
  show();
}

async function logout() { await sb.auth.signOut(); location.reload(); }
