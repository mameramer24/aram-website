import type { Locale } from './i18n';

type Answer = [question: string, answer: string];
export const answers: Record<string, Record<Locale, Answer>> = {
  'booking-systems': {
    ar: ['كيف أنظّم حجوزات عيادتي وأقلّل تعارض المواعيد؟', 'يستخدم موظف الاستقبال جدول ARAM CLINIC لمعرفة الأوقات المتاحة وتأكيد حجوزات المراجعين. عند الاستفسار، اذكر عدد العيادات وساعات العمل دون إرسال بيانات المرضى.'],
    en: ['How can my clinic avoid overlapping appointments?', 'With ARAM CLINIC, reception staff can check available times and confirm bookings in the clinic calendar. Share your number of clinics and opening hours without sending patient information.'],
  },
  'whatsapp-integration': {
    ar: ['كيف أرسل تذكيراً تلقائياً بالمواعيد عبر واتساب؟', 'يربط ARAM RUN نظام الحجز بواتساب لإرسال تذكير لمن وافق على استلامه. أخبرنا باسم نظام الحجز ومتى تريد إرسال التذكير لنراجع إمكانية الربط.'],
    en: ['How can I send automated appointment reminders on WhatsApp?', 'ARAM RUN connects your booking software to WhatsApp for opted-in reminders. Tell us which system you use and when reminders should go out so we can check compatibility.'],
  },
  'otp-verification': {
    ar: ['كيف أضيف رمز تحقق إلى تطبيقي عبر واتساب أو SMS؟', 'اربط تطبيقك بواجهة ARAM OTP لإرسال رمز لمرة واحدة ومتابعة التسليم والتحقق. اذكر القنوات المطلوبة وحجم الإرسال المتوقع، واحتفظ بمفاتيح الربط ورموز المستخدمين سرية.'],
    en: ['How can I add WhatsApp or SMS verification to my app?', 'Connect to the ARAM OTP API to send one-time codes and track delivery and verification. Tell us your preferred channels and expected volume. Keep API keys and user codes private.'],
  },
  'app-publishing': {
    ar: ['بأي حساب ننشر التطبيق أو اللعبة؟', 'الأفضل أن تنشر من حسابك وتدعو فريق آرام بالصلاحيات اللازمة فقط. على Apple، إذا تعاقدت معنا مؤسستك لتطوير تطبيقها، فهي التي تقدّمه من حسابها ونساعدها في التجهيز. ندرس النشر بحساب شركة آرام فقط حين تسمح حقوق التوزيع وسياسة المتجر بذلك.'],
    en: ['Which account should publish my app or game?', 'Use your own account and invite ARAM with only the permissions needed. On Apple, organizations that hire us to develop an app submit it from their own account with our assistance. We consider ARAM’s company account only when distribution rights and store rules allow it.'],
  },
  walaa: {
    ar: ['كيف أقدّم بطاقة ولاء رقمية لعملاء متجري؟', 'تدير بطاقات العملاء من منصة ولاء Walaa، ويفتح العميل بطاقته ويتابع مكافآته في التطبيق. اشرح لنا طريقة احتساب المكافآت في متجرك لنناقش الإعداد المناسب.'],
    en: ['How can I offer digital loyalty cards in my shop?', 'Manage cards in the Walaa platform while customers view their cards and rewards in the app. Describe how your shop awards rewards so we can discuss the setup.'],
  },
  aqar: {
    ar: ['أين أقدر أعرض عقاري للبيع أو أبحث عن بيت للشراء؟', 'في تطبيق عقار من آرام، يضيف البائع تفاصيل العقار ويطّلع المشتري على العروض ويتواصل مع البائع. عند الاستفسار عن التطبيق، اذكر هل تريد البيع أم الشراء وفي أي منطقة.'],
    en: ['Where can I list a property or look for a home to buy?', 'In Aqar by ARAM, sellers list property details and buyers can browse offers and contact sellers. Tell us whether you want to buy or sell and which area you are interested in.'],
  },
  cargo: {
    ar: ['كيف أتابع صيانة سيارتي والخدمات اللي تمت عليها؟', 'تجمع منصة وتطبيق CarGo خدمات السيارة وأعمال الصيانة لتراجع ما تمّ وتتابع ما تحتاجه السيارة لاحقاً. أخبرنا إن كنت مالك سيارة أو تدير مركز صيانة.'],
    en: ['How can I track work done on my car?', 'CarGo brings service and maintenance details together so you can review completed work and plan what comes next. Let us know whether you own a car or run a service center.'],
  },
  'ai-marketing': {
    ar: ['هل تساعد آرام في تخطيط الحملات وإعداد المحتوى؟', 'نعم. نستخدم الذكاء الاصطناعي لتحليل النتائج واقتراح المحتوى مع مراجعة بشرية. أرسل هدف الحملة والجمهور والقنوات التي تستخدمها لتحديد خطة العمل.'],
    en: ['Can ARAM help plan marketing campaigns and content?', 'Yes. We use AI to analyze results and propose content, with human review. Share your campaign goal, audience and channels to help us plan the work.'],
  },
  'custom-ai-systems': {
    ar: ['هل يمكن بناء مساعد ذكي مرتبط بأدوات شركتي؟', 'تدرس آرام سير العمل وإمكانات الربط قبل تصميم المساعد. صف مهمة متكررة، مثل فرز الطلبات، واذكر الأدوات المستخدمة والنتيجة المطلوبة دون مشاركة بيانات حساسة.'],
    en: ['Can ARAM build an AI assistant connected to my business tools?', 'We review your workflow and integration options before designing an assistant. Describe a repetitive task such as routing requests, the tools you use and the desired result without sharing sensitive data.'],
  },
};
