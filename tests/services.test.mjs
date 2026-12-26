import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

for (const lang of ['', 'en/']) {
  test(`service discovery and inquiry routing in ${lang || 'ar'}`, () => {
    const page = path => readFileSync(`dist/${lang}${path}index.html`, 'utf8');
    const home = page('');
    const services = page('services/');
    const contact = page('contact/');
    for (const id of ['app-publishing', 'otp-verification', 'walaa', 'aqar', 'cargo']) {
      assert.ok(home.includes(`service=${id}`) || home.includes(`services/#${id}`), id);
      assert.ok(services.includes(`id="${id}"`), id);
      assert.ok(services.includes(`href="/${lang}contact/?service=${id}`), id);
      assert.ok(contact.includes(`option value="${id}"`), id);
    }
  });
}
