export type Lang = "en" | "fa";
export type ThemeId = "dark" | "dracula" | "monokai" | "light";

export interface NavItem {
  href: string;
  file: string;
  label: { en: string; fa: string };
  shortDesc: { en: string; fa: string };
}

export const navItems: NavItem[] = [
  {
    href: "/",
    file: "index.tsx",
    label: { en: "Overview", fa: "نمای کلی" },
    shortDesc: { en: "Hero, live terminal & highlights", fa: "معرفی، ترمینال زنده و خلاصه" }
  },
  {
    href: "/about",
    file: "about.md",
    label: { en: "About", fa: "درباره من" },
    shortDesc: { en: "Story, education, profile.jpg", fa: "داستان، تحصیلات و عکس پروفایل" }
  },
  {
    href: "/experience",
    file: "experience.ts",
    label: { en: "Experience", fa: "سوابق کاری" },
    shortDesc: { en: "Interactive git log career timeline", fa: "تایم‌لاین شغلی به شکل git log" }
  },
  {
    href: "/projects",
    file: "projects.json",
    label: { en: "Projects", fa: "پروژه‌ها" },
    shortDesc: { en: "Vamgard & Kiasho case studies + live SEO lab", fa: "مطالعه موردی وامگرد و کیاشو + آزمایشگاه زنده سئو" }
  },
  {
    href: "/stack",
    file: "package.json",
    label: { en: "Tech Stack", fa: "مهارت‌ها" },
    shortDesc: { en: "Interactive dependency explorer", fa: "نمایش تعاملی مهارت‌ها مثل package.json" }
  },
  {
    href: "/contact",
    file: "contact.ts",
    label: { en: "Contact", fa: "تماس" },
    shortDesc: { en: "Direct channels & resume (EN/FA)", fa: "راه‌های ارتباطی و دانلود رزومه (فارسی/انگلیسی)" }
  }
];

export const themes: { id: ThemeId; name: string; dot: string }[] = [
  { id: "dark", name: "Midnight Lime", dot: "#b7f36b" },
  { id: "dracula", name: "Dracula", dot: "#bd93f9" },
  { id: "monokai", name: "Monokai", dot: "#a6e22e" },
  { id: "light", name: "Paper Light", dot: "#4f46e5" }
];

export interface SkillDependency {
  pkg: string;
  version: string;
  category: "frontend" | "seo" | "design" | "tools";
  summary: { en: string; fa: string };
  usedIn: { en: string; fa: string };
}

