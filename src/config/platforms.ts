import type { ServiceDefinition } from './company';

export const platforms: ServiceDefinition[] = [
  {
    id: 'app-publishing',
    title: { ar: 'نشر التطبيقات', en: 'App publishing' },
    shortDesc: { ar: 'ننشر تطبيقك على App Store وGoogle Play عبر حسابات شركة آرام.', en: 'Publish your app on the App Store and Google Play through ARAM’s company accounts.' },
    fullDesc: {
      ar: 'نراجع معك ملفات التطبيق وبيانات المتجر، ثم نقدّم التطبيقات المؤهلة للمراجعة عبر حسابات شركة آرام على App Store وGoogle Play. يخضع القبول لقرار كل متجر.',
      en: 'We review your build and listing with you, then submit eligible apps through ARAM’s company accounts on the App Store and Google Play. Each store makes its own approval decision.',
    },
    targetAudience: { ar: 'أصحاب التطبيقات وفرق التطوير.', en: 'App owners and development teams.' },
    keyPoints: { ar: ['تجهيز صفحة التطبيق', 'تقديم النسخة للمراجعة', 'متابعة ملاحظات المتجر'], en: ['Listing preparation', 'Build submission', 'Review follow-up'] },
    ctaText: { ar: 'ناقش نشر تطبيقك', en: 'Discuss your app' },
    inquiryText: { ar: 'نشر تطبيق عبر حساب آرام', en: 'Publishing with ARAM' },
  },
  {
    id: 'walaa', product: 'Walaa',
    title: { ar: 'ولاء لبطاقات الولاء', en: 'Digital loyalty cards' },
    shortDesc: { ar: 'منصة وتطبيق لإدارة بطاقات الولاء ومكافأة العملاء على مشترياتهم.', en: 'A platform and app for loyalty cards and customer rewards.' },
    fullDesc: { ar: 'مع منصّة ولاء، يمكن لمتجرك تقديم بطاقة ولاء رقمية لعملائه. ومن تطبيق ولاء، يجد العميل بطاقته ويتابع مكافآته عند التسوّق.', en: 'Merchants use Walaa to offer digital loyalty cards. Customers can open their cards and follow their rewards in the Walaa app.' },
    targetAudience: { ar: 'المتاجر والمطاعم وعملاؤها.', en: 'Stores, restaurants and their customers.' },
    keyPoints: { ar: ['إدارة بطاقات الولاء', 'تطبيق للعملاء', 'متابعة المكافآت'], en: ['Card management', 'Customer app', 'Reward tracking'] },
    ctaText: { ar: 'استفسر عن ولاء', en: 'Ask about Walaa' },
    inquiryText: { ar: 'بطاقات ولاء', en: 'Walaa loyalty cards' },
  },
  {
    id: 'aqar', product: 'Aqar',
    title: { ar: 'عقار من آرام', en: 'Aqar by ARAM' },
    shortDesc: { ar: 'تطبيق يسهّل عرض العقارات للبيع والبحث عن عقار للشراء.', en: 'An app that connects property buyers and sellers.' },
    fullDesc: { ar: 'اعرض عقارك للبيع مع تفاصيله، أو تصفّح العقارات المعروضة وقارن الخيارات قبل التواصل مع البائع عبر تطبيق عقار من آرام.', en: 'List a property for sale or browse listings and compare your options before contacting a seller with Aqar by ARAM.' },
    targetAudience: { ar: 'مالكو العقارات والباحثون عن عقار للشراء.', en: 'Property owners and prospective buyers.' },
    keyPoints: { ar: ['عرض عقار للبيع', 'تصفّح العروض', 'التواصل مع البائع'], en: ['Property listings', 'Browse offers', 'Contact sellers'] },
    ctaText: { ar: 'استفسر عن عقار', en: 'Ask about Aqar' },
    inquiryText: { ar: 'تطبيق عقار', en: 'Aqar app' },
  },
  {
    id: 'cargo', product: 'CarGo',
    title: { ar: 'خدمات السيارات والصيانة', en: 'Car care and maintenance' },
    shortDesc: { ar: 'منصة وتطبيق لخدمات السيارات ومتابعة أعمال الصيانة.', en: 'A platform and app to manage vehicle services and track maintenance.' },
    fullDesc: { ar: 'يجمع CarGo خدمات سيارتك في مكان واحد. استخدم المنصة أو التطبيق لمتابعة أعمال الصيانة ومعرفة ما أُنجز وما تحتاج إليه سيارتك لاحقاً.', en: 'CarGo brings your vehicle services together. Use the platform or app to follow maintenance work, check what’s been done and see what your car needs next.' },
    targetAudience: { ar: 'أصحاب السيارات ومقدّمو خدمات الصيانة.', en: 'Car owners and service providers.' },
    keyPoints: { ar: ['خدمات السيارات', 'متابعة الصيانة', 'مراجعة الأعمال المنجزة'], en: ['Vehicle services', 'Maintenance tracking', 'Completed work'] },
    ctaText: { ar: 'استفسر عن CarGo', en: 'Ask about CarGo' },
    inquiryText: { ar: 'خدمات CarGo', en: 'CarGo services' },
  },
];
