# الموقع الرسمي لشركة آرام — ARAM Information Technology
**ARAM INFORMATION TECHNOLOGY LIMITED LIABILITY PRIVATE COMPANY**  
الموقع التعريفي والتسويقي للشركة الأم: [https://aram.lat](https://aram.lat)

---

## 📌 نبذة عن المشروع
تم بناء هذا المشروع ليكون الواجهة الرقمية الرسمية للشركة الأم **«آرام — ARAM»**، بما يبرز هويتها التجارية والتقنية، ويعرف بخدماتها ومنتجاتها المملوكة (**ARAM CLINIC** و **ARAM RUN**)، مع التطابق التام مع البيانات القانونية المسجلة وبيانات D&B (Dun & Bradstreet).

الموقع مبني وفق أحدث المعايير باستخدام **Astro 5** و **Tailwind CSS** و **TypeScript** كموقع ثابت فائق السرعة والأمان (Static Site Generation - SSG) دون الحاجة لخادم خلفي أو قاعدة بيانات، مما يتيح استضافته مجاناً على **GitHub Pages** أو عبر حاويات **Docker / EasyPanel**.

---

## 🛠️ البنية التقنية (Tech Stack)
- **Framework**: Astro 5 (Static Output)
- **Styling**: Tailwind CSS 3.4 مع ألوان الهوية البصرية المستخرجة من اللوجو الرسمي (`#1ebdc6`)
- **Languages**: TypeScript 5.7+
- **Typography**: `IBM Plex Sans Arabic` للعربية و `Plus Jakarta Sans` للإنكليزية
- **i18n**: دعم ثنائي اللغة متكامل:
  - اللغة العربية (الافتراضية، `dir="rtl"`): `/`
  - اللغة الإنكليزية (`dir="ltr"`): `/en/`
- **SEO & Social**: OpenGraph, Twitter Cards, Canonical URLs, Hreflang alternates, و Schema.org JSON-LD (Organization & WebSite)
- **Deployment**: GitHub Pages (تلقائي عبر GitHub Actions) أو Docker / EasyPanel مع Nginx Alpine

---

## 📂 هيكلية المشروع (Project Architecture)

```
aram-website/
├── .github/
│   └── workflows/
│       ├── ci.yml                 # فحص الأنواع والبناء عند كل Push/PR
│       └── deploy-pages.yml       # نشر تلقائي على GitHub Pages
├── public/
│   ├── images/
│   │   ├── aram-logo.png          # الشعار الرسمي للشركة بدقة عالية
│   │   └── aram-og.png            # صورة المشاركة لشبكات التواصل (OpenGraph)
│   ├── CNAME                      # اسم النطاق لـ GitHub Pages (aram.lat)
│   ├── favicon.svg                # أيقونة المتصفح المتجهة
│   ├── favicon.png                # أيقونة المتصفح بدقة 32x32
│   ├── apple-touch-icon.png       # أيقونة أجهزة أبل بدقة 180x180
│   └── robots.txt                 # إعدادات محركات البحث
├── src/
│   ├── config/
│   │   ├── company.ts             # مصدر الحقيقة الموحد لكافة بيانات الشركة القانونية والتجارية
│   │   └── i18n.ts                # قاموس النصوص والمصطلحات ثنائي اللغة
│   ├── layouts/
│   │   └── BaseLayout.astro       # القالب الأساسي (SEO, Meta, Fonts, Schema.org)
│   ├── components/
│   │   ├── Header.astro           # ترويسة الموقع مع قائمة المنتجات ومبدل اللغات والتجاوب
│   │   ├── Footer.astro           # التذييل القانوني مع D-U-N-S وبيانات الملكية والعنوان
│   │   ├── ProductCard.astro      # بطاقة عرض منتجات آرام (Clinic & Run)
│   │   ├── ServiceCard.astro      # بطاقة الخدمات الأربع
│   │   └── WhatsAppInquiryForm.astro # أداة تجهيز رسائل الاستفسار لواتساب
│   ├── pages/                     # صفحات الموقع (عربي)
│   │   ├── index.astro            # الرئيسية
│   │   ├── about.astro            # من نحن
│   │   ├── services.astro         # الخدمات والحلول
│   │   ├── contact.astro          # اتصل بنا وأداة الاستفسار
│   │   ├── privacy.astro          # سياسة الخصوصية
│   │   ├── terms.astro            # شروط الاستخدام
│   │   ├── 404.astro              # صفحة الخطأ 404
│   │   └── en/                    # الصفحات المقابلة باللغة الإنكليزية
│   └── styles/
│       └── global.css             # تخصيص اتجاهات الكتابة وتركيز لوحة المفاتيح
├── Dockerfile                     # حاوية Nginx Alpine للإنتاج
├── nginx.conf                     # إعدادات Nginx للأمان والتخزين المؤقت
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
└── RELEASE_CHECKLIST.md           # قائمة مراجعة الإطلاق القانونية والتقنية
```

---

## ⚙️ التشغيل والتطوير المحلي (Local Development)

### المتطلبات الأساسية
- Node.js 20+ أو 22+
- npm 10+

### أوامر التشغيل
```bash
# تثبيت الاعتماديات
npm install

# تشغيل بيئة التطوير المحلية
npm run dev

# فحص الأنواع البرمجية (TypeScript Check)
npx tsc --noEmit

# بناء النسخة الثابتة للإنتاج
npm run build

# معاينة النسخة المبنية محلياً
npm run preview
```

---

## 🌐 خيارات النشر (Deployment Guides)

### الخيار 1: النشر على GitHub Pages (موصى به وبسيط)

المشروع جاهز ومعد للنشر التلقائي بفضل ملف `.github/workflows/deploy-pages.yml` وملف `public/CNAME`.

1. **إنشاء مستودع جديد على GitHub** ورفع الكود إليه:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit for official ARAM website"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USER>/aram-website.git
   git push -u origin main
   ```
2. **تفعيل GitHub Pages**:
   - توجه إلى إعدادات المستودع: **Settings** > **Pages**.
   - تحت قسم **Build and deployment**، اختر **Source**: **GitHub Actions**.
   - بمجرد اكتمال الـ Action، سيتم نشر الموقع تلقائياً.
3. **تفعيل النطاق المخصص والدروع الأمنية**:
   - في خانة **Custom domain** اكتب: `aram.lat`.
   - فعّل خيار **Enforce HTTPS** (سيتم إصدار شهادة Let's Encrypt مجاناً).

---

### الخيار 2: النشر عبر Docker / EasyPanel

المشروع مزود بـ `Dockerfile` متعدد المراحل (Multi-stage) مع Nginx Alpine فائق الكفاءة.

1. **في لوحة EasyPanel**:
   - أنشئ خدمة جديدة من نوع **App**.
   - اختر **GitHub** كمصدر واربط المستودع، أو اختر **Dockerfile**.
   - عيّن المنفذ الداخلي (Internal Port) إلى `80`.
   - أضف النطاق `aram.lat` في إعدادات الـ Domains داخل EasyPanel لتوليد شهادة SSL تلقائياً.

2. **أو التشغيل عبر Docker محلياً / على سيرفرك الخاص**:
   ```bash
   # بناء الحاوية
   docker build -t aram-website .

   # تشغيل الحاوية
   docker run -d -p 8080:80 --name aram-site aram-website
   ```
   سيعمل الموقع على `http://localhost:8080`.

---

## 📡 إعدادات الـ DNS (Domain Name System)

عند ربط النطاق `aram.lat`، يُرجى الانتباه للتعليمات التالية:

### إذا كنت تستخدم GitHub Pages:
أضف السجلات التالية لدى مزود النطاق:
- **A Records** لاسم النطاق المباشر (`aram.lat` أو `@`):
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- **CNAME Record** للنطاق الفرعي (`www`):
  - القيمة: `<username>.github.io`

> ⚠️ **تنبيه هام جداً**: لا تقم بحذف أو تغيير أي سجلات خاصة بالبريد الإلكتروني (`MX Records`) أو سجلات التحقق (`TXT Records`) الموجودة حالياً للنطاق.

---

## 📝 كيفية تعديل بيانات الشركة والبريد الإلكتروني

تم تصميم المشروع ليفصل البيانات التجارية والقانونية تماماً عن واجهات وتصاميم الموقع.

توجد جميع هذه البيانات في ملف مركزي واحد:  
📁 `src/config/company.ts`

### لإضافة البريد الإلكتروني الرسمي عند تفعيله:
1. افتح الملف `src/config/company.ts`.
2. ابحث عن السطر:
   ```typescript
   email: null, // بريد التواصل العام
   ```
3. استبدله بالبريد المعتمد بعد اختباره:
   ```typescript
   email: 'info@aram.lat',
   ```
4. احفظ الملف وارفعه (`git commit` و `git push`). سيتولى البناء التلقائي إظهار رابط البريد وأيقونته في الفوتر وصفحة الاتصال.

### لإضافة الرمز البريدي:
عدّل `postalCode: null` في نفس الملف إلى القيمة المعتمدة بعد تأكيدها رسمياً.

---

## 🔐 لوحة التحكم السرية لتعديل النصوص (Secret Admin Portal)

يتضمن المشروع لوحة تحكم سرية تتيح لمالك المشروع تسجيل الدخول وتعديل أي نص أو معلومة مباشرة (الهوية، العناوين، السلوغان، أرقام التواصل، والخدمات) مع إمكانية نشر التعديلات بضغطة زر واحدة إلى GitHub أو تحميل الكود المحدث.

### 1. إعدادات البيئة في ملف `.env`:
```env
# رابط لوحة التحكم السري (بدون سلاش)
ADMIN_SECRET_PATH=aram-portal-access

# كلمة مرور الدخول للوحة
ADMIN_PASSWORD=Aram@2026!Admin

# تجزئة SHA-256 لكلمة المرور (لحماية المتصفح)
PUBLIC_ADMIN_PASSWORD_HASH=21171643face1148fe76697f9ac16acdebdb45715ac6215d4acd51e61e767af1

# بيانات مستودع GitHub
PUBLIC_GITHUB_REPO_OWNER=mameramer24
PUBLIC_GITHUB_REPO_NAME=aram-website
```

### 2. كيفية الوصول إلى اللوحة:
- ادخل على الرابط السري المعين في المتغير:  
  `https://aram.lat/aram-portal-access/` (أو الرابط المخصص الذي اخترته).
- أدخل كلمة المرور (الافتراضية: `Aram@2026!Admin`).
- عدل ما تشاء من نصوص الشركة والخدمات والمنتجات.
- اضغط **«🚀 حفظ ونشر إلى GitHub فوراً»** (بعد وضع GitHub Token الخاص بك) وسيتم تحديث الموقع الحي تلقائياً! أو اضغط **«📥 تحميل ملف company.ts»** للحصول على الكود مباشرة.

> 🔒 **الأمان**: الرابط السري محمي بكلمة مرور، ومستثنى تماماً من خريطة الموقع (`sitemap.xml`) ومحجوب عن محركات البحث عبر `robots.txt` ووسوم `noindex`.

---

## 🛡️ رخصة الاستخدام والملكية
جميع حقوق النشر والعلامات التجارية وتصاميم الهوية محفوظة لشركة:  
**ARAM INFORMATION TECHNOLOGY LIMITED LIABILITY PRIVATE COMPANY**  
كربلاء — جمهورية العراق.