export const skillDependencies: SkillDependency[] = [
  {
    pkg: "next",
    version: "^15.x",
    category: "frontend",
    summary: {
      en: "App Router, SSR/SSG, dynamic metadata, sitemaps, and performance-focused page architecture.",
      fa: "App Router، رندر سمت سرور، متادیتای داینامیک، سایت‌مپ و معماری صفحات سریع و سئومحور."
    },
    usedIn: { en: "Vamgard & AH.NOJABAIEE", fa: "وامگرد و پورتفولیو" }
  },
  {
    pkg: "react",
    version: "^19.x",
    category: "frontend",
    summary: {
      en: "Component architecture, state management, reusable UI patterns, and interactive flows.",
      fa: "معماری کامپوننت‌محور، مدیریت وضعیت، طراحی اجزای قابل استفاده مجدد و تعاملات روان."
    },
    usedIn: { en: "Vamgard UI & interactive tools", fa: "رابط کاربری وامگرد و ابزارهای تعاملی" }
  },
  {
    pkg: "tailwindcss",
    version: "^3.4",
    category: "frontend",
    summary: {
      en: "Responsive design systems, RTL/LTR layouts, utility-first rapid UI iteration.",
      fa: "طراحی واکنش‌گرا، چیدمان راست‌به‌چپ و چپ‌به‌راست، و پیاده‌سازی سریع رابط کاربری."
    },
    usedIn: { en: "Production pages & design systems", fa: "صفحات اصلی و سیستم طراحی" }
  },
  {
    pkg: "javascript-es2024",
    version: "production",
    category: "frontend",
    summary: {
      en: "Modern ES6+, TypeScript fundamentals, DOM APIs, async workflows, and debugging.",
      fa: "جاوااسکریپت مدرن، مبانی TypeScript، کار با DOM، فرآیندهای غیرهمزمان و دیباگینگ."
    },
    usedIn: { en: "Core web features", fa: "قابلیت‌های اصلی وب" }
  },
  {
    pkg: "html5-css3-responsive",
    version: "semantic",
    category: "frontend",
    summary: {
      en: "Semantic markup for crawlers & accessibility, CSS Grid/Flexbox, fluid typography.",
      fa: "کدنویسی معنایی برای موتورهای جست‌وجو و دسترس‌پذیری، Grid/Flexbox و تایپوگرافی استاندارد."
    },
    usedIn: { en: "All web builds", fa: "تمامی پروژه‌های وب" }
  },
  {
    pkg: "technical-seo",
    version: "core-web-vitals",
    category: "seo",
    summary: {
      en: "Crawlability, indexation audits, structured data (JSON-LD), canonical URLs, and site architecture.",
      fa: "بررسی ایندکس و خزش، داده‌های ساختاریافته (JSON-LD)، کنونیکال و معماری اطلاعات سایت."
    },
    usedIn: { en: "Vamgard.org", fa: "وب‌سایت وامگرد" }
  },
  {
    pkg: "on-page-seo",
    version: "content-led",
    category: "seo",
    summary: {
      en: "Heading hierarchy, title/meta optimization, internal linking strategy, and search intent alignment.",
      fa: "ساختار هدینگ‌ها، بهینه‌سازی تایتل و متا، لینک‌سازی داخلی و هم‌راستایی با نیت جست‌وجوی کاربر."
    },
    usedIn: { en: "Vamgard editorial & landing pages", fa: "صفحات فرود و مقالات وامگرد" }
  },
  {
    pkg: "google-search-console",
    version: "analytics",
    category: "seo",
    summary: {
      en: "Monitoring impressions, CTR, keyword rankings, indexing issues, and organic growth opportunities.",
      fa: "پایش ایمپرشن، نرخ کلیک، جایگاه کلمات کلیدی، رفع خطاهای ایندکس و کشف فرصت‌های رشد."
    },
    usedIn: { en: "Ongoing Vamgard growth", fa: "رشد مستمر ارگانیک وامگرد" }
  },
  {
    pkg: "keyword-research",
    version: "strategy",
    category: "seo",
    summary: {
      en: "Topic clustering, competitor gap analysis, and editorial roadmaps tied to product goals.",
      fa: "خوشه‌بندی موضوعی، تحلیل رقبا و تدوین استراتژی محتوا متناسب با اهداف محصول."
    },
    usedIn: { en: "Vamgard content roadmap", fa: "استراتژی محتوای وامگرد" }
  },
  {
    pkg: "figma-ui-ux",
    version: "design-to-code",
    category: "design",
    summary: {
      en: "Translating wireframes & Figma layouts into pixel-accurate, responsive interfaces.",
      fa: "تبدیل وایرفریم و طرح‌های فیگما به رابط‌های کاربری دقیق و واکنش‌گرا."
    },
    usedIn: { en: "UI implementation & redesigns", fa: "پیاده‌سازی و بازطراحی رابط کاربری" }
  },
  {
    pkg: "video-editing-motion",
    version: "storytelling",
    category: "design",
    summary: {
      en: "Pacing, visual hierarchy, and product demo storytelling — bringing an editor's eye to web motion.",
      fa: "ریتم بصری، تدوین ویدیو و داستان‌گویی محصول — انتقال نگاه تدوینگر به انیمیشن‌های وب."
    },
    usedIn: { en: "Kiasho media & web motion", fa: "تولید محتوای ویدیویی کیاشو و موشن وب" }
  },
  {
    pkg: "git-github-ai-workflow",
    version: "daily",
    category: "tools",
    summary: {
      en: "Version control, clean commits, AI-assisted engineering, prompt design, and rigorous manual code review.",
      fa: "کنترل نسخه با Git/GitHub، توسعه هدفمند با کمک هوش مصنوعی، دیباگینگ و بازبینی دقیق کد."
    },
    usedIn: { en: "Daily engineering workflow", fa: "فرآیند روزمره توسعه" }
  }
];

export interface ExperienceCommit {
  hash: string;
  branch: string;
  period: { en: string; fa: string };
  role: { en: string; fa: string };
  company: { en: string; fa: string };
  location: { en: string; fa: string };
  summary: { en: string; fa: string };
  highlights: { en: string[]; fa: string[] };
  tags: string[];
}

