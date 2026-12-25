export interface GalleryItem {
  /** Image path inside /public, e.g. "/images/vamgard/shot-1.webp" */
  src: string;
  /** Short title shown in the gallery bar & lightbox */
  title: { en: string; fa: string };
  /** Optional 1-line description */
  caption?: { en: string; fa: string };
  /** Optional URL displayed in the desktop browser bar */
  urlPath?: string;
  /** "cover" (default, crops to fill - best for full-page screenshots) or "contain" (shows the whole image - best for device mockups) */
  fit?: "cover" | "contain";
}

/**
 * گالری اسکرین‌شات‌های دسکتاپ وامگرد
 * هر تعداد عکس که بخواهید (۲ تا، ۳ تا، ۹ تا یا بیشتر) می‌توانید همین‌جا اضافه یا کم کنید.
 * فقط فایل عکس‌ها را در پوشه `public/images/vamgard/` قرار دهید و مسیرش را اینجا بنویسید.
 */
export const vamgardGallery: GalleryItem[] = [
  {
    src: "/images/vamgard/shot-1.webp",
    title: { en: "Homepage & Loan Discovery", fa: "صفحه اصلی و کشف وام‌ها" },
    caption: {
      en: "Fast Next.js landing layout engineered for clarity, trust, and instant navigation.",
      fa: "صفحه فرود سریع با Next.js برای نمایش شفاف خدمات و دسترسی فوری به تسهیلات."
    },
    urlPath: "vamgard.org"
  },
  {
    src: "/images/vamgard/shot-2.webp",
    title: { en: "Loan Guides & Comparison Tables", fa: "راهنما و جدول مقایسه تسهیلات" },
    caption: {
      en: "Structured SEO-ready pages with clear typography, decision tables, and responsive cards.",
      fa: "صفحات ساختاریافته و سئومحور همراه با جداول مقایسه و خوانایی بالا."
    },
    urlPath: "vamgard.org/loans"
  },
{
  src: "/images/vamgard/shot-3.webp",
  title: {
    en: "Loan Details & Installment Calculator",
    fa: "جزئیات تسهیلات و محاسبه‌گر اقساط"
  },
  caption: {
    en: "Comprehensive loan detail pages featuring dynamic installment calculations, eligibility information, financial breakdowns, and structured loan insights.",
    fa: "صفحات جامع معرفی تسهیلات با محاسبه‌گر تعاملی اقساط، نمایش شرایط دریافت وام، جزئیات مالی و اطلاعات موردنیاز متقاضیان."
  },
  urlPath: "vamgard.org/vam/tarh-damavand-bank-melli-1405"
},
{
  src: "/images/vamgard/shot-4.webp",
  title: {
    en: "Banks & Financial Institutions Directory",
    fa: "فهرست بانک‌ها و مؤسسات مالی"
  },
  caption: {
    en: "A comprehensive financial directory featuring searchable bank listings, digital banking platforms, and lending services with categorized cards and loan availability.",
    fa: "دایرکتوری جامع بانک‌ها و مؤسسات مالی با دسته‌بندی بانک‌ها، ترابانک‌ها و پلتفرم‌های وام‌دهی، همراه با کارت‌های اطلاعاتی و نمایش تسهیلات فعال."
  },
  urlPath: "vamgard.org/Banks"
},
{
  src: "/images/vamgard/shot-5.webp",
  title: {
    en: "Bank Profile & Loan Portfolio",
    fa: "پروفایل اختصاصی بانک و سبد تسهیلات"
  },
  caption: {
    en: "Detailed bank profile pages combining institutional information, financial news, loan portfolios, branch locations, and interactive maps in a unified experience.",
    fa: "صفحات اختصاصی بانک‌ها شامل معرفی و تاریخچه، اخبار، فهرست تسهیلات، اطلاعات شعب و نقشه تعاملی در یک تجربه یکپارچه."
  },
  urlPath: "vamgard.org/bank/bank-melli"
},
{
  src: "/images/vamgard/shot-6.webp",
  title: {
    en: "Financial Blog & Content Discovery",
    fa: "وبلاگ وام‌گرد و کشف محتوای مالی"
  },
  caption: {
    en: "An SEO-focused editorial platform with searchable articles, category and bank filters, pagination, and regularly updated financial content.",
    fa: "پلتفرم محتوایی و سئومحور با جست‌وجوی مقالات، فیلتر دسته‌بندی و بانک، صفحه‌بندی و انتشار منظم اخبار و راهنماهای مالی."
  },
  urlPath: "vamgard.org/blog"
}
];

