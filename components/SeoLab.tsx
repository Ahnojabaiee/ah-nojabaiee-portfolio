"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Globe2,
  RotateCcw,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wand2,
  XCircle
} from "lucide-react";
import { useApp } from "./Providers";

/* ──────────────────────────────────────────────────────────────────────────
   LIVE SEO LAB
   One lab, one score. Every rule has a weight (they add up to 100) and is graded
   smoothly: the further a value drifts outside its ideal range, the more points it
   costs. The breakdown always shows what each rule is worth and how many points
   you would win back by fixing it.
   ────────────────────────────────────────────────────────────────────────── */

const WARN = "#f59e0b";
const BAD = "#f43f5e";
const YEAR = "1405";

const INTENT_TOKENS = ["لیست", "فروشگاه", "راهنما", "شرایط", "مقایسه", "ثبت‌نام", "سقف", "جدول"];

/** "۱۴۰۵" / "١٤٠٥" -> "1405" so digits typed in any script are compared fairly */
const normDigits = (s: string) =>
  s
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));

/** 1 inside [min,max]; falls linearly to 0 at `floor` (below) or `ceil` (above). */
function band(v: number, min: number, max: number, floor: number, ceil: number) {
  if (v >= min && v <= max) return 1;
  if (v < min) return Math.max(0, (v - floor) / (min - floor));
  return Math.max(0, 1 - (v - max) / (ceil - max));
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

type Status = "ok" | "warn" | "bad";
const statusOf = (ratio: number): Status => (ratio >= 0.999 ? "ok" : ratio >= 0.6 ? "warn" : "bad");
const statusColor = (s: Status) => (s === "ok" ? "var(--accent)" : s === "warn" ? WARN : BAD);

interface Rule {
  id: string;
  group: "snippet" | "url" | "content" | "structure";
  weight: number;
  ratio: number;
  name: string;
  detail: string;
  tip: string;
}

const STRONG = {
  query: "شرایط وام بانکی ۱۴۰۵",
  title: "راهنمای شرایط و سقف وام بانکی ۱۴۰۵ | مقایسه کامل در وامگرد",
  slug: "bank-loan-1405",
  desc: "شرایط دریافت، سقف تسهیلات، نرخ سود و مدارک لازم برای وام‌های بانکی سال ۱۴۰۵ را با جدول مقایسه و راهنمای گام‌به‌گام در وامگرد ببینید.",
  summary: "در این راهنما سقف وام‌های بانکی ۱۴۰۵، شرایط ضامن و مراحل ثبت‌نام را با عدد و جدول مقایسه بررسی می‌کنیم.",
  words: "1450",
  faq: "5",
  years: "4",
  amounts: "22",
  h2: "35",
  toggles: { table: true, number100: true, noBoiler: true, warning: true, scenario: true }
};

const WEAK = {
  query: "شرایط وام بانکی ۱۴۰۵",
  title: "وام",
  slug: "Loan Page_1",
  desc: "وام بانکی",
  summary: "راهنما",
  words: "180",
  faq: "0",
  years: "0",
  amounts: "3",
  h2: "0",
  toggles: { table: false, number100: false, noBoiler: false, warning: false, scenario: false }
};

type Toggles = typeof STRONG.toggles;

export function SeoLab() {
  const { lang } = useApp();
  const fa = lang === "fa";
  const tr = (en: string, faText: string) => (fa ? faText : en);
  const locale = fa ? "fa-IR" : "en-US";
  const n = (v: number, d = 0) => v.toLocaleString(locale, { maximumFractionDigits: d });

  const [query, setQuery] = useState(STRONG.query);
  const [title, setTitle] = useState(STRONG.title);
  const [slug, setSlug] = useState(STRONG.slug);
  const [desc, setDesc] = useState(STRONG.desc);
  const [summary, setSummary] = useState(STRONG.summary);
  const [words, setWords] = useState(STRONG.words);
  const [faq, setFaq] = useState(STRONG.faq);
  const [years, setYears] = useState(STRONG.years);
  const [amounts, setAmounts] = useState(STRONG.amounts);
  const [h2, setH2] = useState(STRONG.h2);
  const [toggles, setToggles] = useState<Toggles>(STRONG.toggles);

  const load = (p: typeof STRONG) => {
    setQuery(p.query);
    setTitle(p.title);
    setSlug(p.slug);
    setDesc(p.desc);
    setSummary(p.summary);
    setWords(p.words);
    setFaq(p.faq);
    setYears(p.years);
    setAmounts(p.amounts);
    setH2(p.h2);
    setToggles(p.toggles);
  };

  /* ── derived values ─────────────────────────────────────────────── */
  const tLen = title.trim().length;
  const dLen = desc.trim().length;
  const sLen = slug.trim().length;
  const sumLen = summary.trim().length;
  const wordsN = Math.max(0, Number(words) || 0);
  const faqN = Math.max(0, Number(faq) || 0);
  const yearsN = Math.max(0, Number(years) || 0);
  const amountsN = Math.max(0, Number(amounts) || 0);
  const h2N = Math.min(100, Math.max(0, Number(h2) || 0));

  const rules: Rule[] = useMemo(() => {
    const qTokens = normDigits(query)
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 1);
    const titleNorm = normDigits(title);
    const overlap = qTokens.length ? qTokens.filter((w) => titleNorm.includes(w)).length / qTokens.length : 0;
    const hasYear = titleNorm.includes(YEAR);
    const hasIntent = INTENT_TOKENS.some((tk) => title.includes(tk));
    const slugFormatOk = /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.trim());

    const tRatio = band(tLen, 30, 60, 10, 90);
    const dRatio = band(dLen, 120, 160, 50, 230);
    const wRatio = band(wordsN, 750, 3500, 200, 6000);
    const slugLenRatio = band(sLen, 3, 60, 0, 100);

    const list: Rule[] = [
      {
        id: "title-len",
        group: "snippet",
        weight: 14,
        ratio: tRatio,
        name: tr("Title length", "طول عنوان صفحه"),
        detail: tr(`${n(tLen)} chars · ideal 30–60`, `${n(tLen)} نویسه · بازه مناسب ۳۰ تا ۶۰`),
        tip:
          tLen < 30
            ? tr(`Add ${n(30 - tLen)}+ chars: say what the page offers.`, `حداقل ${n(30 - tLen)} نویسه اضافه کنید و بگویید صفحه چه چیزی ارائه می‌دهد.`)
            : tr(`Cut ${n(tLen - 60)} chars: Google will truncate it.`, `${n(tLen - 60)} نویسه کم کنید؛ گوگل بقیه را می‌برد.`)
      },
      {
        id: "desc-len",
        group: "snippet",
        weight: 12,
        ratio: dRatio,
        name: tr("Meta description length", "طول متا دسکریپشن"),
        detail: tr(`${n(dLen)} chars · ideal 120–160`, `${n(dLen)} نویسه · بازه مناسب ۱۲۰ تا ۱۶۰`),
        tip:
          dLen < 120
            ? tr(`Write ${n(120 - dLen)}+ more chars to earn the click.`, `حداقل ${n(120 - dLen)} نویسه بیشتر بنویسید تا کلیک بگیرید.`)
            : tr(`Trim ${n(dLen - 160)} chars to avoid the “…” cut.`, `${n(dLen - 160)} نویسه کم کنید تا با «…» بریده نشود.`)
      },
      {
        id: "overlap",
        group: "snippet",
        weight: 12,
        ratio: clamp01(overlap / 0.8),
        name: tr("Title matches the query", "هم‌پوشانی عنوان با کوئری"),
        detail: tr(`overlap ${n(overlap, 2)} · target ≥ 0.8`, `هم‌پوشانی ${n(overlap, 2)} · هدف حداقل ۰٫۸`),
        tip: tr("Put the words people actually search for inside the title.", "کلمات اصلی کوئری را داخل عنوان بیاورید.")
      },
      {
        id: "year",
        group: "snippet",
        weight: 5,
        ratio: hasYear ? 1 : 0,
        name: tr("Year in the title", "سال ۱۴۰۵ در عنوان"),
        detail: hasYear ? tr("found", "وجود دارد") : tr("missing", "وجود ندارد"),
        tip: tr("Searchers prefer fresh content: add the year to the title.", "کاربر محتوای تازه را ترجیح می‌دهد؛ سال را به عنوان اضافه کنید.")
      },
      {
        id: "intent",
        group: "snippet",
        weight: 5,
        ratio: hasIntent ? 1 : 0,
        name: tr("Intent word in the title", "کلمه نیت در عنوان"),
        detail: tr("guide / terms / compare / list …", "راهنما / شرایط / مقایسه / لیست …"),
        tip: tr("Add a word that shows intent, e.g. «راهنما» or «مقایسه».", "یک کلمه‌ی نیت مثل «راهنما» یا «مقایسه» اضافه کنید.")
      },
      {
        id: "slug",
        group: "url",
        weight: 6,
        ratio: ((slugFormatOk ? 1 : 0) * 3 + slugLenRatio * 3) / 6,
        name: tr("Clean URL slug", "اسلاگ تمیز"),
        detail: slugFormatOk
          ? tr(`${n(sLen)} chars · lowercase-with-hyphens ✓`, `${n(sLen)} نویسه · حروف کوچک و خط‌تیره ✓`)
          : tr(`${n(sLen)} chars · not clean`, `${n(sLen)} نویسه · قالب نامناسب`),
        tip: tr("Use lowercase letters, digits and single hyphens. No spaces or underscores.", "فقط حروف کوچک، عدد و خط‌تیره؛ بدون فاصله و زیرخط.")
      },
      {
        id: "words",
        group: "content",
        weight: 10,
        ratio: wRatio,
        name: tr("Guide length", "طول راهنما"),
        detail: tr(`${n(wordsN)} words · ideal 750–3,500`, `${n(wordsN)} کلمه · بازه مناسب ۷۵۰ تا ۳٬۵۰۰`),
        tip:
          wordsN < 750
            ? tr(`Add about ${n(750 - wordsN)} words of real substance.`, `حدود ${n(750 - wordsN)} کلمه محتوای واقعی اضافه کنید.`)
            : tr("Too long for one page: split it into two guides.", "برای یک صفحه زیاد است؛ آن را به دو راهنما تقسیم کنید.")
      },
      {
        id: "amounts",
        group: "content",
        weight: 6,
        ratio: clamp01(amountsN / 19),
        name: tr("Amounts & limits mentioned", "اشاره به مبلغ و سقف"),
        detail: tr(`${n(amountsN)} times · target ≥ 19`, `${n(amountsN)} بار · هدف حداقل ۱۹`),
        tip: tr(`Mention concrete amounts ${n(Math.max(0, 19 - amountsN))} more times.`, `${n(Math.max(0, 19 - amountsN))} بار دیگر مبلغ و سقف مشخص ذکر کنید.`)
      },
      {
        id: "years",
        group: "content",
        weight: 4,
        ratio: clamp01(yearsN / 3),
        name: tr("Year repeated in the body", "تکرار سال در بدنه"),
        detail: tr(`${n(yearsN)} times · target ≥ 3`, `${n(yearsN)} بار · هدف حداقل ۳`),
        tip: tr("Mention the year at least 3 times in the text.", "سال را حداقل ۳ بار در متن بیاورید.")
      },
      {
        id: "h2",
        group: "content",
        weight: 6,
        ratio: clamp01(h2N / 30),
        name: tr("Question-style H2 headings", "تیترهای H2 سوالی"),
        detail: tr(`${n(h2N)}% · target ≥ 30%`, `${n(h2N)}٪ · هدف حداقل ۳۰٪`),
        tip: tr("Turn more H2s into the questions people ask.", "چند H2 دیگر را به سوالی که کاربران می‌پرسند تبدیل کنید.")
      },
      {
        id: "faq",
        group: "content",
        weight: 6,
        ratio: clamp01(faqN / 4),
        name: tr("FAQ with real answers", "سوالات متداول با پاسخ واقعی"),
        detail: tr(`${n(faqN)} questions · target ≥ 4`, `${n(faqN)} سوال · هدف حداقل ۴`),
        tip: tr(`Add ${n(Math.max(0, 4 - faqN))} more answered questions.`, `${n(Math.max(0, 4 - faqN))} سوال پاسخ‌داده‌شده‌ی دیگر اضافه کنید.`)
      },
      {
        id: "summary",
        group: "content",
        weight: 4,
        ratio: clamp01(sumLen / 40),
        name: tr("Page summary", "خلاصه صفحه"),
        detail: tr(`${n(sumLen)} chars · target ≥ 40`, `${n(sumLen)} نویسه · هدف حداقل ۴۰`),
        tip: tr(`Write ${n(Math.max(0, 40 - sumLen))}+ more chars in the summary.`, `خلاصه را ${n(Math.max(0, 40 - sumLen))} نویسه بلندتر کنید.`)
      },
      {
        id: "table",
        group: "structure",
        weight: 2,
        ratio: toggles.table ? 1 : 0,
        name: tr("Decision / spec table", "جدول تصمیم یا مشخصات"),
        detail: toggles.table ? tr("included", "دارد") : tr("missing", "ندارد"),
        tip: tr("A comparison table is what skimmers and featured snippets love.", "جدول مقایسه همان چیزی است که کاربر و اسنیپت ویژه دوست دارد.")
      },
      {
        id: "number100",
        group: "structure",
        weight: 2,
        ratio: toggles.number100 ? 1 : 0,
        name: tr("A number in the first 100 words", "عدد در ۱۰۰ کلمه اول"),
        detail: toggles.number100 ? tr("included", "دارد") : tr("missing", "ندارد"),
        tip: tr("Open with a concrete figure, not a vague intro.", "با یک عدد مشخص شروع کنید، نه مقدمه کلی.")
      },
      {
        id: "noBoiler",
        group: "structure",
        weight: 2,
        ratio: toggles.noBoiler ? 1 : 0,
        name: tr("No dry news-style opening", "بدون شروع خبری خشک"),
        detail: toggles.noBoiler ? tr("direct opening", "شروع مستقیم") : tr("boilerplate", "مقدمه کلیشه‌ای"),
        tip: tr("Cut the boilerplate: answer the question in the first lines.", "مقدمه کلیشه‌ای را حذف کنید و در همان خطوط اول پاسخ بدهید.")
      },
      {
        id: "warning",
        group: "structure",
        weight: 2,
        ratio: toggles.warning ? 1 : 0,
        name: tr("A warning block", "بلوک هشدار"),
        detail: toggles.warning ? tr("included", "دارد") : tr("missing", "ندارد"),
        tip: tr("Add a short warning box about the risk readers overlook.", "یک کادر هشدار درباره‌ی نکته‌ای که معمولاً نادیده گرفته می‌شود اضافه کنید.")
      },
      {
        id: "scenario",
        group: "structure",
        weight: 2,
        ratio: toggles.scenario ? 1 : 0,
        name: tr("A real scenario / example", "سناریو یا مثال واقعی"),
        detail: toggles.scenario ? tr("included", "دارد") : tr("missing", "ندارد"),
        tip: tr("Walk through one realistic example with real numbers.", "یک مثال واقعی را با عدد و رقم قدم‌به‌قدم توضیح بدهید.")
      }
    ];
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, title, slug, tLen, dLen, sLen, sumLen, wordsN, faqN, yearsN, amountsN, h2N, toggles, lang]);

  const earned = rules.reduce((a, r) => a + r.weight * r.ratio, 0);
  const score = Math.round(earned);
  const lost = 100 - score;
  const grade: Status = score >= 85 ? "ok" : score >= 60 ? "warn" : "bad";
  const gradeLabel =
    score >= 90
      ? tr("Excellent", "عالی")
      : score >= 75
        ? tr("Good", "خوب")
        : score >= 55
          ? tr("Needs work", "نیازمند بهبود")
          : tr("Poor", "ضعیف");

  const topWins = [...rules]
    .map((r) => ({ r, gain: r.weight * (1 - r.ratio) }))
    .filter((x) => x.gain >= 0.5)
    .sort((a, b) => b.gain - a.gain)
    .slice(0, 3);

  /* visible feedback whenever the score moves */
  const prev = useRef(score);
  const [delta, setDelta] = useState<{ v: number; key: number } | null>(null);
  useEffect(() => {
    const d = score - prev.current;
    prev.current = score;
    if (d === 0) return;
    const key = Date.now();
    setDelta({ v: d, key });
    const id = setTimeout(() => setDelta((cur) => (cur && cur.key === key ? null : cur)), 1600);
    return () => clearTimeout(id);
  }, [score]);

  const groups: { id: Rule["group"]; label: string }[] = [
    { id: "snippet", label: tr("Search snippet", "نمایش در نتایج گوگل") },
    { id: "url", label: tr("URL", "آدرس صفحه") },
    { id: "content", label: tr("Content signals", "سیگنال‌های محتوا") },
    { id: "structure", label: tr("Page structure", "ساختار صفحه") }
  ];

  /* Google-like truncation for the preview */
  const cut = (text: string, max: number) => (text.length > max ? text.slice(0, max).trimEnd() + "…" : text);
  const titleShown = cut(title.trim(), 60) || tr("Your page title appears here", "عنوان صفحه شما اینجا نمایش داده می‌شود");
  const descShown = cut(desc.trim(), 160) || tr("Your meta description appears here.", "متا دسکریپشن شما اینجا نمایش داده می‌شود.");
  const titleTail = tLen > 60 ? title.trim().slice(60) : "";
  const descTail = dLen > 160 ? desc.trim().slice(160) : "";
  const urlShown = `vamgard.org › ${slug.trim() || "…"}`;

  return (
    <div className="space-y-5">
      {/* Mobile sticky mini-score, so the effect of every keystroke stays visible */}
      <div
        className="sticky top-[4.25rem] z-20 flex items-center gap-3 rounded-xl border border-line bg-panel/95 px-3.5 py-2 shadow-lg backdrop-blur lg:hidden"
        aria-live="polite"
      >
        <span className="text-xs font-medium text-muted">{tr("SEO score", "امتیاز سئو")}</span>
        <span className="text-xl font-extrabold tabular-nums" style={{ color: statusColor(grade) }}>
          {n(score)}
        </span>
        <span className="text-xs text-muted">/ {n(100)}</span>
        <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full transition-[width] duration-500"
            style={{ width: `${score}%`, background: statusColor(grade) }}
          />
        </div>
        {delta && <DeltaChip v={delta.v} n={n} />}
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* ───────── Inputs ───────── */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <Panel title={tr("1 · Search snippet", "۱ · نمایش در نتایج گوگل")} hint={tr("Title, URL and description", "عنوان، آدرس و توضیحات")}>
            <Field label={tr("Target query", "کوئری هدف")}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                dir="auto"
                className="lab-input"
                placeholder={tr("What people search for", "کاربر چه چیزی جست‌وجو می‌کند")}
              />
            </Field>

            <Field
              label={tr("Page title", "عنوان صفحه (Title)")}
              right={<Count value={tLen} min={30} max={60} floor={10} ceil={90} n={n} fa={fa} />}
            >
              <input value={title} onChange={(e) => setTitle(e.target.value)} dir="auto" className="lab-input" />
              <RangeMeter value={tLen} min={30} max={60} floor={10} ceil={90} n={n} tr={tr} unit={tr("chars", "نویسه")} />
            </Field>

            <Field
              label={tr("URL slug", "اسلاگ (Slug)")}
              right={<Count value={sLen} min={3} max={60} floor={0} ceil={100} n={n} fa={fa} />}
            >
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                dir="ltr"
                spellCheck={false}
                className="lab-input font-mono !text-start"
              />
            </Field>

            <Field
              label={tr("Meta description", "متا دسکریپشن")}
              right={<Count value={dLen} min={120} max={160} floor={50} ceil={230} n={n} fa={fa} />}
            >
              <textarea value={desc} onChange={(e) => setDesc(e.target.value)} dir="auto" rows={3} className="lab-input resize-y" />
              <RangeMeter value={dLen} min={120} max={160} floor={50} ceil={230} n={n} tr={tr} unit={tr("chars", "نویسه")} />
            </Field>
          </Panel>

          <Panel title={tr("2 · Content signals", "۲ · سیگنال‌های محتوا")} hint={tr("Numbers from your article", "عددهای مقاله شما")}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <NumField label={tr("Word count", "تعداد کلمات")} value={words} set={setWords} hint={tr("750–3,500", "۷۵۰ تا ۳٬۵۰۰")} />
              <NumField label={tr("FAQ answers", "تعداد FAQ")} value={faq} set={setFaq} hint={tr("≥ 4", "حداقل ۴")} />
              <NumField label={tr("“1405” in body", "تکرار ۱۴۰۵ در بدنه")} value={years} set={setYears} hint={tr("≥ 3", "حداقل ۳")} />
              <NumField label={tr("Amounts / limits", "اشاره به مبلغ و سقف")} value={amounts} set={setAmounts} hint={tr("≥ 19", "حداقل ۱۹")} />
              <NumField label={tr("Question H2 %", "درصد H2 سوالی")} value={h2} set={setH2} hint={tr("≥ 30%", "حداقل ۳۰٪")} max={100} />
            </div>

            <Field label={tr("Page summary", "خلاصه صفحه")} right={<Count value={sumLen} min={40} max={400} floor={0} ceil={500} n={n} fa={fa} />}>
              <textarea value={summary} onChange={(e) => setSummary(e.target.value)} dir="auto" rows={2} className="lab-input resize-y" />
            </Field>

            <div>
              <p className="mb-2 text-xs font-medium text-muted">{tr("Page structure (+2 points each)", "ساختار صفحه (هرکدام ۲ امتیاز)")}</p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["table", tr("Decision table", "جدول تصمیم")],
                    ["number100", tr("Number in first 100 words", "عدد در ۱۰۰ کلمه اول")],
                    ["noBoiler", tr("Direct opening", "شروع مستقیم")],
                    ["warning", tr("Warning block", "بلوک هشدار")],
                    ["scenario", tr("Real scenario", "سناریوی واقعی")]
                  ] as [keyof Toggles, string][]
                ).map(([key, label]) => {
                  const on = toggles[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setToggles((t) => ({ ...t, [key]: !t[key] }))}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                        on ? "border-accent/60 bg-accent/12 text-accent" : "border-line bg-bg text-muted hover:border-accent/40 hover:text-ink"
                      }`}
                    >
                      {on ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Panel>
        </div>

        {/* ───────── Score + preview ───────── */}
        <div className="min-w-0 space-y-5 lg:sticky lg:top-20 lg:col-span-5 lg:self-start">
          <div
            className="rounded-2xl border bg-panel p-5 transition-[border-color,box-shadow] duration-500"
            style={{
              borderColor: delta ? (delta.v < 0 ? BAD : "var(--accent)") : "var(--line)",
              boxShadow: delta ? `0 0 0 3px ${delta.v < 0 ? "rgba(244,63,94,.18)" : "rgba(var(--accent-rgb)/.18)"}` : "none"
            }}
          >
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <ScoreDial score={score} color={statusColor(grade)} label={n(score)} shake={delta !== null && delta.v < 0} key={delta && delta.v < 0 ? delta.key : "steady"} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-muted">{tr("SEO score", "امتیاز سئو")}</p>
                <p className="text-2xl font-extrabold leading-tight" style={{ color: statusColor(grade) }}>
                  {gradeLabel}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {lost > 0
                    ? tr(`${n(lost)} points still on the table`, `${n(lost)} امتیاز هنوز قابل‌کسب است`)
                    : tr("Every rule satisfied", "همه قوانین رعایت شده")}
                </p>
                <div className="mt-2 h-6">{delta && <DeltaChip v={delta.v} n={n} />}</div>
              </div>
            </div>

            {topWins.length > 0 && (
              <div className="mt-4 border-t border-line pt-4">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-ink">
                  <Sparkles size={13} className="text-accent" />
                  {tr("Biggest wins available", "بیشترین امتیازِ قابل‌کسب")}
                </p>
                <ul className="space-y-1.5">
                  {topWins.map(({ r, gain }) => (
                    <li key={r.id} className="flex items-center justify-between gap-3 text-xs">
                      <span className="min-w-0 text-muted">{r.name}</span>
                      <span className="shrink-0 rounded-md bg-accent/12 px-1.5 py-0.5 font-mono font-semibold text-accent">+{n(Math.round(gain * 10) / 10, 1)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
              <PresetBtn onClick={() => load(STRONG)} icon={<Wand2 size={13} />} label={tr("Load strong example", "نمونه قوی")} />
              <PresetBtn onClick={() => load(WEAK)} icon={<TrendingDown size={13} />} label={tr("Load weak example", "نمونه ضعیف")} />
              <PresetBtn onClick={() => load(STRONG)} icon={<RotateCcw size={13} />} label={tr("Reset", "بازنشانی")} />
            </div>
          </div>

          {/* Google-style preview with real truncation */}
          <div className="rounded-2xl border border-line bg-panel p-5">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-ink">
              <Globe2 size={14} className="text-accent" />
              {tr("How Google will likely show it", "گوگل احتمالاً این‌طور نشان می‌دهد")}
            </p>
            <div className="min-w-0 rounded-xl border border-line bg-bg p-4" dir="rtl">
              <p dir="ltr" className="truncate text-start font-mono text-[11px] text-muted">
                {urlShown}
              </p>
              <p className="mt-1 text-base font-bold leading-snug text-accent2 [overflow-wrap:anywhere] sm:text-lg">{titleShown}</p>
              <p className="mt-1.5 text-sm leading-7 text-muted [overflow-wrap:anywhere]">{descShown}</p>
            </div>
            {(titleTail || descTail) && (
              <p className="mt-3 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs leading-6 text-rose-400">
                <AlertTriangle size={13} className="me-1.5 inline -translate-y-px" />
                {tr("Cut off by Google: ", "این بخش را گوگل می‌برد: ")}
                <span dir="auto" className="font-medium">
                  «{titleTail ? titleTail.trim() : descTail.trim()}»
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ───────── Rule breakdown ───────── */}
      <div className="rounded-2xl border border-line bg-panel p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-ink">{tr("Score breakdown", "جزئیات امتیاز")}</h3>
            <p className="mt-1 max-w-2xl text-xs leading-6 text-muted">
              {tr(
                "Each rule is worth a fixed number of points out of 100. Values inside the ideal range earn everything; the further you drift, the more it costs.",
                "هر قانون از ۱۰۰ امتیاز، سهم مشخصی دارد. مقدار داخل بازه‌ی مناسب کل امتیاز را می‌گیرد و هرچه از آن دورتر شوید، امتیاز بیشتری از دست می‌دهید."
              )}
            </p>
          </div>
          <p className="font-mono text-sm font-bold" style={{ color: statusColor(grade) }}>
            {n(Math.round(earned * 10) / 10, 1)} / {n(100)}
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          {groups.map((g) => {
            const list = rules.filter((r) => r.group === g.id);
            const gMax = list.reduce((a, r) => a + r.weight, 0);
            const gGot = list.reduce((a, r) => a + r.weight * r.ratio, 0);
            return (
              <section key={g.id} className="min-w-0">
                <div className="mb-2 flex items-center justify-between gap-3 border-b border-line pb-2">
                  <h4 className="text-xs font-bold text-ink">{g.label}</h4>
                  <span className="font-mono text-[11px] text-muted">
                    {n(Math.round(gGot * 10) / 10, 1)} / {n(gMax)}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {list.map((r) => {
                    const st = statusOf(r.ratio);
                    const got = r.weight * r.ratio;
                    return (
                      <li key={r.id} className="min-w-0">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 shrink-0" style={{ color: statusColor(st) }}>
                            {st === "ok" ? <CheckCircle2 size={15} /> : st === "warn" ? <AlertTriangle size={15} /> : <XCircle size={15} />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-3">
                              <p className="min-w-0 text-[13px] font-medium text-ink">{r.name}</p>
                              <p className="shrink-0 font-mono text-[11px] tabular-nums" style={{ color: statusColor(st) }}>
                                {n(Math.round(got * 10) / 10, 1)}/{n(r.weight)}
                              </p>
                            </div>
                            <p className="mt-0.5 text-[11px] leading-5 text-muted">{r.detail}</p>
                            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                              <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${r.ratio * 100}%`, background: statusColor(st) }} />
                            </div>
                            {st !== "ok" && (
                              <p className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-5" style={{ color: statusColor(st) }}>
                                <TrendingUp size={12} className="mt-1 shrink-0" />
                                <span>
                                  <span className="font-semibold">+{n(Math.round((r.weight - got) * 10) / 10, 1)}</span> · {r.tip}
                                </span>
                              </p>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── small UI pieces ─────────────────────────── */

function Panel({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-panel p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="text-base font-bold text-ink">{title}</h3>
        <span className="text-xs text-muted">{hint}</span>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, right, children }: { label: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label className="text-xs font-medium text-muted">{label}</label>
        {right}
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function NumField({ label, value, set, hint, max }: { label: string; value: string; set: (v: string) => void; hint: string; max?: number }) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block truncate text-xs font-medium text-muted" title={label}>
        {label}
      </label>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={max}
        value={value}
        onChange={(e) => set(e.target.value)}
        dir="ltr"
        className="lab-input font-mono !text-start"
      />
      <p className="mt-1 text-[11px] text-muted">{hint}</p>
    </div>
  );
}

function Count({ value, min, max, floor, ceil, n, fa }: { value: number; min: number; max: number; floor: number; ceil: number; n: (v: number) => string; fa: boolean }) {
  const st = statusOf(band(value, min, max, floor, ceil));
  return (
    <span className="shrink-0 font-mono text-xs font-semibold tabular-nums" style={{ color: statusColor(st) }}>
      {n(value)}
      <span className="font-normal text-muted"> / {n(max)}</span>
    </span>
  );
}

/** Track with the ideal zone highlighted and a marker that turns amber / red as you drift away. */
function RangeMeter({
  value,
  min,
  max,
  floor,
  ceil,
  n,
  tr,
  unit
}: {
  value: number;
  min: number;
  max: number;
  floor: number;
  ceil: number;
  n: (v: number) => string;
  tr: (en: string, fa: string) => string;
  unit: string;
}) {
  const scaleMax = ceil;
  const pct = (v: number) => `${Math.min(100, Math.max(0, (v / scaleMax) * 100))}%`;
  const ratio = band(value, min, max, floor, ceil);
  const st = statusOf(ratio);
  const color = statusColor(st);
  const msg =
    value < min
      ? tr(`${n(min - value)} ${unit} too short`, `${n(min - value)} ${unit} کوتاه‌تر از حد مناسب`)
      : value > max
        ? tr(`${n(value - max)} ${unit} too long`, `${n(value - max)} ${unit} بلندتر از حد مناسب`)
        : tr("Perfect length", "طول عالی");
  return (
    <div dir="ltr">
      <div className="relative h-2 rounded-full bg-line">
        <div className="absolute inset-y-0 rounded-full bg-accent/25" style={{ left: pct(min), width: `${((max - min) / scaleMax) * 100}%` }} />
        <div className="absolute inset-y-0 left-0 rounded-full transition-[width,background] duration-300" style={{ width: pct(value), background: color, opacity: 0.85 }} />
        <span
          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bg transition-[left,background] duration-300"
          style={{ left: pct(value), background: color }}
        />
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-3 text-[11px]">
        <span className="font-semibold" style={{ color }} dir="auto">
          {msg}
        </span>
        <span className="font-mono text-muted">
          {n(min)}–{n(max)}
        </span>
      </div>
    </div>
  );
}

function ScoreDial({ score, color, label, shake }: { score: number; color: string; label: string; shake: boolean }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className={`h-28 w-28 sm:h-32 sm:w-32 ${shake ? "lab-shake" : ""}`} role="img" aria-label={`SEO score ${score} / 100`}>
      <circle cx="60" cy="60" r={r} fill="none" stroke="var(--line)" strokeWidth="10" />
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - score / 100)}
        transform="rotate(-90 60 60)"
        style={{ transition: "stroke-dashoffset .6s cubic-bezier(.22,1,.36,1), stroke .3s" }}
      />
      <text x="60" y="62" textAnchor="middle" fontSize="34" fontWeight="800" fill="var(--text)" style={{ fontFamily: "inherit" }}>
        {label}
      </text>
      <text x="60" y="82" textAnchor="middle" fontSize="11" fill="var(--muted)" style={{ fontFamily: "inherit" }}>
        / 100
      </text>
    </svg>
  );
}

function DeltaChip({ v, n }: { v: number; n: (x: number) => string }) {
  const up = v > 0;
  return (
    <span
      className="lab-pop inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-xs font-bold"
      style={{
        color: up ? "var(--accent)" : BAD,
        background: up ? "rgb(var(--accent-rgb) / .14)" : "rgba(244,63,94,.14)"
      }}
    >
      {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
      {up ? "+" : "−"}
      {n(Math.abs(v))}
    </span>
  );
}

function PresetBtn({ onClick, icon, label }: { onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
