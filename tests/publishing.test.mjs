import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

for(const locale of ['','en/']) test('Publishing form and entry point '+(locale||'ar'),()=>{
  const home=readFileSync('dist/'+locale+'index.html','utf8');
  const label=locale?'Request iPhone and Android app publishing':'طلب رفع تطبيق للايفون والاندرويد';
  assert.ok(home.includes(label) && home.includes('/'+locale+'services/app-publishing/#requirements'));
  assert.ok(readFileSync('dist/llms.txt','utf8').includes(label));
  const path='dist/'+locale+'services/';
  assert.ok(readFileSync(path+'index.html','utf8').includes('/'+locale+'services/app-publishing/#requirements'));
  const page=readFileSync(path+'app-publishing/index.html','utf8');
  assert.ok(page.includes(label) && page.includes('"@type":"ApplyAction"'));
  assert.doesNotMatch(page,/No account — publish through ARAM|ما عندي حساب|ما عندك حساب/);
  assert.doesNotMatch(page,/<select[^>]*name="account"[^>]*required/);
  assert.doesNotMatch(page,/بأي حساب ننشر|لمن تناسب هذه الخدمة|ما الذي تشمله الخدمة|Which account should publish|Who is this for|What does the service include/);
  for(const field of ['type','store','account','access','updates','transfer','email','privacy','short','full','ads','adId','audience','ratings','aab','ipa','consent'])
    assert.ok(page.includes('name="'+field+'"'),field);
  for(const name of ['access','updates','transfer']) assert.ok(page.includes('type="checkbox" name="'+name+'"'));
  assert.match(page,/data-api="https:\/\/[^"]+"/);
  assert.match(page,/type="reset"/);
  assert.match(page,/aria-labelledby="upload-title"/);
});
