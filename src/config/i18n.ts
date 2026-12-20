/**
 * Centralized Internationalization (i18n) Configuration for ARAM Website
 * Languages: Arabic ('ar' - default, RTL) and English ('en' - LTR)
 */

export type Locale = 'ar' | 'en';

export const UI_TRANSLATIONS = {
  ar: {
    meta: {
      siteTitle: 'آرام — حلول تقنية تنظّم أعمالك وتقرّبك من عملائك',
      siteDescription: 'الموقع الرسمي لشركة آرام (ARAM). حلول برمجية مبتكرة للحجز الآلي وتنظيم المواعيد، تكامل وأتمتة واتساب، وتصميم المنظومات المخصصة والذكاء الاصطناعي.',
      ogTitle: 'آرام | ARAM — حلول تقنية تنظّم أعمالك وتقرّبك من عملائك',
      ogDescription: 'منصات آرام للحجز الطبي وأتمتة التواصل وإرسال رموز التحقق عبر واتساب وSMS.',
    },
    nav: {
      home: 'الرئيسية',
      about: 'عن آرام',
      services: 'خدماتنا',
      contact: 'تواصل معنا',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الاستخدام',
      productsMenu: 'منتجاتنا',
      clinic: 'آرام كلينك',
      run: 'آرام رن',
      switchLang: 'English',
      switchLangHref: '/en/',
      contactCta: 'تواصل معنا',
      menuToggle: 'فتح القائمة الرئيسية',
      menuClose: 'إغلاق القائمة',
    },
    hero: {
      welcome: 'أهلاً وسهلاً بكم في آرام',
      headline: 'حلول تقنية تنظّم أعمالك وتقرّبك من عملائك.',
      subheadline: 'نقدم حلولاً تقنية إبداعية لتنظيم أعمالكم، والتواصل مع عملائكم، وتطوير أنظمة تناسب احتياجات مشاريعكم ومجمعاتكم اليومية.',
      primaryCta: 'تواصل معنا عبر واتساب',
      secondaryCta: 'استكشف خدماتنا',
      productsNotice: 'منتجات تقنية متخصصة تملكها وتشغلها الشركة',
    },
    productsSection: {
      title: 'منتجاتنا المتخصصة',
      subtitle: 'نطور ونشغل منصات رقمية متخصصة تخدم احتياجات قطاعات الرعاية الصحية والأعمال التجارية.',
      clinicBadge: 'نظام إدارة الحجوزات الطبية',
      runBadge: 'أتمتة التواصل والرسائل',
      ownedNotice: 'منتج تملكه وتشغله شركة آرام',
      visitWebsite: 'زيارة الموقع الرسمي للمنتج',
      discussIntegration: 'استفسر عن النظام',
    },
    servicesSection: {
      title: 'خدمات وحلول آرام',
      subtitle: 'نطاق متكامل من الخدمات البرمجية والاستشارية المصممة بعناية لمساعدة الشركات والمراكز الطبية على العمل بكفاءة عالية.',
      learnMore: 'تفاصيل الخدمة',
      startDiscussion: 'طلب استفسار',
      targetLabel: 'الجمهور المستهدف',
      deliverablesLabel: 'ما نقدمه',
    },
    aboutSection: {
      title: 'عن آرام',
      subtitle: 'شركة متخصصة في تقنيات المعلومات والأتمتة البرمجية',
      readMore: 'اقرأ المزيد عن الشركة',
    },
    ctaBanner: {
      title: 'هل ترغب في تنظيم أعمالك أو أتمتة تواصلك؟',
      text: 'شاركنا استفسارك عبر واتساب، وسيرد عليك الفريق المختص لمناقشة متطلبات مشروعك بكل وضوح.',
      button: 'تواصل عبر واتساب الآن',
    },
    form: {
      title: 'تجهيز الاستفسار عبر واتساب',
      subtitle: 'املأ تفاصيل استفسارك وسيتم تجهيز رسالة واضحة لفتحها ومراجعتها داخل واتساب قبل الإرسال.',
      nameLabel: 'الاسم الكريم',
      namePlaceholder: 'اكتب اسمك الكامل',
      orgLabel: 'اسم المشروع أو الجهة (اختياري)',
      orgPlaceholder: 'مثال: عيادة النور / شركة الأفق',
      serviceLabel: 'الخدمة أو الموضوع المطلوب',
      generalInquiry: 'استفسار عام عن الشركة',
      detailsLabel: 'وصف الطلب أو الاستفسار',
      detailsPlaceholder: 'اشرح باختصار ما تحتاجه لخدمة مشروعك...',
      charCount: 'حرف من 1500',
      noticeAboveButton: 'سيتم فتح واتساب برسالة جاهزة؛ راجعها واضغط إرسال داخل واتساب.',
      submitButton: 'متابعة عبر واتساب',
      copyButton: 'نسخ نص الرسالة',
      copiedToast: 'تم نسخ نص الرسالة إلى الحافظة بنجاح!',
      directFallback: 'أو تواصل مباشرة عبر الرابط المباشر لواتساب',
      medicalDisclaimer: 'ملاحظة هامة: هذا الموقع تعريفي وتسويقي فقط. يرجى عدم إرسال أي سجلات طبية أو معلومات مرضى حساسة عبر النموذج.',
      errors: {
        nameRequired: 'يرجى إدخال الاسم الكريم.',
        detailsRequired: 'يرجى كتابة تفاصيل الاستفسار المطلوب.',
        detailsTooLong: 'يجب ألا يتجاوز وصف الطلب 1500 حرف.',
      },
    },
    footer: {
      brandDesc: 'شركة متخصصة في تطوير حلول البرمجيات، أتمتة التواصل، وأنظمة الحجز الطبي والذكاء الاصطناعي.',
      quickLinks: 'روابط الموقع',
      productsTitle: 'منتجات آرام',
      legalTitle: 'البيانات والسياسات',
      contactTitle: 'بيانات التواصل',
      copyright: 'جميع الحقوق محفوظة لشركة آرام لتكنولوجيا المعلومات',
      legalNotice: 'تملك آرام منتجات ARAM CLINIC وARAM RUN وARAM OTP وتشغّلها.',
    },
  },
  en: {
    meta: {
      siteTitle: 'ARAM — Technology that organizes your business and connects you with your customers',
      siteDescription: 'Official website of ARAM Information Technology. Dedicated solutions for automated medical booking, WhatsApp API integration, and custom AI systems.',
      ogTitle: 'ARAM | آرام — Technology that organizes your business and connects you with your customers',
      ogDescription: 'ARAM platforms for medical booking, business messaging, and verification codes over WhatsApp and SMS.',
    },
    nav: {
      home: 'Home',
      about: 'About ARAM',
      services: 'Services',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      productsMenu: 'Products',
      clinic: 'ARAM CLINIC',
      run: 'ARAM RUN',
      switchLang: 'العربية',
      switchLangHref: '/',
      contactCta: 'Contact Us',
      menuToggle: 'Open navigation menu',
      menuClose: 'Close menu',
    },
    hero: {
      welcome: 'Welcome to ARAM',
      headline: 'Technology that organizes your business and connects you with your customers.',
      subheadline: 'We build thoughtful software solutions to streamline your daily operations, connect you with your clients, and develop systems tailored to your project’s needs.',
      primaryCta: 'Connect on WhatsApp',
      secondaryCta: 'Explore Services',
      productsNotice: 'Specialized digital products owned and operated by ARAM',
    },
    productsSection: {
      title: 'Our Dedicated Products',
      subtitle: 'We build and operate specialized platforms serving healthcare facilities and business communications.',
      clinicBadge: 'Medical Appointment Scheduling Platform',
      runBadge: 'WhatsApp Automation & Communication',
      ownedNotice: 'Proprietary product owned and operated by ARAM',
      visitWebsite: 'Visit Official Website',
      discussIntegration: 'Inquire About Product',
    },
    servicesSection: {
      title: 'Services & Solutions',
      subtitle: 'A targeted range of software development and consulting services designed to elevate operational efficiency.',
      learnMore: 'Service Details',
      startDiscussion: 'Request Inquiry',
      targetLabel: 'Target Audience',
      deliverablesLabel: 'What We Deliver',
    },
    aboutSection: {
      title: 'About ARAM',
      subtitle: 'An information technology company specializing in software systems and workflow automation',
      readMore: 'Read More About ARAM',
    },
    ctaBanner: {
      title: 'Ready to organize your business or automate client messaging?',
      text: 'Share your inquiry via WhatsApp, and our specialized team will review and respond to discuss your exact project requirements.',
      button: 'Reach Out on WhatsApp',
    },
    form: {
      title: 'Prepare Inquiry via WhatsApp',
      subtitle: 'Fill in your inquiry details below to generate a structured message that opens directly in WhatsApp for your review prior to sending.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      orgLabel: 'Project or Company Name (Optional)',
      orgPlaceholder: 'e.g. Al-Nour Clinic / Horizon Group',
      serviceLabel: 'Service or Topic of Interest',
      generalInquiry: 'General Company Inquiry',
      detailsLabel: 'Inquiry Description',
      detailsPlaceholder: 'Briefly describe your project requirements and goals...',
      charCount: 'characters out of 1500',
      noticeAboveButton: 'WhatsApp will open with a prepared message; review and click send inside WhatsApp.',
      submitButton: 'Continue to WhatsApp',
      copyButton: 'Copy Message Text',
      copiedToast: 'Message text copied to clipboard successfully!',
      directFallback: 'Or open a direct WhatsApp chat without prepared text',
      medicalDisclaimer: 'Important Note: This website is informational and promotional. Please do not submit medical records or sensitive patient health data.',
      errors: {
        nameRequired: 'Please enter your name.',
        detailsRequired: 'Please enter your inquiry details.',
        detailsTooLong: 'Inquiry description must not exceed 1500 characters.',
      },
    },
    footer: {
      brandDesc: 'An information technology company developing custom software, messaging automation, healthcare scheduling, and applied AI systems.',
      quickLinks: 'Navigation',
      productsTitle: 'ARAM Products',
      legalTitle: 'Corporate & Legal',
      contactTitle: 'Direct Contact',
      copyright: 'All rights reserved to ARAM Information Technology',
      legalNotice: 'ARAM owns and operates ARAM CLINIC, ARAM RUN, and ARAM OTP.',
    },
  },
};

export function getRelativeLocaleUrl(locale: Locale, path: string): string {
  const cleanPath = path.replace(/^\/+|\/+$/g, '');
  if (locale === 'en') {
    return cleanPath ? `/en/${cleanPath}/` : '/en/';
  }
  return cleanPath ? `/${cleanPath}/` : '/';
}

