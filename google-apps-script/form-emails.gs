/**
 * Roof VA Solutions – website inquiry emails
 * Lives in the Google Form "Roof VA Solutions - Website Inquiries" (Extensions > Apps Script).
 * This file is a backup copy kept in the website repo.
 *
 * 1) Emails the full answers to info@roofvasolutions.com on every submission.
 *
 * Setup (one time): select `setup` in the toolbar and click Run, then approve Google's permission prompt.
 */

const NOTIFY_TO = 'info@roofvasolutions.com';
const REPLY_TO = 'info@roofvasolutions.com';

function setup() {
  const form = FormApp.getActiveForm();
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'onFormSubmit')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('onFormSubmit').forForm(form).onFormSubmit().create();
  Logger.log('Trigger installed. Email quota left today: ' + MailApp.getRemainingDailyQuota());
}

function onFormSubmit(e) {
  const answers = {};
  const rows = e.response.getItemResponses().map(r => {
    const title = r.getItem().getTitle();
    let value = r.getResponse();
    if (Array.isArray(value)) value = value.join(', ');
    value = String(value || '').trim();
    answers[title] = value;
    return [title, value];
  });

  const name = answers['Full name'] || '';
  const company = answers['Company name'] || '';
  const email = answers['Email address'] || '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // 1) Internal notification
  const table = rows.map(([q, a]) =>
    `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#5d6475;vertical-align:top;width:38%">${esc(q)}</td>` +
    `<td style="padding:8px 12px;border-bottom:1px solid #eee;color:#1f2330"><b>${esc(a) || '—'}</b></td></tr>`
  ).join('');
  MailApp.sendEmail({
    to: NOTIFY_TO,
    replyTo: validEmail ? email : REPLY_TO,
    name: 'Roof VA Website',
    subject: `New website inquiry: ${company || name}${answers["What's your monthly budget for this VA? (USD)"] ? ' (budget ' + answers["What's your monthly budget for this VA? (USD)"] + ')' : ''}`,
    htmlBody:
      `<div style="font-family:Arial,sans-serif;font-size:14px">` +
      `<p>New inquiry from the website contact form. Reply to this email to answer ${esc(name) || 'them'} directly.</p>` +
      `<table style="border-collapse:collapse;max-width:640px">${table}</table>` +
      `<p style="color:#5d6475;font-size:12px">Submitted ${esc(e.response.getTimestamp().toString())}</p></div>`,
  });
}

function esc(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
