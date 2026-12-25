"use client";

import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { TrendingUp, Gauge, Users, MousePointerClick } from "lucide-react";
import { vamgardCaseStudy, vamgardStats } from "@/lib/content";
import { useApp } from "./Providers";

/**
 * Monthly visits in thousands, read from the Vamgard analytics dashboard (non-bot visits).
 * Values come from the monthly chart (marker positions calibrated against the 163,067 / 155,645 tooltip),
 * so they are rounded to the nearest thousand. The last month is partial (until 18 Dec 2026).
 */
const roundedTrend = [
  { label: "05/26", visits: 0, unique: 0 },
  { label: "06/26", visits: 10, unique: 9 },
  { label: "07/26", visits: 83, unique: 78 },
  { label: "08/26", visits: 105, unique: 99 },
  { label: "09/26", visits: 52, unique: 48 },
  { label: "10/26", visits: 43, unique: 40 },
  { label: "11/26", visits: 163, unique: 156 },
  { label: "12/26*", visits: 154, unique: 142 }
];

/** Line that "draws itself" the first time it scrolls into view (plain SVG, no animation-library typings needed). */
function DrawLine({
  points,
  stroke,
  width,
  delay = 0,
  reduced
}: {
  points: string;
  stroke: string;
  width: number;
  delay?: number;
  reduced: boolean | null;
}) {
  const ref = useRef<SVGPolylineElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const show = Boolean(reduced) || inView;
  return (
    <polyline
      ref={ref}
      pathLength={1}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      points={points}
      style={{
        strokeDasharray: 1,
        strokeDashoffset: show ? 0 : 1,
        transition: reduced ? "none" : `stroke-dashoffset 1.1s ease-out ${delay}s`
      }}
    />
  );
}

const WIDTH = 560;
const HEIGHT = 200;
const PAD_L = 38;
const PAD_R = 22;
const PAD_T = 22;
const PAD_B = 28;
const MAX_VAL = 170;
const GRID = [0, 50, 100, 150];
const CHART_FONT = "var(--font-geist-mono), var(--font-vazirmatn), monospace";

