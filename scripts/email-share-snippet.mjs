#!/usr/bin/env node
/** Prints the MailerLite share block (docs/email-snippets/share-this-page.template.html) filled in for one page.
 *  Usage: node scripts/email-share-snippet.mjs /winter-storm-prep/ "Winter Storm Prep Gear" > out.html */
import { readFile } from 'node:fs/promises';
const [, , path = '/', title = 'ReadyGearHub'] = process.argv;
const base = new URL(path, 'https://readygearhub.com').href;
const tag = (src) => base + '?utm_source=' + src + '&utm_medium=email_share';
const e = encodeURIComponent;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const tpl = await readFile(new URL('../docs/email-snippets/share-this-page.template.html', import.meta.url), 'utf8');
const vals = {
  TITLE: esc(title),
  TITLE_ENC: e(title),
  BODY_EMAIL_ENC: e(title + '\n\n' + tag('mailerlite_forward')),
  BODY_SMS_ENC: e(title + ' ' + tag('mailerlite_sms')),
  URL_FB_ENC: e(tag('mailerlite_facebook')),
  URL_X_ENC: e(tag('mailerlite_x')),
  URL_COPY: esc(tag('mailerlite')),
  URL_PLAIN: esc(base.replace(/^https:\/\//, '')),
};
process.stdout.write(tpl.replace(/<!--[\s\S]*?-->\n?/, '').replace(/\{\{(\w+)\}\}/g, (m, k) => vals[k] ?? m));
