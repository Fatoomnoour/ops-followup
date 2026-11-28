/**
 * يستقبل التنبيه من GitHub Actions ويرسله إيميل للمشرف (مجاني عبر Gmail).
 * الإعداد (تسوّينه فاطمة): Project Settings > Script Properties، أضيفي:
 *   ALERT_TOKEN      = كلمة سرية طويلة (نفس اللي تحطينها في GitHub Secrets)
 *   MANAGER_EMAIL    = إيميل المشرف اللي يوصله التنبيه
 * ثم Deploy > New deployment > Web app: Execute as = Me، Who has access = Anyone.
 * ما نكتب أي إيميل أو توكن في الكود.
 */
function doPost(e) {
  var props = PropertiesService.getScriptProperties();
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return ContentService.createTextOutput('bad request');
  }
  if (!data || data.token !== props.getProperty('ALERT_TOKEN')) {
    return ContentService.createTextOutput('forbidden');
  }
  MailApp.sendEmail(props.getProperty('MANAGER_EMAIL'), String(data.subject).slice(0, 200), String(data.body).slice(0, 5000));
  return ContentService.createTextOutput('ok');
}