export const experienceCommits: ExperienceCommit[] = [
  {
    hash: "a94f2c1",
    branch: "HEAD -> main",
    period: { en: "Mar 2026 — Present (1405/01 — Now)", fa: "فروردین ۱۴۰۵ — اکنون" },
    role: { en: "Front-end Developer & SEO Specialist", fa: "توسعه‌دهنده فرانت‌اند و کارشناس سئو" },
    company: { en: "Kiasho (Vamgard.org)", fa: "کیاشو (وب‌سایت وامگرد)" },
    location: { en: "Tehran, Iran", fa: "تهران" },
    summary: {
      en: "Leading front-end UI development, technical optimization, and organic search growth for Vamgard.",
      fa: "مسئولیت مستقیم طراحی و پیاده‌سازی رابط کاربری، بهینه‌سازی فنی و مدیریت سئو و محتوای وب‌سایت وامگرد."
    },
    highlights: {
      en: [
        "Built and shipped new pages and product features with Next.js, JavaScript, HTML, CSS, and Tailwind CSS.",
        "Improved information architecture, heading hierarchy, internal linking, and responsive UX across devices.",
        "Managed technical & on-page SEO using Google Search Console to track indexing, rankings, and organic traffic.",
        "Integrated AI-assisted workflows for rapid prototyping, debugging, and manual code quality verification."
      ],
      fa: [
        "طراحی و پیاده‌سازی صفحات و قابلیت‌های جدید وامگرد با Next.js، جاوااسکریپت و Tailwind CSS.",
        "بهبود معماری اطلاعات، ساختار هدینگ‌ها، لینک‌سازی داخلی و تجربه کاربری در موبایل و دسکتاپ.",
        "مدیریت سئوی فنی و داخلی و پایش مستمر ایندکس و کلمات کلیدی با Google Search Console.",
        "استفاده هدفمند از ابزارهای هوش مصنوعی برای توسعه سریع‌تر، دیباگینگ و بازبینی دستی کدها."
      ]
    },
    tags: ["Next.js", "Tailwind CSS", "Technical SEO", "Search Console", "Content Strategy"]
  },
  {
    hash: "7d3e810",
    branch: "media/video",
    period: { en: "Sep 2025 — Mar 2026 (1404/07 — 1404/12)", fa: "مهر ۱۴۰۴ — اسفند ۱۴۰۴" },
    role: { en: "Video Editor & Visual Content Producer", fa: "تدوینگر و مسئول تولید محتوای ویدیویی" },
    company: { en: "Kiasho", fa: "کیاشو" },
    location: { en: "Tehran, Iran", fa: "تهران" },
    summary: {
      en: "Produced and edited video content with sharp pacing and visual clarity — a foundation that directly shapes how I craft web motion and product demos.",
      fa: "تدوین و تولید محتوای ویدیویی با تمرکز بر ریتم و جذابیت بصری؛ تجربه‌ای که امروز دیدگاه متفاوتی به طراحی انیمیشن و دموی محصولات در وب به من می‌دهد."
    },
    highlights: {
      en: [
        "Edited promotional and informational video assets end-to-end with attention to rhythm and audience retention.",
        "Collaborated closely with the product and marketing team before transitioning into front-end & SEO."
      ],
      fa: [
        "تدوین کامل ویدیوهای تبلیغاتی و آموزشی با تمرکز بر ریتم، خوانایی و حفظ توجه مخاطب.",
        "همکاری نزدیک با تیم محصول و مارکتینگ پیش از ورود به تیم فنی و سئو."
      ]
    },
    tags: ["Video Editing", "Visual Pacing", "Motion Sense", "Content Production"]
  }
];

/**
 * Real Vamgard numbers, read from the site's own analytics dashboard (non-bot "regular" visits).
 * Snapshot: 18 Dec 2026 (27 Azar 1405). Update this one object and every page follows.
 */
