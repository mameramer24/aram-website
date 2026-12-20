import type { ServiceDefinition } from './company';

export const otpProduct = {
  name: 'ARAM OTP',
  url: 'https://aram.website/',
  tagline: {
    ar: 'رموز تحقق عبر واتساب وSMS',
    en: 'Verification codes via WhatsApp and SMS',
  },
  desc: {
    ar: 'منصة من آرام لإرسال رموز التحقق للمواقع والتطبيقات عبر واجهة API واحدة، ومتابعة حالة التسليم والتحقق لكل رمز.',
    en: 'An ARAM platform for sending verification codes from websites and apps through a single API and tracking delivery and verification for each code.',
  },
};

export const otpService: ServiceDefinition = {
  id: 'otp-verification',
  title: otpProduct.tagline,
  shortDesc: otpProduct.desc,
  fullDesc: otpProduct.desc,
  product: otpProduct.name,
  productUrl: otpProduct.url,
  ctaText: { ar: 'استكشف ARAM OTP', en: 'Explore ARAM OTP' },
  inquiryText: {
    ar: 'استفسار حول منصة آرام لإرسال رموز التحقق',
    en: 'Inquiry about ARAM OTP verification codes',
  },
  targetAudience: {
    ar: 'فرق تطوير المواقع والتطبيقات التي تحتاج إلى التحقق من أرقام هواتف المستخدمين.',
    en: 'Website and app teams that need to verify users’ phone numbers.',
  },
  keyPoints: {
    ar: ['إرسال رموز التحقق عبر واتساب وSMS', 'متابعة التسليم والتحقق لكل رمز', 'بيئة اختبار لتجربة الربط'],
    en: ['Send verification codes via WhatsApp and SMS', 'Track delivery and verification for each code', 'Test the integration in a sandbox'],
  },
};
