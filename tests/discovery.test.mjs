import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync('dist/' + path, 'utf8');
const site = 'https://aram.lat/';
const pages = [...read('sitemap-0.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const ids = ['booking-systems','whatsapp-integration','ai-marketing','custom-ai-systems','app-publishing','walaa','aqar','cargo','otp-verification','meta-account-security'];
const routes = ['', 'about/','contact/','data-deletion/','privacy/','terms/','services/', ...ids.map(id=>'services/'+id+'/')];

test('sitemap lists only public pages with working translations', () => {
  assert.ok(read('robots.txt').includes('Sitemap: '+site+'sitemap-index.xml'));
  assert.ok(read('sitemap-index.xml').includes(site+'sitemap-0.xml'));
  assert.deepEqual(pages.sort(), routes.flatMap(route=>[site+route,site+'en/'+route]).sort());
  assert.match(read('404.html'),/content="noindex"/);
  const titles = new Set();
  for (const url of pages) {
    const path = url.slice(site.length);
    const html = read(path+'index.html');
    const ar = site+path.replace(/^en\//,'');
    assert.ok(html.includes('rel="canonical" href="'+url+'"'),url);
    assert.ok(html.includes('hreflang="x-default" href="'+ar+'"'),url);
    assert.ok(html.includes('hreflang="en" href="'+ar.replace(site,site+'en/')+'"'),url);
    for (const tag of ['og:image','twitter:image']) {
      assert.ok(html.includes(tag+'" content="'+site+'images/aram-share.jpg"'),url);
    }
    assert.ok(html.includes(site+'images/aram-share-square.jpg'));
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
    const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
    if(path===''||path==='en/'){
      const catalog=schemas.find(s=>s['@type']==='Organization').hasOfferCatalog;
      assert.deepEqual(catalog.itemListElement.map(o=>o.url).sort(),ids.map(id=>site+path+'services/'+id+'/').sort());
    }
    const service = path.match(/services\/(.+)\//);
    if (service) {
      const entry = schemas.find(s=>s['@type']==='Service');
      assert.equal(entry.url,url);
      assert.equal(entry.provider['@id'],site+'#organization');
      assert.ok(read(path.replace(service[1]+'/','')+'index.html').includes('href="/'+path+'"'));
      assert.ok(read('llms.txt').includes(url));
      assert.ok(html.includes('contact/?service='+service[1]));
    }
  }
  assert.equal(titles.size,pages.length);
});

test('public pages are crawlable from the homepage in their language', () => {
  for (const url of pages) {
    const path = url.slice(site.length);
    const lang = path.startsWith('en/') ? 'en/' : '';
    const html = read(path+'index.html');
    assert.doesNotMatch(html, /<meta[^>]*content="[^"]*noindex/i);
    assert.match(html, /<h1[ >]/);
    if (path !== lang) assert.ok(read(lang+'index.html').includes('href="/'+path+'"'), url);
    if (path.endsWith('data-deletion/')) assert.ok(html.includes('mailto:contact@aram.lat'));
  }
});