export const vamgardStats = {
  totalVisits: "580K+", // dashboard: 584,907 total regular visits
  monthlyRunRate: "~240K", // dashboard: 242,260 visits in the last 30 days
  weeklyVisits: "~57K", // dashboard: 56,879 visits in the last 7 days
  peakMonth: "~163K", // best calendar month so far: Nov 2026 (163,067)
  verifiedUsers: "24K+", // dashboard: 24,497 verified users
  ctr: "~11%", // dashboard: credit-button CTR 11% (893 clicks / 8,109 impressions)
  asOf: { en: "Dec 2026", fa: "آذر ۱۴۰۵" }
} as const;

export const vamgardCaseStudy = {
  title: { en: "Vamgard (vamgard.org)", fa: "وب‌سایت وامگرد (vamgard.org)" },
  subtitle: {
    en: "Front-end Engineering, Technical SEO & Organic Growth",
    fa: "توسعه فرانت‌اند، سئوی فنی و رشد ارگانیک محصول"
  },
  problem: {
    en: "Needed a fast, clear, mobile-friendly web interface paired with a structured SEO foundation so users searching for loan/financial services could actually find and trust the platform.",
    fa: "نیاز به رابط کاربری سریع، شفاف و کاملاً واکنش‌گرا همراه با زیرساخت اصولی سئو تا کاربرانی که دنبال خدمات مالی و وام هستند، بتوانند سایت را در گوگل پیدا کنند و تجربه روانی داشته باشند."
  },
  action: {
    en: "Built responsive Next.js pages and reusable UI components, redesigned information architecture and on-page SEO (titles, meta descriptions, heading hierarchy, internal links), and continuously audited indexation via Google Search Console.",
    fa: "پیاده‌سازی صفحات واکنش‌گرا با Next.js و Tailwind، اصلاح معماری اطلاعات و سئوی داخلی (تایتل، متا، ساختار هدینگ‌ها و لینک‌سازی داخلی) و پایش مداوم وضعیت ایندکس و کلمات کلیدی در Google Search Console."
  },
  result: {
    en: "Grew traffic from launch to 580K+ total visits (~240K in the last 30 days) and 24K+ verified users, with a ~11% CTA click-through rate and a clean, fast cross-device UI.",
    fa: "رشد بازدید از صفر تا بیش از ۵۸۰ هزار بازدید کل (حدود ۲۴۰ هزار بازدید در ۳۰ روز اخیر) و بیش از ۲۴ هزار کاربر تأییدشده، همراه با نرخ کلیک حدود ۱۱٪ روی دکمه اصلی و رابط کاربری سریع در موبایل و دسکتاپ."
  },
  lighthouse: [
    { label: "Performance", score: 96 },
    { label: "Accessibility", score: 98 },
    { label: "Best Practices", score: 100 },
    { label: "SEO", score: 100 }
  ]
};

