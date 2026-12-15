/**
 * Roof VA Solutions – website inquiry emails
 * Lives in the Google Form "Roof VA Solutions - Website Inquiries" (Extensions > Apps Script).
 * This file is a backup copy kept in the website repo.
 *
 * 1) Emails the full answers to info@roofvasolutions.com on every submission.
 * 2) Sends the person who submitted a short thank-you auto-reply.
 *
 * Setup (one time): select `setup` in the toolbar and click Run, then approve Google's permission prompt.
 */

const NOTIFY_TO = 'info@roofvasolutions.com';
const REPLY_TO = 'info@roofvasolutions.com';
const SENDER_NAME = 'Roof VA Solutions';
const BOOKING_URL = 'https://calendly.com/paul-roofvasolutions/discovery-call-w-roof-va-solutions';
const WEBSITE_URL = 'https://roofvasolutions.com';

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
  const firstName = name.split(/\s+/)[0] || 'there';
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

  // 2) Auto-reply to the person who submitted
  if (!validEmail) return;
  const roles = answers['What role(s) do you need help with?'] || '';
  MailApp.sendEmail({
    to: email,
    replyTo: REPLY_TO,
    name: SENDER_NAME,
    subject: 'We got your request – Roof VA Solutions',
    htmlBody:
      `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#1f2330;max-width:600px">` +
      `<p>Hi ${esc(firstName)},</p>` +
      `<p>Thanks for reaching out to Roof VA Solutions${company ? ' on behalf of ' + esc(company) : ''}. We received your request` +
      `${roles ? ' for help with <b>' + esc(roles) + '</b>' : ''} and will get back to you within 1 business day.</p>` +
      `<p>Here's what happens next: we'll review your needs and budget, then reach out to talk through the right VA for your team. ` +
      `You set the budget, we find the right pre-trained VA, and we handle their payroll.</p>` +
      `<p>Want to talk sooner? <a href="${BOOKING_URL}" style="color:#d9327f;font-weight:bold">Book a free discovery call</a>.</p>` +
      `<p>Talk soon,<br>Martin<br>Roof VA Solutions<br>` +
      `<a href="${WEBSITE_URL}" style="color:#d9327f">roofvasolutions.com</a> · +1 602-922-9630</p>` +
      `<p style="color:#8a90a0;font-size:12px">You're receiving this because you submitted the contact form on roofvasolutions.com. Just reply to this email if you have questions.</p>` +
      `</div>`,
  });
}

function esc(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