/**
 * Kiasho landing page gallery — same order as the screenshots in the project's README.
 * Files live in `public/images/kiasho/`. (`themes.webp` is a collage rendered from the real project in its 4 accent themes.)
 */
export const kiashoGallery: GalleryItem[] = [
  {
    src: "/images/kiasho/hero.webp",
    title: { en: "Hero & live product preview", fa: "هیرو و پیش‌نمایش زنده محصول" },
    caption: {
      en: "Explore the live experience: interactive visuals, elegant dark UI, and customizable color themes.",
      fa: "تجربه زنده را ببینید: ویژوال‌های تعاملی، رابط تیره و شیک و تم‌های رنگی قابل‌تغییر."
    },
    urlPath: "kiasho-landing-page.vercel.app"
  },
  {
    src: "/images/kiasho/themes.webp",
    title: { en: "Customizable visual themes", fa: "تم‌های بصری قابل‌شخصی‌سازی" },
    caption: {
      en: "Four accent themes — gold, blue, emerald and red — each with its own planets, illustrations and glow.",
      fa: "چهار تم رنگی — طلایی، آبی، زمردی و قرمز — هرکدام با سیاره‌ها، تصاویر و درخشش اختصاصی."
    },
    urlPath: "kiasho-landing-page.vercel.app",
    fit: "contain"
  },
  {
    src: "/images/kiasho/features.webp",
    title: { en: "Interactive features & product presentation", fa: "ویژگی‌های تعاملی و ارائه محصول" },
    caption: {
      en: "Feature cards with product mockups for workspace, files, calendar, branding and analytics.",
      fa: "کارت‌های امکانات همراه با نمونه‌ی رابط محصول برای فضای کاری، فایل‌ها، تقویم، هویت سازمانی و گزارش‌ها."
    },
    urlPath: "kiasho-landing-page.vercel.app/#features"
  },
  {
    src: "/images/kiasho/pricing.webp",
    title: { en: "Pricing & plans", fa: "پلن‌ها و قیمت‌گذاری" },
    caption: {
      en: "A structured three-tier plan section with a highlighted recommended plan.",
      fa: "بخش پلن‌ها در سه سطح، همراه با پلن پیشنهادی هایلایت‌شده."
    },
    urlPath: "kiasho-landing-page.vercel.app/#pricing"
  },
  {
    src: "/images/kiasho/responsive.webp",
    title: { en: "Responsive design", fa: "طراحی ریسپانسیو" },
    caption: {
      en: "The same experience on laptop, tablet and phone — including swipe-friendly mobile interactions.",
      fa: "همان تجربه روی لپ‌تاپ، تبلت و موبایل — با تعامل‌های مناسب لمس و کشیدن."
    },
    urlPath: "kiasho-landing-page.vercel.app",
    fit: "contain"
  }
];

export const siteConfig = {
  // Replace with your production domain (or set NEXT_PUBLIC_SITE_URL in Vercel)
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ah-nojabaiee-portfolio.vercel.app",

  // Identity
  nameEn: "Amirhossein Nojabaiee",
  firstNameEn: "Amirhossein",
  lastNameEn: "Nojabaiee",
  nameFa: "امیرحسین نجبائی",
  brand: "AH.NOJABAIEE",
  email: "ah.nojabaiee@gmail.com",

  // Set showPhone to false if you prefer not to expose your phone number publicly
  showPhone: true,
  phone: "+98 912 437 3901",
  phoneFa: "۰۹۱۲ ۴۳۷ ۳۹۰۱",
  phoneHref: "tel:+989124373901",

  locationEn: "Tehran, Iran",
  locationFa: "تهران، ایران",

  // Public links (empty strings are automatically hidden in the UI)
  links: {
    github: "https://github.com/Ahnojabaiee",
    linkedin: "",
    telegram: "https://t.me/nojabaiee",
    instagram: "https://instagram.com/ah.nojabaiee",
    instagramHandle: "@ah.nojabaiee",
    vamgard: "https://vamgard.org",
    kiashoDemo: "https://kiasho-landing-page.vercel.app/",
    kiashoGithub: "https://github.com/Ahnojabaiee/kiasho-landing-page"
  },

  // Drop your files into /public/images/ and set the paths below
  media: {
    profileImage: "/images/profile.jpeg",
    // Same portrait, re-graded per editor theme (face untouched, only the HUD colors change).
    profileByTheme: {
      dark: "/images/profile-dark.webp",
      dracula: "/images/profile-dracula.webp",
      monokai: "/images/profile-monokai.webp",
      light: "/images/profile-light.webp"
    },
    resumeFa: "/resume-fa.pdf",
    resumeEn: "/resume-en.pdf"
  }
} as const;
