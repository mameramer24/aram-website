import type { ServiceDefinition } from './company';

export const publishingLabel = {
  ar: 'طلب رفع تطبيق للايفون والاندرويد',
  en: 'Request iPhone and Android app publishing',
};

export const platforms: ServiceDefinition[] = [
  {
    id: 'app-publishing',
    title: { ar: 'نشر التطبيقات والألعاب', en: 'App and game publishing' },
    shortDesc: { ar: 'قدّم طلب رفع تطبيق أو لعبة للآيفون والأندرويد على App Store وGoogle Play. اختر المتجر وارفع ملفات IPA وAAB أو اطلب عرض سعر من آرام.', en: 'Request iPhone and Android app or game publishing on the App Store and Google Play. Upload IPA and AAB files or ask ARAM for a quote.' },
    fullDesc: {
      ar: 'نتولّى تجهيز صفحة تطبيقك أو لعبتك ورفع النسخة ومتابعة المراجعة على Google Play وApp Store مقابل أجر نتفق عليه مسبقاً. ويمكن النشر عبر حسابات آرام للمشاريع المؤهلة حسب سياسة المتجر.',
      en: 'We prepare your listing, upload your app or game and follow up on the Google Play or App Store review for an agreed fee. Eligible projects can be published through ARAM’s accounts under each store’s rules.',
    },
    targetAudience: { ar: 'مطوّرو التطبيقات والألعاب.', en: 'App and game developers.' },
    keyPoints: { ar: ['تجهيز صفحة المتجر', 'رفع النسخة ومتابعة المراجعة', 'عرض سعر قبل البدء'], en: ['Store listing preparation', 'Build upload and review follow-up', 'Upfront quote'] },
    ctaText: { ar: 'اطلب عرض سعر للنشر', en: 'Get a publishing quote' },
    inquiryText: { ar: 'استفسار عن تكلفة نشر تطبيق أو لعبة', en: 'App or game publishing quote' },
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
  {
    id: 'meta-account-security',
    title: { ar: 'تأمين فيسبوك وإنستغرام وتنظيم حافظات أعمال Meta', en: 'Facebook and Instagram security and Meta business portfolios' },
    shortDesc: {
      ar: 'نساعدك على تأمين حسابات فيسبوك وإنستغرام وتنظيم الصفحات والحسابات الإعلانية وصلاحيات الفريق في حافظة أعمال Meta.',
      en: 'Secure Facebook and Instagram accounts and organize Pages, ad accounts and team access in a Meta business portfolio.',
    },
    fullDesc: {
      ar: 'نراجع معك إعدادات الأمان وطرق استرداد الحساب، ونساعدك على تفعيل المصادقة الثنائية. ننظّم صفحات فيسبوك وحسابات إنستغرام والحسابات الإعلانية في Meta Business Suite، ونحدّد وصول الموظفين والشركاء حسب مهامهم.',
      en: 'We review account security and recovery options with you, help set up two-factor authentication and organize Facebook Pages, Instagram profiles and ad accounts in Meta Business Suite. Each employee or partner gets access based on their role.',
    },
    targetAudience: { ar: 'أصحاب المشاريع والمتاجر وفرق التسويق التي تدير عدة صفحات أو حسابات إعلانية.', en: 'Business owners, shops and marketing teams managing multiple Pages or ad accounts.' },
    keyPoints: {
      ar: ['مراجعة الأجهزة المتصلة ووسائل الاسترداد', 'إعداد حافظة أعمال أو تنظيم الحافظات القائمة', 'ربط الأصول المتاحة ومراجعة صلاحيات الأشخاص والشركاء'],
      en: ['Review signed-in devices and recovery methods', 'Set up or organize business portfolios', 'Connect eligible assets and review people and partner permissions'],
    },
    ctaText: { ar: 'اطلب مراجعة حساباتك', en: 'Request an account review' },
    inquiryText: { ar: 'أرغب في تأمين حسابات فيسبوك وإنستغرام وتنظيم حافظة أعمال Meta', en: 'I need help securing Facebook and Instagram and organizing a Meta business portfolio' },
  },
];