export function SeoGrowthChart() {
  const { lang } = useApp();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const isFa = lang === "fa";

  const innerW = WIDTH - PAD_L - PAD_R;
  const innerH = HEIGHT - PAD_T - PAD_B;
  const step = innerW / (roundedTrend.length - 1);
  const xAt = (i: number) => PAD_L + i * step;
  const yAt = (v: number) => PAD_T + innerH - (v / MAX_VAL) * innerH;

  const pointsVisits = roundedTrend.map((d, i) => `${xAt(i)},${yAt(d.visits)}`).join(" ");
  const pointsUnique = roundedTrend.map((d, i) => `${xAt(i)},${yAt(d.unique)}`).join(" ");
  const areaPoints = `${xAt(0)},${yAt(0)} ${pointsVisits} ${xAt(roundedTrend.length - 1)},${yAt(0)}`;

  const fmt = (n: number) => (isFa ? n.toLocaleString("fa-IR") : n.toLocaleString("en-US"));
  const unitK = isFa ? "هزار" : "K";

  const activePoint = active !== null ? roundedTrend[active] : null;
  const tipW = 150;
  const tipH = 58;
  const tipX =
    active !== null ? Math.min(Math.max(xAt(active) - tipW / 2, 4), WIDTH - tipW - 4) : 0;
  const tipY =
    active !== null && activePoint
      ? Math.max(yAt(activePoint.visits) - tipH - 12, 2)
      : 0;

  const stats = [
    {
      icon: TrendingUp,
      color: "text-accent",
      title: isFa ? "بازدید کل تا امروز" : "Total Visits (2026)",
      value: vamgardStats.totalVisits,
      valueColor: "text-accent",
      note: isFa ? "رشد از صفر تا بیش از نیم میلیون" : "From 0 to half a million+"
    },
    {
      icon: TrendingUp,
      color: "text-accent2",
      title: isFa ? "۳۰ روز اخیر" : "Last 30 Days",
      value: vamgardStats.monthlyRunRate,
      valueColor: "text-accent2",
      note: isFa
        ? `اوج ماه تقویمی ${vamgardStats.peakMonth} هزار (نوامبر)`
        : `Best calendar month ${vamgardStats.peakMonth} (Nov)`
    },
    {
      icon: Users,
      color: "text-accent3",
      title: isFa ? "کاربران تأییدشده" : "Verified Users",
      value: vamgardStats.verifiedUsers,
      valueColor: "text-accent3",
      note: isFa ? `هفتگی ${vamgardStats.weeklyVisits} بازدید` : `${vamgardStats.weeklyVisits} visits / week`
    },
    {
      icon: MousePointerClick,
      color: "text-accent",
      title: isFa ? "نرخ کلیک CTA" : "Credit CTA CTR",
      value: vamgardStats.ctr,
      valueColor: "text-ink",
      note: isFa ? "ارقام گردشده، واقعی" : "Rounded live metrics"
    }
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="rounded-xl border border-line bg-bg/70 p-4">
              <div className="flex items-center gap-2 text-xs text-muted">
                <Icon size={14} className={s.color} />
                <span>{s.title}</span>
              </div>
              <p className={`mt-1.5 font-mono text-xl font-bold sm:text-2xl ${s.valueColor}`}>
                {s.value}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">{s.note}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-xl border border-line bg-panel2/60 p-5 lg:col-span-2">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <TrendingUp size={17} className="text-accent" />
              <span>
                {isFa
                  ? "مسیر رشد بازدید ماهانه وامگرد (هزار بازدید · ارقام گردشده)"
                  : "Vamgard Monthly Growth Trajectory (K Visits · Rounded)"}
              </span>
            </div>
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
              0 → {vamgardStats.totalVisits}
            </span>
          </div>

          <div className="mb-3 flex flex-wrap gap-5 font-mono text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <i className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
              {isFa ? "بازدید عادی (هزار)" : "Visits (K)"}
            </span>
            <span className="flex items-center gap-1.5">
              <i className="inline-block h-2.5 w-2.5 rounded-full bg-accent2" />
              {isFa ? "IP یکتا (هزار)" : "Unique IPs (K)"}
            </span>
          </div>

          <div className="overflow-x-auto" dir="ltr">
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              role="img"
              aria-label={
                isFa
                  ? "نمودار رشد بازدید ماهانه وامگرد از خرداد تا آذر ۱۴۰۵"
                  : "Line chart of Vamgard monthly visits from June to December 2026"
              }
              className="h-48 w-full min-w-[360px] overflow-visible"
              onMouseLeave={() => setActive(null)}
            >
              {GRID.map((g) => (
                <g key={g}>
                  <line
                    x1={PAD_L}
                    x2={WIDTH - PAD_R}
                    y1={yAt(g)}
                    y2={yAt(g)}
                    stroke="var(--line)"
                    strokeDasharray={g === 0 ? undefined : "4 4"}
                  />
                  <text
                    x={PAD_L - 8}
                    y={yAt(g) + 3.5}
                    textAnchor="end"
                    fill="var(--muted)"
                    fontSize="10"
                    fontFamily={CHART_FONT}
                  >
                    {g === 0 ? "0" : `${g}K`}
                  </text>
                </g>
              ))}

              <polygon points={areaPoints} fill="var(--accent)" opacity="0.07" />

              {active !== null && (
                <line
                  x1={xAt(active)}
                  x2={xAt(active)}
                  y1={PAD_T}
                  y2={yAt(0)}
                  stroke="var(--accent)"
                  strokeOpacity="0.35"
                  strokeDasharray="3 3"
                />
              )}

              <DrawLine points={pointsUnique} stroke="var(--accent2)" width={2.5} delay={0.1} reduced={reduced} />
              <DrawLine points={pointsVisits} stroke="var(--accent)" width={3} reduced={reduced} />

              {roundedTrend.map((d, i) => (
                <g key={d.label}>
                  <circle
                    cx={xAt(i)}
                    cy={yAt(d.visits)}
                    r={active === i ? 6 : 4}
                    fill="var(--accent)"
                  />
                  <text
                    x={xAt(i)}
                    y={HEIGHT - 8}
                    textAnchor="middle"
                    fill={active === i ? "var(--text)" : "var(--muted)"}
                    fontSize="10.5"
                    fontFamily={CHART_FONT}
                  >
                    {d.label}
                  </text>
                  {/* Wide invisible hit area: hover on desktop, tap/focus on touch + keyboard */}
                  <rect
                    x={xAt(i) - step / 2}
                    y={PAD_T - 8}
                    width={step}
                    height={innerH + 16}
                    fill="transparent"
                    tabIndex={0}
                    role="button"
                    aria-label={`${d.label}: ${fmt(d.visits)} ${unitK}`}
                    style={{ outline: "none", cursor: "pointer" }}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    onClick={() => setActive((prev) => (prev === i ? null : i))}
                  />
                </g>
              ))}

              {activePoint && (
                <g pointerEvents="none">
                  <rect
                    x={tipX}
                    y={tipY}
                    width={tipW}
                    height={tipH}
                    rx="8"
                    fill="var(--panel)"
                    stroke="var(--accent)"
                    strokeOpacity="0.5"
                  />
                  <text
                    x={tipX + 10}
                    y={tipY + 17}
                    fill="var(--muted)"
                    fontSize="10.5"
                    fontFamily={CHART_FONT}
                  >
                    {activePoint.label.replace("*", "")}
                    {activePoint.label.includes("*") ? (isFa ? " (تا ۲۷ آذر)" : " (to Dec 18)") : ""}
                  </text>
                  <text
                    x={tipX + 10}
                    y={tipY + 35}
                    fill="var(--accent)"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily={CHART_FONT}
                  >
                    {`${isFa ? "بازدید" : "Visits"}: ${fmt(activePoint.visits)}${unitK}`}
                  </text>
                  <text
                    x={tipX + 10}
                    y={tipY + 51}
                    fill="var(--accent2)"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily={CHART_FONT}
                  >
                    {`IP: ${fmt(activePoint.unique)}${unitK}`}
                  </text>
                </g>
              )}
            </svg>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted">
            {isFa
              ? `* ماه پایانی ناقص است (تا ۲۷ آذر ۱۴۰۵). منبع: داشبورد آمار داخلی وامگرد (بازدید واقعی، بدون ربات) — ارقام برای نمایش روند رشد گرد شده‌اند. آخرین به‌روزرسانی: ${vamgardStats.asOf.fa}.`
              : `* Latest month is partial (to 18 Dec 2026). Source: Vamgard's own analytics dashboard (real, non-bot visits), rounded to show the growth trajectory. Updated ${vamgardStats.asOf.en}.`}
          </p>
        </div>

        <div className="rounded-xl border border-line bg-panel2/60 p-5">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
            <Gauge size={17} className="text-accent" />
            <span>{isFa ? "اهداف عملکردی Lighthouse" : "Lighthouse Targets"}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {vamgardCaseStudy.lighthouse.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center rounded-lg border border-line bg-panel p-3.5 text-center"
              >
                <span className="font-mono text-2xl font-bold text-accent">{item.score}</span>
                <span className="mt-1 text-xs text-muted">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
