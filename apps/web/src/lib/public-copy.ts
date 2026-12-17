import type { PublicLocale } from "./public-locale";

export function t<T extends Record<PublicLocale, string>>(
  locale: PublicLocale,
  dict: T,
): string {
  return dict[locale];
}

export const PUBLIC_NAV = [
  { label: "Explore", labelAr: "استكشف", href: "/about" },
  { label: "Features", labelAr: "المزايا", href: "/faq" },
  { label: "Pricing", labelAr: "الأسعار", href: "/coming-soon" },
] as const;

/** Monday 4 Jan 2027 00:00 Asia/Riyadh (UTC+3). */
export const COMING_SOON_TARGET_MS = Date.parse("2027-01-03T21:00:00.000Z");

export const publicCopy = {
  brand: { en: "Starter", ar: "ستارتر" },
  signIn: { en: "Sign in", ar: "تسجيل الدخول" },
  contact: {
    title: { en: "Contact us", ar: "تواصل معنا" },
    intro: {
      en: "Send a message, or pick a channel. We reply within two business days, Asia/Riyadh.",
      ar: "أرسل رسالة، أو اختر قناة. نرد خلال يومي عمل بتوقيت الرياض.",
    },
    name: { en: "Name", ar: "الاسم" },
    namePh: { en: "The name we should use", ar: "الاسم الذي نناديك به" },
    email: { en: "Email", ar: "البريد" },
    emailPh: { en: "name@company.com", ar: "name@company.com" },
    message: { en: "Message", ar: "الرسالة" },
    messagePh: { en: "How can we help?", ar: "ماذا تحتاج؟" },
    send: { en: "Send message", ar: "إرسال الرسالة" },
    channels: [
      {
        title: { en: "General support", ar: "الدعم العام" },
        value: "support@company.com",
        icon: "envelope" as const,
      },
      {
        title: { en: "Sales", ar: "المبيعات" },
        value: "sales@company.com",
        icon: "chat" as const,
      },
      {
        title: { en: "Security", ar: "الأمان" },
        value: "security@company.com",
        icon: "shield" as const,
      },
      {
        title: { en: "Hours", ar: "ساعات العمل" },
        value: {
          en: "Sunday–Thursday · 9:00–17:00 · Asia/Riyadh",
          ar: "الأحد–الخميس · ٩:٠٠–١٧:٠٠ · آسيا/الرياض",
        },
        icon: "calendar" as const,
      },
    ],
  },
  about: {
    title: { en: "About us", ar: "من نحن" },
    intro: {
      en: "A ready product to adapt to your brand — instead of starting from a blank page.",
      ar: "منتج جاهز لتكييفه لعلامتك، بدل أن تبدأ من صفحة فارغة.",
    },
    heroTitle: {
      en: "We build for teams that want to ship fast",
      ar: "نبني للفرق التي تريد الوصول سريعًا",
    },
    heroBody: {
      en: "General pages, accounts, and settings are ready to use — so you spend time on what makes your product yours.",
      ar: "الصفحات العامة والحسابات والإعدادات جاهزة للاستخدام — فتقضي الوقت فيما يميّز منتجك.",
    },
    howTitle: { en: "How we work", ar: "كيف نعمل" },
    blocks: [
      {
        title: { en: "Who we are", ar: "من نحن" },
        body: {
          en: "One product as a foundation you can reshape for your brand.",
          ar: "منتج واحد كأساس تعيد تشكيله لعلامتك.",
        },
      },
      {
        title: { en: "Purpose", ar: "الغرض" },
        body: {
          en: "For teams that want a site with accounts and general pages without starting empty.",
          ar: "لفرق تريد موقعًا بحسابات وصفحات عامة دون البدء من الصفر.",
        },
      },
      {
        title: { en: "Structure", ar: "التنظيم" },
        body: {
          en: "Three clear parts: visitor view, account management, and optional add-ons.",
          ar: "ثلاثة أجزاء واضحة: واجهة الزائر، إدارة الحساب، وإضافات اختيارية.",
        },
      },
    ],
    shellTitle: {
      en: "Same shell, on every page",
      ar: "نفس القشرة، في كل صفحة",
    },
    shellBody: {
      en: "Header, footer, title, and content stay consistent so visitors always know where they are.",
      ar: "الشريط والتذييل والعنوان والمحتوى ثابتة؛ يعرف الزائر أين هو دائمًا.",
    },
  },
  faq: {
    title: { en: "FAQ", ar: "أسئلة شائعة" },
    intro: {
      en: "Short answers. If you do not find yours, write to us from the",
      ar: "إجابات قصيرة. إن لم تجد سؤالك، اكتب لنا من",
    },
    contactLink: { en: "contact page", ar: "صفحة التواصل" },
    items: [
      {
        q: { en: "Do I need an account?", ar: "هل أحتاج حسابًا؟" },
        a: {
          en: "Public pages are open to everyone. An account is required for what belongs to you.",
          ar: "الصفحات العامة مفتوحة للجميع. الحساب لازم لما يخصك أنت.",
        },
      },
      {
        q: { en: "How do I change my password?", ar: "كيف أغيّر كلمة المرور؟" },
        a: {
          en: "Sign in, open settings, then choose password. You will confirm with your current password.",
          ar: "سجّل الدخول، افتح الإعدادات، ثم اختر كلمة المرور. تؤكد بكلمتك الحالية.",
        },
      },
      {
        q: { en: "When will I get a reply?", ar: "متى يصل الرد؟" },
        a: {
          en: "We aim to reply within two business days, Asia/Riyadh time.",
          ar: "نهدف للرد خلال يومي عمل بتوقيت آسيا/الرياض.",
        },
      },
    ],
  },
  privacy: {
    title: { en: "Privacy policy", ar: "سياسة الخصوصية" },
    updated: {
      en: "Last updated: 16 December 2026",
      ar: "آخر تحديث: ١٦ ديسمبر ٢٠٢٦",
    },
    summary: {
      en: "We collect the minimum needed to run your account and reply to you. We do not sell your data.",
      ar: "نجمع أقل ما يلزم لتشغيل الحساب والرد عليك. لا نبيع بياناتك.",
    },
    cards: [
      {
        title: { en: "What we collect", ar: "ماذا نجمع" },
        body: {
          en: "Name, email, and messages you send.",
          ar: "الاسم، والبريد، والرسائل التي ترسلها.",
        },
      },
      {
        title: { en: "Why", ar: "لماذا" },
        body: {
          en: "To create the account, reply to you, and protect the service.",
          ar: "لإنشاء الحساب، والرد عليك، وحماية الخدمة.",
        },
      },
      {
        title: { en: "How long", ar: "كم نبقى" },
        body: {
          en: "While the account is active, then a reasonable period after it closes.",
          ar: "ما دام الحساب قائماً، ثم مدة معقولة بعد إغلاقه.",
        },
      },
    ],
    tocLabel: { en: "On this page", ar: "في هذه الصفحة" },
    sections: [
      {
        id: "collect",
        title: { en: "What we collect", ar: "ماذا نجمع" },
        body: {
          en: "Account details you provide (name, email), messages you send through contact forms, and basic technical logs needed to keep the service secure.",
          ar: "بيانات الحساب التي تقدّمها (الاسم والبريد)، والرسائل عبر نماذج التواصل، وسجلات تقنية أساسية لحماية الخدمة.",
        },
      },
      {
        id: "why",
        title: { en: "Why", ar: "لماذا" },
        body: {
          en: "To operate your account, answer support requests, prevent abuse, and improve reliability.",
          ar: "لتشغيل حسابك، والرد على طلبات الدعم، ومنع الإساءة، وتحسين الاعتمادية.",
        },
      },
      {
        id: "retain",
        title: { en: "How long we keep", ar: "كم نبقى" },
        body: {
          en: "We keep data while your account is active. After closure we retain what law or security reasonably requires, then delete or anonymize it.",
          ar: "نحتفظ بالبيانات طالما الحساب نشط. بعد الإغلاق نبقي ما يقتضيه القانون أو الأمن بقدر معقول، ثم نحذفها أو نُجهّلها.",
        },
      },
      {
        id: "choices",
        title: { en: "Your choices", ar: "خياراتك" },
        body: {
          en: "You can update your profile, request a copy of your data, or ask us to delete your account where applicable.",
          ar: "يمكنك تحديث ملفك، أو طلب نسخة من بياناتك، أو طلب حذف حسابك حيث ينطبق ذلك.",
        },
      },
      {
        id: "contact",
        title: { en: "How to contact us", ar: "كيف تراسلنا" },
        body: {
          en: "Write to privacy@company.com or use the contact page.",
          ar: "راسل privacy@company.com أو استخدم صفحة التواصل.",
        },
      },
    ],
  },
  terms: {
    title: { en: "Terms of use", ar: "شروط الاستخدام" },
    updated: {
      en: "Last updated: 16 December 2026",
      ar: "آخر تحديث: ١٦ ديسمبر ٢٠٢٦",
    },
    intro: {
      en: "These terms are an agreement between you and the product. The summary is for clarity; the numbered sections are the reference.",
      ar: "هذه الشروط اتفاق بينك وبين المنتج. الخلاصة للإيضاح فقط، والبنود المرقمة هي المرجع.",
    },
    tocLabel: { en: "On this page", ar: "في هذه الصفحة" },
    sections: [
      {
        id: "accept",
        title: { en: "Acceptance", ar: "القبول" },
        body: {
          en: "By using the product you agree to these terms. If you use it for an organization, you confirm you are authorized to do so.",
          ar: "باستخدام المنتج فأنت توافق على هذه الشروط. إن كنت تستخدمه لجهة، فأنت تؤكد أنك مخوّل بذلك.",
        },
      },
      {
        id: "account",
        title: { en: "Account", ar: "الحساب" },
        body: {
          en: "You are responsible for accurate account details and for keeping your sign-in method safe. Tell us if you think someone else is using it.",
          ar: "أنت مسؤول عن صحة بيانات حسابك وعن حفظ وسيلة الدخول. أخبرنا إن ظننت أن غيرك يستخدمه.",
        },
      },
      {
        id: "use",
        title: { en: "Acceptable use", ar: "الاستخدام المقبول" },
        body: {
          en: "Do not use the product to harm others, disrupt the service, or access what is not yours.",
          ar: "لا تستخدم المنتج للإضرار بالآخرين، أو لتعطيل الخدمة، أو للوصول إلى ما ليس لك.",
        },
      },
      {
        id: "terminate",
        title: { en: "Ending access", ar: "إنهاء الوصول" },
        body: {
          en: "You may close your account at any time. We may stop access if you break these terms, and we will notify you when possible.",
          ar: "يمكنك إغلاق حسابك في أي وقت. قد نوقف الوصول إن خالفت هذه الشروط، ونخطرك ما أمكن.",
        },
      },
      {
        id: "changes",
        title: { en: "Changes", ar: "التعديل" },
        body: {
          en: "We may update these terms. The last-updated date appears at the top. Continued use after an update means you accept the new version.",
          ar: "قد نحدث هذه الشروط. يظهر تاريخ آخر تحديث في أعلى الصفحة. استمرار الاستخدام بعد التحديث يعني قبول النسخة الجديدة.",
        },
      },
    ],
  },
  status404: {
    title: { en: "Page not found", ar: "الصفحة غير موجودة" },
    body: {
      en: "This address does not match a page. Check the link, or go back home.",
      ar: "هذا العنوان لا يطابق صفحة. تحقق من الرابط، أو ارجع للبداية.",
    },
    cta: { en: "Back home", ar: "العودة للبداية" },
  },
  maintenance: {
    title: { en: "Under maintenance", ar: "الخدمة تحت الصيانة" },
    body: {
      en: "We are pausing briefly and will be back the same day. Your account stays as it is.",
      ar: "نتوقف مؤقتاً ونعود في اليوم نفسه. حسابك يبقى كما هو.",
    },
    cta: { en: "Try again", ar: "إعادة المحاولة" },
  },
  empty: {
    title: { en: "No items yet", ar: "لا عناصر بعد" },
    body: {
      en: "This list is empty. Add the first item to see it here.",
      ar: "هذه القائمة فارغة. أضف العنصر الأول ليظهر هنا.",
    },
    cta: { en: "Add item", ar: "إضافة عنصر" },
  },
  comingSoon: {
    title: { en: "Coming soon", ar: "قريبًا" },
    body: {
      en: "This section opens at the time below.",
      ar: "هذا الجزء يُفتح في الموعد أدناه.",
    },
    until: {
      en: "Until Monday 4 January 2027, 00:00 Asia/Riyadh",
      ar: "حتى الاثنين ٤ يناير ٢٠٢٧، الساعة ٠٠:٠٠ آسيا/الرياض",
    },
    zeroHint: {
      en: "At zero the digits stay on 00, and the line becomes: The wait is over.",
      ar: "عند الصفر تثبت الأرقام على 00، وتصبح الجملة: انتهى الانتظار.",
    },
    done: { en: "The wait is over", ar: "انتهى الانتظار" },
    days: { en: "Days", ar: "أيام" },
    hours: { en: "Hours", ar: "ساعات" },
    minutes: { en: "Minutes", ar: "دقائق" },
    seconds: { en: "Seconds", ar: "ثوانٍ" },
    cta: { en: "Back home", ar: "العودة للبداية" },
  },
} as const;