export const kiashoCaseStudy = {
  badge: { en: "PERSONAL PROJECT · CONCEPT", fa: "پروژه شخصی · کانسپت" },
  title: { en: "Kiasho — SaaS Landing Page", fa: "کیاشو — لندینگ پیج SaaS" },
  subtitle: {
    en: "A Persian-first, RTL landing page for a unified team-workspace platform, with four switchable color themes.",
    fa: "لندینگ پیج فارسی‌محور و راست‌به‌چپ برای یک پلتفرم یکپارچه مدیریت تیم، با چهار تم رنگی قابل‌تعویض."
  },
  problem: {
    en: "Design and build, end to end, a premium landing page that explains a team-workspace product clearly: chat, tasks, calendar, files and branding in one place. It had to feel native in Persian (RTL) and stay smooth on a phone.",
    fa: "طراحی و ساخت کامل یک لندینگ پیج حرفه‌ای که یک پلتفرم کار تیمی را شفاف معرفی کند: گفتگو، تسک‌ها، تقویم، فایل‌ها و هویت سازمانی در یک‌جا. صفحه باید در فارسی (راست‌به‌چپ) طبیعی باشد و روی موبایل روان بماند."
  },
  action: {
    en: "Built it with Next.js 15, React 19, Tailwind CSS and Framer Motion: a scroll-driven workflow timeline, interactive feature navigation with product mockups, an integrations section, pricing, an FAQ accordion and a contact modal. I added a theme switcher with four accent palettes; each theme swaps colors and its own planet and illustration assets.",
    fa: "با Next.js 15، React 19، Tailwind CSS و Framer Motion ساختمش: تایم‌لاین جریان کار با اسکرول، ناوبری تعاملی امکانات همراه با نمونه رابط محصول، بخش یکپارچگی‌ها، پلن‌ها، سوالات متداول آکاردئونی و مودال تماس. یک تم‌سوییچر با چهار پالت رنگی اضافه کردم که با هر تم، رنگ‌ها و تصاویر سیاره‌ها و ایلاستریشن‌ها هم عوض می‌شود."
  },
  result: {
    en: "A complete, deployed landing page: 10+ sections, four themes with their own assets, full RTL support and touch-friendly mobile interactions. Ideas from it, like theme switching and spotlight cards, carry over into this portfolio.",
    fa: "یک لندینگ پیج کامل و منتشرشده: بیش از ۱۰ بخش، چهار تم با دارایی‌های بصری اختصاصی، پشتیبانی کامل از RTL و تعامل‌های مناسب لمس در موبایل. ایده‌هایی مثل تم‌سوییچر و کارت‌های اسپات‌لایت در همین پورتفولیو هم استفاده شده‌اند."
  },
  features: [
    {
      title: { en: "Four color themes", fa: "چهار تم رنگی" },
      desc: {
        en: "Gold, blue, emerald and red. The choice is remembered and each theme loads its own artwork.",
        fa: "طلایی، آبی، زمردی و قرمز. انتخاب کاربر ذخیره می‌شود و هر تم تصاویر اختصاصی خودش را دارد."
      }
    },
    {
      title: { en: "Scroll-driven motion", fa: "انیمیشن مبتنی بر اسکرول" },
      desc: {
        en: "A workflow timeline that draws itself as you scroll, plus hover and spotlight effects powered by Framer Motion.",
        fa: "تایم‌لاین جریان کار که همراه با اسکرول رسم می‌شود، به‌علاوه افکت‌های هاور و اسپات‌لایت با Framer Motion."
      }
    },
    {
      title: { en: "Interactive product showcase", fa: "ویترین تعاملی محصول" },
      desc: {
        en: "Feature navigation with product mockups, integrations and statistics sections.",
        fa: "ناوبری امکانات همراه با نمونه رابط محصول، بخش یکپارچگی‌ها و آمار."
      }
    },
    {
      title: { en: "Pricing, FAQ & contact", fa: "پلن‌ها، سوالات متداول و تماس" },
      desc: {
        en: "Three plans with a recommended one, an expandable FAQ and a contact modal.",
        fa: "سه پلن همراه با پلن پیشنهادی، سوالات متداول قابل‌گسترش و مودال تماس."
      }
    },
    {
      title: { en: "Native RTL & Persian type", fa: "RTL واقعی و تایپوگرافی فارسی" },
      desc: {
        en: "Right-to-left layout and Vazirmatn typography from the first line of CSS, not patched in later.",
        fa: "چیدمان راست‌به‌چپ و فونت وزیرمتن از همان ابتدا، نه اضافه‌شده در آخر کار."
      }
    },
    {
      title: { en: "Mobile-first interactions", fa: "تعامل‌های موبایل‌محور" },
      desc: {
        en: "Horizontal scrolling and swipe-friendly sections on phones and tablets.",
        fa: "اسکرول افقی و بخش‌های مناسب کشیدن با انگشت روی موبایل و تبلت."
      }
    }
  ],
  tech: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "RTL / Persian", "Vercel"],
  palette: [
    { name: { en: "Gold", fa: "طلایی" }, hex: "#D9A83E" },
    { name: { en: "Blue", fa: "آبی" }, hex: "#2563EB" },
    { name: { en: "Emerald", fa: "زمردی" }, hex: "#10B981" },
    { name: { en: "Red", fa: "قرمز" }, hex: "#EF4444" }
  ]
};

