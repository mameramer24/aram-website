/**
 * Central Company Configuration for ARAM (آرام)
 * Domain: https://aram.lat
 * 
 * NOTE: This configuration strictly matches official corporate details and D&B records.
 * Fields marked null (e.g. postalCode, email) are omitted from public display until officially confirmed.
 */

export interface LocalizedString {
  ar: string;
  en: string;
}

export interface ServiceDefinition {
  id: string;
  title: LocalizedString;
  shortDesc: LocalizedString;
  fullDesc: LocalizedString;
  product?: string;
  productUrl?: string;
  ctaText: LocalizedString;
  inquiryText: LocalizedString;
  targetAudience: LocalizedString;
  keyPoints: { ar: string[]; en: string[] };
}

// Helper to safely read environment variable overrides
const getEnv = (key: string): string | undefined => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
      return import.meta.env[key];
    }
  } catch {}
  try {
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
      return process.env[key];
    }
  } catch {}
  return undefined;
};

const envPhone = getEnv('OVERRIDE_PHONE');
const envCleanPhone = envPhone ? envPhone.replace(/\+/g, '') : '9647733506506';

export const COMPANY = {
  // Brand identity
  brandName: {
    ar: 'آرام',
    en: 'ARAM',
  },
  
  // Custom optional announcement banner (persists via env OVERRIDE_ANNOUNCEMENT_AR / EN)
  announcement: {
    ar: getEnv('OVERRIDE_ANNOUNCEMENT_AR') || null,
    en: getEnv('OVERRIDE_ANNOUNCEMENT_EN') || null,
  },

  // Exact legal English name as registered with Dun & Bradstreet (D-U-N-S)
  // Do NOT abbreviate or reorder.
  legalName: 'ARAM INFORMATION TECHNOLOGY LIMITED LIABILITY PRIVATE COMPANY',
  
  companyType: {
    ar: 'شركة عراقية محدودة المسؤولية تعمل في تقنيات المعلومات',
    en: 'Iraqi Private Limited Liability Information Technology Company',
  },

  domain: 'https://aram.lat',

  // Corporate D-U-N-S Number (Corporate identifier, not a partner/certification badge)
  dunsNumber: '366894463',
  displayDuns: true,

  // Founder & Ownership (as verified by passport identity)
  founder: {
    name: 'MOHAMMED AMIR HADI ALHAJI',
    title: {
      ar: 'المؤسس والمالك',
      en: 'Founder and Owner',
    },
  },

  // Address: altaaleeb st.132, Karbala, Iraq
  address: {
    country: {
      ar: 'العراق',
      en: 'Iraq',
    },
    city: {
      ar: 'كربلاء',
      en: 'Karbala',
    },
    state: {
      ar: 'كربلاء',
      en: 'Karbala',
    },
    streetAddress: 'altaaleeb st.132',
    fullAddressDisplay: getEnv('OVERRIDE_ADDRESS') || 'altaaleeb st.132, Karbala, Iraq',
    publishStreetAddress: true,
    // Postal code remains null until confirmed by company founder
    postalCode: null,
  },

  // Verified communication channel
  contact: {
    phone: envPhone || '+9647733506506',
    whatsappNumber: envCleanPhone,
    whatsappUrl: `https://wa.me/${envCleanPhone}`,
    telUrl: `tel:${envPhone || '+9647733506506'}`,
    // Public official email verified and confirmed by owner
    email: getEnv('OVERRIDE_EMAIL') || 'contact@aram.lat',
    // Internal reference only; never rendered in public HTML
    dnbApplicationEmail: null as string | null,
  },

  // Active Company Products
  products: {
    clinic: {
      name: 'ARAM CLINIC',
      url: 'https://aram.clinic',
      tagline: {
        ar: 'أنظمة الحجز الآلي وتنظيم المواعيد للعيادات والمراكز الطبية',
        en: 'Digital booking and appointment management solutions for clinics and medical centers',
      },
      desc: {
        ar: 'منتج تقني متكامل تملكه وتشغله شركة آرام، مصمم لمساعدة المراكز الصحية والعيادات على جدولة المواعيد وتنظيم تدفق المراجعين اليومي بسلاسة.',
        en: 'A proprietary digital product owned and operated by ARAM, designed to help clinics and medical practices streamline appointments and daily workflow.',
      },
    },
    run: {
      name: 'ARAM RUN',
      url: 'https://aram.run',
      tagline: {
        ar: 'حلول ربط وتكامل واتساب وأتمتة التواصل التجاري',
        en: 'WhatsApp integration and business communication workflows',
      },
      desc: {
        ar: 'خدمة رقمية متقدمة تملكها وتشغلها شركة آرام، تُعنى بأتمتة رسائل وتحديثات الأعمال عبر واتساب للمشتركين والعملاء الذين وافقوا مسبقاً على استلامها.',
        en: 'An advanced digital service owned and operated by ARAM, facilitating automated messaging and updates over WhatsApp for opted-in customers.',
      },
    },
  },

  // Four Core Services
  services: [
    {
      id: 'booking-systems',
      title: {
        ar: 'أنظمة الحجز الآلي وتنظيم المواعيد',
        en: 'Automated Booking & Appointment Management',
      },
      shortDesc: {
        ar: 'نساعد العيادات والمجمعات الطبية على تنظيم المواعيد والحجوزات وتسهيل رحلة الحجز، من خلال حلول رقمية تناسب سير العمل اليومي.',
        en: 'Digital booking and appointment management solutions that help clinics and medical centers organize their schedules and simplify the booking experience.',
      },
      fullDesc: {
        ar: 'نوفر عبر منتجنا المتخصص ARAM CLINIC منصة لإدارة وتأكيد حجوزات المرضى وتنظيم أوقات العيادات اليومية دون تعقيد، مع لوحات تحكم مرنة تناسب الكادر الطبي والاستقبال.',
        en: 'Through our dedicated product ARAM CLINIC, we deliver intuitive appointment scheduling platforms that organize daily clinic calendars and simplify patient booking workflows.',
      },
      product: 'ARAM CLINIC',
      productUrl: 'https://aram.clinic',
      ctaText: {
        ar: 'استكشف آرام كلينك',
        en: 'Explore ARAM CLINIC',
      },
      inquiryText: {
        ar: 'استفسار حول خدمة آرام كلينك للحجز وتنظيم المواعيد',
        en: 'Inquiry regarding ARAM CLINIC booking system',
      },
      targetAudience: {
        ar: 'العيادات الخاصة، المراكز الطبية التخصصية، ومجمعات الرعاية الصحية.',
        en: 'Private clinics, specialized medical centers, and outpatient healthcare practices.',
      },
      keyPoints: {
        ar: [
          'تنظيم جدول العيادة والمواعيد المتاحة',
          'تقليل فترات الانتظار وتضارب الحجوزات',
          'واجهة سهلة لاستقبال المرضى والكادر الإداري',
          'تحديثات مستمرة متوافقة مع سير العمل اليومي'
        ],
        en: [
          'Organized clinic schedules and available time slots',
          'Reduced waiting times and scheduling conflicts',
          'Intuitive interface for staff and front desk operations',
          'Continuous updates tailored to everyday clinic workflows'
        ],
      },
    },
    {
      id: 'whatsapp-integration',
      title: {
        ar: 'أنظمة WhatsApp API والتواصل مع العملاء',
        en: 'WhatsApp API Integration & Workflows',
      },
      shortDesc: {
        ar: 'حلول لربط وأتمتة التواصل عبر واتساب، ومشاركة تحديثات الخدمات والعروض مع العملاء والمرضى الذين وافقوا على استقبال هذه الرسائل.',
        en: 'WhatsApp integration and messaging workflows for sharing service updates and offers with customers and patients who have opted in to receive them.',
      },
      fullDesc: {
        ar: 'نقدم عبر ARAM RUN حلولاً متطورة لربط أنظمتكم البرمجية بقنوات واتساب، وإرسال إشعارات التذكير وتأكيدات الخدمة ومتابعة العملاء وفق المعايير والسياسات المعتمدة.',
        en: 'Through ARAM RUN, we provide robust workflow integrations that connect your business software with WhatsApp to dispatch reminders, service updates, and transactional notices responsibly.',
      },
      product: 'ARAM RUN',
      productUrl: 'https://aram.run',
      ctaText: {
        ar: 'استكشف حلول واتساب',
        en: 'Explore WhatsApp Solutions',
      },
      inquiryText: {
        ar: 'استفسار حول حلول آرام رن للتواصل وأتمتة واتساب',
        en: 'Inquiry regarding ARAM RUN WhatsApp automation',
      },
      targetAudience: {
        ar: 'الشركات التجارية، المنشآت الخدمية، والعيادات التي تحتاج إلى تواصل آلي مباشر مع عملائها.',
        en: 'Commercial businesses, service providers, and medical offices requiring automated client communications.',
      },
      keyPoints: {
        ar: [
          'إرسال إشعارات وتأكيدات فورية للعملاء',
          'قوالب تواصل موثوقة للمشتركين الموافقين مسبقاً',
          'أتمتة الرسائل التذكيرية للمواعيد والخدمات',
          'تقارير واضحة لحالة الإرسال والاستجابة'
        ],
        en: [
          'Instant transactional and confirmation alerts',
          'Reliable message templates for opted-in recipients',
          'Automated appointment and renewal reminders',
          'Transparent message delivery status insights'
        ],
      },
    },
    {
      id: 'ai-marketing',
      title: {
        ar: 'إدارة الترويج بمساعدة الذكاء الاصطناعي',
        en: 'AI-assisted Marketing Management',
      },
      shortDesc: {
        ar: 'نساعد المشاريع على تخطيط المحتوى والحملات الترويجية وتحليل أدائها، مع الاستفادة من أدوات الذكاء الاصطناعي والمراجعة البشرية.',
        en: 'We support promotional planning, content development, and performance analysis with AI-assisted tools and human oversight.',
      },
      fullDesc: {
        ar: 'نجمع بين قدرات التحليل وصياغة المحتوى المدعومة بنماذج الذكاء الاصطناعي وخبرة التدقيق البشري، لمساعدة الشركات على بناء خطط تسويقية واضحة وإدارة حملاتها بفاعلية ومسؤولية.',
        en: 'We combine AI-driven analytical and content formulation tools with seasoned human oversight to assist brands in crafting data-informed promotional roadmaps and campaign reviews.',
      },
      ctaText: {
        ar: 'ناقش حملتك معنا',
        en: 'Discuss Your Campaign',
      },
      inquiryText: {
        ar: 'استفسار حول خدمة إدارة الترويج بمساعدة الذكاء الاصطناعي',
        en: 'Inquiry regarding AI-assisted marketing management',
      },
      targetAudience: {
        ar: 'أصحاب المشاريع والشركات الناشئة والمراكز الخدمية الساعية لتحسين وصولها التسويقي.',
        en: 'Business owners, emerging brands, and service institutions seeking structured marketing planning.',
      },
      keyPoints: {
        ar: [
          'تخطيط استراتيجي لجدول النشر والمحتوى',
          'تحليل ردود الفعل ونتائج الحملات الإعلانية',
          'تدقيق ومراجعة بشرية تضمن انسجام الهوية',
          'توصيات عملية مبنية على قياس الأداء'
        ],
        en: [
          'Strategic content calendar development',
          'Response analysis and campaign performance review',
          'Human-in-the-loop quality check preserving brand voice',
          'Practical recommendations grounded in measured feedback'
        ],
      },
    },
    {
      id: 'custom-ai-systems',
      title: {
        ar: 'تصميم وتنفيذ أنظمة ذكاء اصطناعي مخصصة',
        en: 'Custom AI Systems Design & Implementation',
      },
      shortDesc: {
        ar: 'نصمم وننفذ حلول ذكاء اصطناعي بحسب احتياجات المشاريع والمجمعات، مثل المساعدات الرقمية وأتمتة المهام وربط الأدوات، بعد دراسة المتطلبات وتحديد نطاق العمل.',
        en: 'We design and implement AI systems around each business’s needs, including digital assistants, workflow automation, and integrations, following a requirements review.',
      },
      fullDesc: {
        ar: 'نعمل معك خطوة بخطوة لفهم التحديات التشغيلية في منشأتك، ثم نقوم بهندسة حلول مخصصة مثل المساعدين الرقميين الداخليين، أنظمة الفرز الذاتي، وتكامل البيانات البرمجية وفق نطاق عمل محدد ومدروس.',
        en: 'We collaborate closely to assess your operational challenges, engineering tailored solutions such as specialized digital assistants, automated data routing, and custom software integrations based on a defined scope of work.',
      },
      ctaText: {
        ar: 'ناقش مشروعك معنا',
        en: 'Discuss Your Project',
      },
      inquiryText: {
        ar: 'استفسار حول تصميم وتنفيذ نظام ذكاء اصطناعي مخصص للمشروع',
        en: 'Inquiry regarding custom AI systems design and integration',
      },
      targetAudience: {
        ar: 'المؤسسات والشركات الراغبة في أتمتة العمليات الداخلية وربط أنظمتها بنماذج ذكاء اصطناعي موجهة.',
        en: 'Enterprises and organizations aiming to automate internal processes and bridge operations with domain-specific AI models.',
      },
      keyPoints: {
        ar: [
          'دراسة تفصيلية للمتطلبات وتحديد نطاق المشروع',
          'تطوير مساعدات محادثة داخلية أو موجهة للمستخدمين',
          'ربط آمن بين قواعد البيانات ونماذج المعالجة الذكية',
          'توثيق فني ودعم متواصل لضمان استقرار النظام'
        ],
        en: [
          'Thorough requirements study and scope definition',
          'Development of specialized operational or client-facing assistants',
          'Secure bridging between internal databases and smart inference engines',
          'Comprehensive technical documentation and operational continuity support'
        ],
      },
    },
  ] as ServiceDefinition[],
};

