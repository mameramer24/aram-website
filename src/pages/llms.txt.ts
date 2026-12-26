import { publishingLabel } from '@/config/platforms';
import { COMPANY } from '@/config/company';
import { UI_TRANSLATIONS } from '@/config/i18n';

export function GET() {
  const lines = ['# آرام | ARAM Information Technology'];
  for (const locale of ['ar','en'] as const) {
    const ar = locale === 'ar';
    const base = COMPANY.domain + (ar ? '/' : '/en/');
    lines.push('', '> ' + UI_TRANSLATIONS[locale].meta.ogDescription, '', ar ? '## خدمات آرام' : '## ARAM services', '');
    for (const service of COMPANY.services) {
      if (service.id === 'app-publishing') lines.push(`- [${publishingLabel[locale]}](${base}services/app-publishing/#requirements)`);
      const label = [service.product, service.title[locale]].filter(Boolean).join(' — ');
      lines.push(`- [${label}](${base}services/${service.id}/) — ${service.shortDesc[locale]}`);
    }
    lines.push('', `- [${UI_TRANSLATIONS[locale].nav.about}](${base}about/)`, `- [${UI_TRANSLATIONS[locale].nav.contact}](${base}contact/)`);
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