export const uiCopy = {
  en: {
    available: "AVAILABLE FOR SELECT PROJECTS",
    explorer: "EXPLORER",
    folderName: "ah-nojabaiee-portfolio",
    openCmd: "Command Palette",
    openTerminal: "Terminal",
    heroKicker: "Front-end Developer · React & Next.js",
    heroSubtitle:
      "I craft fast, modern, and responsive web interfaces with React, Next.js, and Tailwind CSS — combining clean UI engineering, smooth motion, and technical SEO.",
    ctaProjects: "Explore Projects",
    ctaContact: "Get in Touch",
    ctaResumeEn: "Resume · English",
    ctaResumeFa: "Resume · Persian",
    resumeHint: "PDF",
    highlightsTitle: "Core Strengths",
    highlights: [
      { title: "Next.js & React", desc: "Real App Router architecture, clean components, zero bloat." },
      { title: "Technical SEO", desc: "Metadata, JSON-LD, crawlability, Search Console & Core Web Vitals." },
      { title: "Motion & Video Eye", desc: "Former video editor crafting purposeful, smooth web interactions." },
      { title: "Bilingual RTL/LTR", desc: "Native Persian & English UI engineering with crisp typography." }
    ],
    featuredTitle: "Featured Projects",
    viewFullCase: "All Projects & SEO Lab",
    aboutTitle: "About Me",
    aboutLead:
      "Computer Science undergraduate at Science and Research Branch (Tehran) who bridges front-end engineering, technical SEO, and visual storytelling.",
    aboutBio1:
      "At Kiasho, I started as a video editor — learning pacing, visual hierarchy, and how to keep people engaged in the first 3 seconds. Then I moved into Front-end Development and SEO for Vamgard, where I build real production pages with Next.js and manage organic search growth.",
    aboutBio2:
      "Most front-end developers treat SEO as an afterthought; most SEOs can't touch the React codebase. Working across both lets me ship interfaces that look sharp, load fast, and rank.",
    educationTitle: "Education & Credentials",
    education: [
      {
        title: "B.Sc. in Computer Science",
        org: "Islamic Azad University, Science & Research Branch (Tehran)",
        meta: "Oct 2023 — Present · GPA 17/20"
      },
      {
        title: "Comprehensive Front-end Engineering Certificate",
        org: "Parnian Institute",
        meta: "HTML, CSS, JavaScript, Bootstrap, Tailwind, React & Next.js (2024–2025)"
      }
    ],
    profileFileTitle: "profile.jpg",
    profileFileHint: "Click to inspect portrait",
    photoPlaceholderNote: "Photo slot ready — drop profile.jpeg into /public/images/",
    experienceTitle: "Career Git Log",
    experienceSub: "Real production history — from video editing to shipping Next.js & SEO on a live product.",
    projectsTitle: "Projects & Interactive SEO Lab",
    projectsSub: "A live product I work on, a full landing page I built end to end, and an interactive SEO lab running inside this portfolio.",
    problemLabel: "01 / Problem",
    actionLabel: "02 / What I Built",
    resultLabel: "03 / Outcome",
    gallerySlotTitle: "Interactive Vamgard Desktop Gallery",
    gallerySlotHint: "Add screenshots in lib/site-config.ts",
    stackTitle: "Interactive package.json",
    stackSub: "No fake 92% progress bars — click any dependency to see how I actually use it in production.",
    allFilter: "All",
    contactTitle: "Let's Build Something Fast & Findable",
    contactSub: "Open to front-end roles, Next.js + SEO collaborations, and freelance builds.",
    copyEmail: "Copy Email",
    copied: "Copied!",
    sendMsg: "Prepare Email",
    nameField: "Your Name",
    msgField: "Tell me about your project or role...",
    statusReady: "UTF-8 · Next.js 15 · SEO Ready"
  },
  fa: {
    available: "آماده همکاری در پروژه‌های منتخب",
    explorer: "فایل‌های پروژه",
    folderName: "ah-nojabaiee-portfolio",
    openCmd: "دستورات سریع",
    openTerminal: "ترمینال",
    heroKicker: "توسعه‌دهنده فرانت‌اند · React و Next.js",
    heroSubtitle:
      "رابط‌های کاربری مدرن، سریع و واکنش‌گرا با React، Next.js و Tailwind CSS می‌سازم؛ با تمرکز بر کیفیت کد، تجربه کاربری روان، موشن دقیق و اصول سئوی فنی.",
    ctaProjects: "مشاهده پروژه‌ها",
    ctaContact: "شروع همکاری",
    ctaResumeEn: "رزومه انگلیسی",
    ctaResumeFa: "رزومه فارسی",
    resumeHint: "PDF",
    highlightsTitle: "نقاط قوت اصلی",
    highlights: [
      { title: "Next.js و React", desc: "معماری واقعی App Router، کد تمیز و کامپوننت‌های مقیاس‌پذیر." },
      { title: "سئوی فنی و داخلی", desc: "متادیتا، JSON-LD، سرچ کنسول، معماری لینک و سرعت بارگذاری." },
      { title: "نگاه تدوینگری در وب", desc: "تجربه تدوین ویدیو برای ساخت انیمیشن‌های هدفمند و ریتم بصری دقیق." },
      { title: "طراحی دوزبانه RTL/LTR", desc: "تایپوگرافی استاندارد فارسی و انگلیسی با تجربه کاربری یکپارچه." }
    ],
    featuredTitle: "پروژه‌های شاخص",
    viewFullCase: "همه پروژه‌ها و آزمایشگاه سئو",
    aboutTitle: "درباره من",
    aboutLead:
      "دانشجوی کارشناسی علوم کامپیوتر (واحد علوم و تحقیقات تهران) که توسعه فرانت‌اند، سئوی فنی و داستان‌گویی بصری را کنار هم می‌گذارد.",
    aboutBio1:
      "در کیاشو کارم را به عنوان تدوینگر شروع کردم؛ جایی که ریتم بصری و حفظ توجه مخاطب را یاد گرفتم. بعد وارد تیم فنی و سئوی وب‌سایت وامگرد شدم و الان روی توسعه صفحات واقعی با Next.js و رشد ارگانیک سایت کار می‌کنم.",
    aboutBio2:
      "خیلی از فرانت‌اندکارها سئو را جدی نمی‌گیرند و خیلی از سئوکارها به کد React دسترسی ندارند. تسلط هم‌زمان روی هر دو باعث می‌شود محصولی بسازم که هم زیبا و سریع باشد و هم در گوگل رتبه بگیرد.",
    educationTitle: "تحصیلات و مدارک",
    education: [
      {
        title: "کارشناسی علوم کامپیوتر",
        org: "دانشگاه آزاد اسلامی، واحد علوم و تحقیقات تهران",
        meta: "مهر ۱۴۰۲ — اکنون · معدل ۱۷"
      },
      {
        title: "مدرک دوره جامع برنامه‌نویسی فرانت‌اند",
        org: "آموزشگاه پرنیان",
        meta: "HTML، CSS، JavaScript، Bootstrap، Tailwind، React و Next.js (۱۴۰۳–۱۴۰۴)"
      }
    ],
    profileFileTitle: "profile.jpg",
    profileFileHint: "برای نمایش تصویر کلیک کنید",
    photoPlaceholderNote: "جای عکس آماده است — فایل profile.jpeg را در /public/images/ بگذارید",
    experienceTitle: "تایم‌لاین شغلی (Git Log)",
    experienceSub: "مسیر واقعی تجربه کاری؛ از تدوین ویدیو تا توسعه Next.js و سئو در محصول واقعی.",
    projectsTitle: "پروژه‌ها و آزمایشگاه سئو",
    projectsSub: "یک محصول واقعی که رویش کار می‌کنم، یک لندینگ پیج کامل که از صفر ساخته‌ام و یک آزمایشگاه تعاملی سئو که مستقیم داخل همین پورتفولیو کار می‌کند.",
    problemLabel: "۰۱ / مسئله",
    actionLabel: "۰۲ / کاری که انجام دادم",
    resultLabel: "۰۳ / نتیجه",
    gallerySlotTitle: "گالری تعاملی اسکرین‌شات‌های وامگرد",
    gallerySlotHint: "اسکرین‌شات‌ها را در lib/site-config.ts اضافه کنید",
    stackTitle: "مهارت‌ها در قالب package.json",
    stackSub: "بدون نوارهای درصد ساختگی (۹۲٪!) — روی هر پکیج کلیک کنید تا کاربرد واقعی‌اش را ببینید.",
    allFilter: "همه",
    contactTitle: "بیایید یک محصول سریع و قابل‌دیده شدن بسازیم",
    contactSub: "آماده همکاری تمام‌وقت، پروژه‌ای یا مشاوره فرانت‌اند و سئوی فنی.",
    copyEmail: "کپی ایمیل",
    copied: "کپی شد!",
    sendMsg: "ارسال از طریق ایمیل",
    nameField: "نام شما",
    msgField: "درباره پروژه یا موقعیت شغلی بنویسید...",
    statusReady: "UTF-8 · Next.js 15 · آماده سئو"
  }
} as const;
