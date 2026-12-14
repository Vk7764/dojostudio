import React, { useState, useEffect, useCallback } from 'react';
import {
  Activity,
  Moon,
  Zap,
  Plus,
  ChevronLeft,
  ChevronRight,
  Watch,
  Smartphone,
  Sliders,
  Check,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Sun,
  Layers,
  Download,
  RefreshCw,
  Info
} from 'lucide-react';

/**
 * ============================================================================
 * DOJO. DESIGN SYSTEM TOKENS (WARM STONE LIGHT MODE + DARK MODE PREVIEW)
 * ============================================================================
 */
const DESIGN_TOKENS = {
  light: {
    modeName: 'Light mode (default)',
    bgPrimary: '#F5F2EC',
    bgSecondary: '#ECE7DD',
    cardElevated: '#FFFFFF',
    borderHairline: '#E4DFD5',
    inkPrimary: '#141413',
    inkSecondary: '#57534C',
    inkMuted: '#78736A',
    btnPrimaryBg: '#141413',
    btnPrimaryText: '#FFFFFF',
    accentOrange: '#FF5200',
    accentOrangeSoft: 'rgba(255, 82, 0, 0.12)',
    sagePositive: '#4D7C5B',
    sagePositiveSoft: 'rgba(77, 124, 91, 0.13)',
    slateNeutral: '#78736A',
    slateNeutralSoft: 'rgba(120, 115, 106, 0.14)',
    trackBg: '#E6E0D5',
    phoneBezel: '#1C1B1A',
    studioCanvas: '#EAE5DC'
  },
  dark: {
    modeName: 'Dark mode preview',
    bgPrimary: '#121110',
    bgSecondary: '#1B1A18',
    cardElevated: '#1F1E1C',
    borderHairline: '#2E2C28',
    inkPrimary: '#F5F2EC',
    inkSecondary: '#C4BEB4',
    inkMuted: '#918B80',
    btnPrimaryBg: '#F5F2EC',
    btnPrimaryText: '#141413',
    accentOrange: '#FF5200',
    accentOrangeSoft: 'rgba(255, 82, 0, 0.18)',
    sagePositive: '#5E9670',
    sagePositiveSoft: 'rgba(94, 150, 112, 0.18)',
    slateNeutral: '#969086',
    slateNeutralSoft: 'rgba(150, 144, 134, 0.18)',
    trackBg: '#2A2825',
    phoneBezel: '#090908',
    studioCanvas: '#0B0B0A'
  }
};

const DATA_STATES = [
  { id: 'full', label: 'Full data (wearable + check-in)' },
  { id: 'partial', label: 'Partial data (phone only)' },
  { id: 'empty', label: 'No wearable connected' },
  { id: 'loading', label: 'Loading / first morning' }
];

const SPEC_COLOR_SWATCHES = [
  { name: 'Warm stone primary', token: '--bg-primary', hex: '#F5F2EC', usage: 'Primary screen canvas' },
  { name: 'Secondary stone', token: '--bg-secondary', hex: '#ECE7DD', usage: 'Baseline bands & pills' },
  { name: 'Elevated card', token: '--surface-card', hex: '#FFFFFF', usage: 'Insight & chart cards' },
  { name: 'Hairline warm border', token: '--border-hairline', hex: '#E4DFD5', usage: '1px structural rules' },
  { name: 'Pitch charcoal', token: '--ink-primary', hex: '#141413', usage: 'Primary type & CTAs' },
  { name: 'Signal orange', token: '--accent-signal', hex: '#FF5200', usage: 'Active arcs & peak lifts' },
  { name: 'Muted sage', token: '--context-sage', hex: '#4D7C5B', usage: 'Restorative recovery' },
  { name: 'Warm slate', token: '--context-slate', hex: '#78736A', usage: 'Neutral & strain context' }
];

/**
 * ============================================================================
 * INITIAL DATA MODELS FOR TODAY, ACTIVITY, SLEEP & READINESS
 * ============================================================================
 */
const INITIAL_TIMELINE_POINTS = [
  { time: '6a', label: '6:00 am', energy: 72, baseLow: 66, baseHigh: 78, note: 'Woke refreshed after 7h 42m sleep' },
  { time: '9a', label: '9:00 am', energy: 88, baseLow: 72, baseHigh: 84, note: 'Morning outdoor run lifted stamina +16 pts' },
  { time: '12p', label: '12:00 pm', energy: 85, baseLow: 74, baseHigh: 86, note: 'Steady midday focus window' },
  { time: '3p', label: '3:00 pm', energy: 81, baseLow: 70, baseHigh: 82, note: 'Afternoon walk prevented post-lunch dip' },
  { time: '6p', label: '6:00 pm', energy: 79, baseLow: 68, baseHigh: 80, note: 'Balanced transition into evening' },
  { time: '9p', label: '9:00 pm', energy: 74, baseLow: 64, baseHigh: 76, note: 'Gradual wind-down toward sleep window' }
];

const INITIAL_DRIVERS = [
  {
    id: 'run',
    title: 'Morning outdoor run',
    delta: '+16 pts',
    type: 'lift',
    detail: '42 min aerobic pace lifted midday stamina above your 14-day baseline'
  },
  {
    id: 'sleep',
    title: '7h 42m restorative sleep',
    delta: '+12 pts',
    type: 'recovery',
    detail: '1h 48m deep sleep supported steady morning focus and calm heart rate'
  },
  {
    id: 'screen',
    title: 'Late evening screen time',
    delta: '-8 pts',
    type: 'drain',
    detail: '45 min of bright screen exposure after 10:30 pm slightly delayed sleep onset'
  }
];

const ACTIVITY_WEEK = [
  { day: 'M', date: 'Mon', strain: 62, stamina: 80, baseLow: 55, baseHigh: 74, mins: 38, kcal: 480 },
  { day: 'T', date: 'Tue', strain: 74, stamina: 84, baseLow: 55, baseHigh: 74, mins: 52, kcal: 610 },
  { day: 'W', date: 'Wed', strain: 48, stamina: 78, baseLow: 55, baseHigh: 74, mins: 24, kcal: 340 },
  { day: 'T', date: 'Thu', strain: 71, stamina: 85, baseLow: 55, baseHigh: 74, mins: 49, kcal: 590 },
  { day: 'F', date: 'Fri', strain: 81, stamina: 82, baseLow: 55, baseHigh: 74, mins: 61, kcal: 690 },
  { day: 'S', date: 'Sat', strain: 58, stamina: 86, baseLow: 55, baseHigh: 74, mins: 35, kcal: 450 },
  { day: 'S', date: 'Today', strain: 68, stamina: 84, baseLow: 55, baseHigh: 74, mins: 46, kcal: 540, isToday: true }
];

const HOURLY_EXERTION_RECOVERY = [
  { hour: '6a', exertion: 18, recovery: 86 },
  { hour: '8a', exertion: 78, recovery: 64 },
  { hour: '10a', exertion: 42, recovery: 79 },
  { hour: '12p', exertion: 34, recovery: 84 },
  { hour: '2p', exertion: 48, recovery: 81 },
  { hour: '4p', exertion: 56, recovery: 77 },
  { hour: '6p', exertion: 30, recovery: 82 },
  { hour: '8p', exertion: 16, recovery: 85 }
];

const HR_ZONES = [
  { zone: 'Zone 1 • Warm-up', range: '104–121 bpm', mins: 14, pct: 30, active: false },
  { zone: 'Zone 2 • Aerobic base', range: '122–139 bpm', mins: 21, pct: 46, active: true },
  { zone: 'Zone 3 • Tempo', range: '140–157 bpm', mins: 8, pct: 17, active: true },
  { zone: 'Zone 4 • Threshold', range: '158–174 bpm', mins: 3, pct: 7, active: false }
];

const SLEEP_WEEK = [
  { day: 'M', hours: 7.2, efficiency: 86, startOffset: 0.35, durationRatio: 0.72 },
  { day: 'T', hours: 7.8, efficiency: 91, startOffset: 0.25, durationRatio: 0.78 },
  { day: 'W', hours: 6.7, efficiency: 82, startOffset: 0.45, durationRatio: 0.67 },
  { day: 'T', hours: 7.6, efficiency: 88, startOffset: 0.28, durationRatio: 0.76 },
  { day: 'F', hours: 7.1, efficiency: 85, startOffset: 0.38, durationRatio: 0.71 },
  { day: 'S', hours: 8.1, efficiency: 92, startOffset: 0.22, durationRatio: 0.81 },
  { day: 'S', hours: 7.7, efficiency: 89, startOffset: 0.24, durationRatio: 0.77, isToday: true }
];

const OVERNIGHT_TREND = [
  { time: '11p', hr: 61, hrv: 54 },
  { time: '12a', hr: 57, hrv: 60 },
  { time: '1a', hr: 54, hrv: 65 },
  { time: '2a', hr: 52, hrv: 71 },
  { time: '3a', hr: 51, hrv: 74 },
  { time: '4a', hr: 52, hrv: 72 },
  { time: '5a', hr: 54, hrv: 68 },
  { time: '6a', hr: 56, hrv: 64 }
];

const READINESS_7DAY = [
  { day: 'Mon', stamina: 76, stress: 44 },
  { day: 'Tue', stamina: 81, stress: 48 },
  { day: 'Wed', stamina: 74, stress: 58 },
  { day: 'Thu', stamina: 82, stress: 41 },
  { day: 'Fri', stamina: 80, stress: 46 },
  { day: 'Sat', stamina: 85, stress: 34 },
  { day: 'Today', stamina: 84, stress: 32, isToday: true }
];

/**
 * ============================================================================
 * REUSABLE CRISP SVG DATA VISUALIZATION COMPONENTS
 * ============================================================================
 */
function EnergyArcGauge({ score, label, sublabel, palette }) {
  const radius = 54;
  const stroke = 8;
  const circumference = 2 * Math.PI * radius;
  const arcAngle = 240; // 240-degree open gauge
  const arcLength = (arcAngle / 360) * circumference;
  const clamped = Math.max(0, Math.min(100, score));
  const activeLength = (clamped / 100) * arcLength;

  return (
    <div className="relative flex flex-col items-center justify-center w-[136px] h-[126px] shrink-0">
      <svg width="136" height="126" viewBox="0 0 136 126" className="overflow-visible">
        <g transform="translate(68, 66) rotate(150)">
          {/* Background track arc */}
          <circle
            cx="0"
            cy="0"
            r={radius}
            fill="none"
            stroke={palette.trackBg}
            strokeWidth={stroke}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
          />
          {/* Signal Orange active energy arc */}
          <circle
            cx="0"
            cy="0"
            r={radius}
            fill="none"
            stroke={palette.accentOrange}
            strokeWidth={stroke}
            strokeDasharray={`${activeLength} ${circumference}`}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
        <span
          style={{ color: palette.inkPrimary }}
          className="text-[38px] leading-none font-semibold tracking-[-0.03em] tabular-nums"
        >
          {score}
        </span>
        <span
          style={{ color: palette.inkMuted }}
          className="text-[11px] font-medium mt-1"
        >
          {sublabel || '/ 100'}
        </span>
      </div>
      {label && (
        <span
          style={{ color: palette.inkSecondary }}
          className="text-[11px] font-medium -mt-2"
        >
          {label}
        </span>
      )}
    </div>
  );
}

function EnergyTimelineChart({ points, selectedIdx, onSelectIdx, palette, isPartial }) {
  const width = 329;
  const height = 148;
  const padL = 10;
  const padR = 10;
  const padT = 18;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const minVal = 45;
  const maxVal = 100;
  const toX = (i) => padL + (i / Math.max(1, points.length - 1)) * plotW;
  const toY = (v) => padT + (1 - (v - minVal) / (maxVal - minVal)) * plotH;

  // Personal 14-day baseline polygon path
  const topBand = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.baseHigh).toFixed(1)}`).join(' ');
  const bottomBand = [...points]
    .reverse()
    .map((p, revIdx) => {
      const i = points.length - 1 - revIdx;
      return `L ${toX(i).toFixed(1)} ${toY(p.baseLow).toFixed(1)}`;
    })
    .join(' ');
  const bandPath = `${topBand} ${bottomBand} Z`;

  // Energy line path
  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.energy).toFixed(1)}`)
    .join(' ');

  const activePoint = points[selectedIdx] || points[1];
  const activeX = toX(selectedIdx);
  const activeY = toY(activePoint.energy);

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[148px] block overflow-visible">
        {/* Subtle horizontal reference lines */}
        {[60, 75, 90].map((val) => (
          <line
            key={val}
            x1={padL}
            y1={toY(val)}
            x2={width - padR}
            y2={toY(val)}
            stroke={palette.borderHairline}
            strokeWidth="1"
            strokeDasharray="2 3"
          />
        ))}

        {/* 14-day personal baseline band */}
        <path d={bandPath} fill={palette.bgSecondary} opacity="0.9" />

        {/* Vertical guide for selected point */}
        <line
          x1={activeX}
          y1={padT - 4}
          x2={activeX}
          y2={height - padB}
          stroke={palette.accentOrange}
          strokeWidth="1.25"
          strokeDasharray="2 2"
        />

        {/* Continuous energy trajectory */}
        <path
          d={linePath}
          fill="none"
          stroke={palette.inkPrimary}
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={isPartial ? '4 4' : undefined}
        />

        {/* Interactive nodes */}
        {points.map((pt, i) => {
          const cx = toX(i);
          const cy = toY(pt.energy);
          const isSelected = i === selectedIdx;
          const isLift = pt.energy > pt.baseHigh;
          return (
            <g
              key={pt.time}
              onClick={() => onSelectIdx(i)}
              className="cursor-pointer"
            >
              {/* Larger invisible hit target for easy touch tapping */}
              <circle cx={cx} cy={cy} r="16" fill="transparent" />
              <circle
                cx={cx}
                cy={cy}
                r={isSelected ? 5.5 : 3.5}
                fill={isSelected || isLift ? palette.accentOrange : palette.cardElevated}
                stroke={isSelected || isLift ? palette.accentOrange : palette.inkPrimary}
                strokeWidth="2"
              />
              <text
                x={cx}
                y={height - 6}
                textAnchor="middle"
                fill={isSelected ? palette.inkPrimary : palette.inkMuted}
                fontSize="10.5"
                fontWeight={isSelected ? '600' : '400'}
                className="tabular-nums"
              >
                {pt.time}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Selected point observational readout */}
      <div
        style={{
          backgroundColor: palette.bgSecondary,
          borderColor: palette.borderHairline
        }}
        className="mt-1 px-3 py-2 rounded-xl border flex items-center justify-between gap-2"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              style={{ backgroundColor: palette.accentOrange }}
              className="w-1.5 h-1.5 rounded-full shrink-0"
            />
            <span style={{ color: palette.inkPrimary }} className="text-xs font-medium">
              {activePoint.label} • {activePoint.energy} pts
            </span>
          </div>
          <p style={{ color: palette.inkSecondary }} className="text-[11px] truncate mt-0.5">
            {activePoint.note}
          </p>
        </div>
        <span
          style={{ color: palette.inkMuted }}
          className="text-[10.5px] shrink-0 tabular-nums"
        >
          Range {activePoint.baseLow}–{activePoint.baseHigh}
        </span>
      </div>
    </div>
  );
}

function ActivityStrainBarChart({ days, selectedDayIdx, onSelectDay, palette }) {
  const width = 329;
  const height = 142;
  const padL = 8;
  const padR = 8;
  const padT = 14;
  const padB = 24;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxStrain = 100;

  const bandTopY = padT + (1 - 74 / maxStrain) * plotH;
  const bandBottomY = padT + (1 - 55 / maxStrain) * plotH;
  const colW = plotW / days.length;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[142px] block">
        {/* 30-day personal target strain range band */}
        <rect
          x={padL}
          y={bandTopY}
          width={plotW}
          height={bandBottomY - bandTopY}
          rx="6"
          fill={palette.bgSecondary}
        />
        <line
          x1={padL}
          y1={bandTopY}
          x2={width - padR}
          y2={bandTopY}
          stroke={palette.borderHairline}
          strokeDasharray="2 3"
        />

        {days.map((d, i) => {
          const barW = 20;
          const x = padL + i * colW + (colW - barW) / 2;
          const barH = (d.strain / maxStrain) * plotH;
          const y = padT + plotH - barH;
          const isSelected = i === selectedDayIdx;

          return (
            <g
              key={`${d.date}-${i}`}
              onClick={() => onSelectDay(i)}
              className="cursor-pointer"
            >
              <rect
                x={x - 6}
                y={padT}
                width={barW + 12}
                height={plotH + 20}
                fill="transparent"
              />
              <rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx="6"
                fill={
                  isSelected
                    ? palette.accentOrange
                    : d.isToday
                      ? palette.inkPrimary
                      : palette.slateNeutral
                }
                opacity={isSelected || d.isToday ? 1 : 0.45}
                className="transition-all duration-200"
              />
              <text
                x={x + barW / 2}
                y={height - 6}
                textAnchor="middle"
                fill={isSelected ? palette.accentOrange : palette.inkMuted}
                fontSize="11"
                fontWeight={isSelected || d.isToday ? '600' : '400'}
              >
                {d.day}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function StaminaStressBalanceMeter({ staminaPct, stressPct, palette }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs mb-2">
        <span style={{ color: palette.inkPrimary }} className="font-medium">
          Stamina output {staminaPct}%
        </span>
        <span style={{ color: palette.inkMuted }} className="tabular-nums">
          Stress load {stressPct}%
        </span>
      </div>
      <div
        style={{ backgroundColor: palette.trackBg }}
        className="w-full h-2.5 rounded-full overflow-hidden flex p-0.5 gap-0.5"
      >
        <div
          style={{ width: `${staminaPct}%`, backgroundColor: palette.accentOrange }}
          className="h-full rounded-l-full transition-all duration-500"
        />
        <div
          style={{ width: `${stressPct}%`, backgroundColor: palette.slateNeutral }}
          className="h-full rounded-r-full opacity-55 transition-all duration-500"
        />
      </div>
      <p style={{ color: palette.inkSecondary }} className="text-[11.5px] mt-2 leading-relaxed">
        Your aerobic strain stayed inside your productive range without elevating evening nervous system load.
      </p>
    </div>
  );
}

function SleepConsistencyChart({ nights, palette }) {
  const width = 329;
  const height = 136;
  const padL = 8;
  const padR = 8;
  const padT = 12;
  const padB = 24;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const colW = plotW / nights.length;

  // Personal 14-day target window band
  const targetTop = padT + plotH * 0.2;
  const targetH = plotH * 0.58;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[136px] block">
      <rect
        x={padL}
        y={targetTop}
        width={plotW}
        height={targetH}
        rx="6"
        fill={palette.bgSecondary}
      />
      {nights.map((n, i) => {
        const pillW = 16;
        const x = padL + i * colW + (colW - pillW) / 2;
        const y = padT + n.startOffset * plotH * 0.55;
        const h = Math.max(24, n.durationRatio * plotH * 0.85);
        return (
          <g key={`${n.day}-${i}`}>
            <rect
              x={x}
              y={y}
              width={pillW}
              height={h}
              rx="8"
              fill={n.isToday ? palette.accentOrange : palette.sagePositive}
              opacity={n.isToday ? 1 : 0.72}
            />
            <text
              x={x + pillW / 2}
              y={height - 6}
              textAnchor="middle"
              fill={n.isToday ? palette.inkPrimary : palette.inkMuted}
              fontSize="11"
              fontWeight={n.isToday ? '600' : '400'}
            >
              {n.day}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function StaminaVsStressTrendChart({ series, selectedIdx, onSelectIdx, palette }) {
  const width = 329;
  const height = 144;
  const padL = 12;
  const padR = 12;
  const padT = 16;
  const padB = 24;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toX = (i) => padL + (i / Math.max(1, series.length - 1)) * plotW;
  const toY = (v) => padT + (1 - (v - 20) / 80) * plotH;

  const staminaPath = series
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.stamina).toFixed(1)}`)
    .join(' ');
  const stressPath = series
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.stress).toFixed(1)}`)
    .join(' ');

  const sel = series[selectedIdx] || series[series.length - 1];

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[144px] block">
        {[40, 60, 80].map((v) => (
          <line
            key={v}
            x1={padL}
            y1={toY(v)}
            x2={width - padR}
            y2={toY(v)}
            stroke={palette.borderHairline}
            strokeDasharray="2 3"
          />
        ))}
        {/* Stress load line */}
        <path
          d={stressPath}
          fill="none"
          stroke={palette.slateNeutral}
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        {/* Stamina reserve line */}
        <path
          d={staminaPath}
          fill="none"
          stroke={palette.accentOrange}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {series.map((d, i) => {
          const cx = toX(i);
          const cyStamina = toY(d.stamina);
          const cyStress = toY(d.stress);
          const active = i === selectedIdx;
          return (
            <g key={d.day} onClick={() => onSelectIdx(i)} className="cursor-pointer">
              <circle cx={cx} cy={cyStamina} r="15" fill="transparent" />
              <circle
                cx={cx}
                cy={cyStress}
                r={active ? 4 : 2.5}
                fill={palette.slateNeutral}
              />
              <circle
                cx={cx}
                cy={cyStamina}
                r={active ? 5 : 3.2}
                fill={active ? palette.accentOrange : palette.cardElevated}
                stroke={palette.accentOrange}
                strokeWidth="2"
              />
              <text
                x={cx}
                y={height - 6}
                textAnchor="middle"
                fill={active ? palette.inkPrimary : palette.inkMuted}
                fontSize="10.5"
                fontWeight={active ? '600' : '400'}
              >
                {d.day}
              </text>
            </g>
          );
        })}
      </svg>
      <div
        style={{ backgroundColor: palette.bgSecondary }}
        className="mt-1 px-3 py-2 rounded-xl flex items-center justify-between text-xs"
      >
        <span style={{ color: palette.inkPrimary }} className="font-medium">
          {sel.day}
        </span>
        <div className="flex items-center gap-3 tabular-nums">
          <span style={{ color: palette.accentOrange }} className="font-medium">
            Stamina {sel.stamina}
          </span>
          <span style={{ color: palette.inkSecondary }}>
            Stress {sel.stress}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * EDGE STATE CARDS (LOADING SHIMMER, NO WEARABLE, PARTIAL DATA BANNER)
 * ============================================================================
 */
function LoadingCalibrationState({ palette, onSwitchToFull }) {
  return (
    <div className="px-4 pt-3 pb-8 space-y-4">
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border"
      >
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4" style={{ color: palette.accentOrange }} />
          <span style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            First morning calibration
          </span>
        </div>
        <p style={{ color: palette.inkSecondary }} className="text-xs leading-relaxed">
          dojo. is learning your personal baseline across movement, sleep consistency, and quick check-ins. Your range band sharpens over your first 3 mornings.
        </p>
        <button
          type="button"
          onClick={onSwitchToFull}
          style={{
            backgroundColor: palette.btnPrimaryBg,
            color: palette.btnPrimaryText
          }}
          className="mt-3 px-3.5 py-2 rounded-xl text-xs font-medium transition-opacity hover:opacity-90"
        >
          Preview calibrated day 14
        </button>
      </div>

      {/* Warm Stone Skeleton Shimmer Cards */}
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="p-4 rounded-[20px] border space-y-3 animate-pulse"
        >
          <div className="flex items-center justify-between">
            <div style={{ backgroundColor: palette.bgSecondary }} className="h-3.5 w-28 rounded-full" />
            <div style={{ backgroundColor: palette.bgSecondary }} className="h-3.5 w-14 rounded-full" />
          </div>
          <div style={{ backgroundColor: palette.bgSecondary }} className="h-20 w-full rounded-xl" />
          <div style={{ backgroundColor: palette.bgSecondary }} className="h-3 w-3/4 rounded-full" />
        </div>
      ))}
    </div>
  );
}

function NoWearableConnectState({ palette, onOpenCheckIn, onConnectWearable }) {
  const devices = [
    { name: 'Apple Health', desc: 'Steps, workouts, heart rate & sleep' },
    { name: 'Oura Ring', desc: 'Overnight HRV, temperature & sleep stages' },
    { name: 'Garmin Connect', desc: 'Aerobic load, body battery & resting HR' },
    { name: 'Whoop', desc: 'Strain recovery & overnight sleep debt' }
  ];

  return (
    <div className="px-4 pt-3 pb-8 space-y-4">
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border"
      >
        <div
          style={{ backgroundColor: palette.accentOrangeSoft }}
          className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
        >
          <Watch className="w-4 h-4" style={{ color: palette.accentOrange }} />
        </div>
        <h2 style={{ color: palette.inkPrimary }} className="text-base font-semibold tracking-[-0.01em]">
          Connect a wearable or start with check-ins
        </h2>
        <p style={{ color: palette.inkSecondary }} className="text-xs leading-relaxed mt-1.5">
          Pairing Apple Health or a wearable unlocks automatic overnight recovery and stamina curves. You can also log quick energy check-ins right away.
        </p>

        <div className="mt-4 space-y-2">
          {devices.map((dev) => (
            <div
              key={dev.name}
              style={{
                backgroundColor: palette.bgPrimary,
                borderColor: palette.borderHairline
              }}
              className="p-3 rounded-xl border flex items-center justify-between gap-2"
            >
              <div>
                <div style={{ color: palette.inkPrimary }} className="text-xs font-medium">
                  {dev.name}
                </div>
                <div style={{ color: palette.inkMuted }} className="text-[11px]">
                  {dev.desc}
                </div>
              </div>
              <button
                type="button"
                onClick={onConnectWearable}
                style={{
                  backgroundColor: palette.btnPrimaryBg,
                  color: palette.btnPrimaryText
                }}
                className="px-3 py-1.5 rounded-lg text-[11px] font-medium shrink-0"
              >
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Working Manual Check-In Card */}
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border flex items-center justify-between gap-3"
      >
        <div>
          <div style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            Log a 10-second check-in
          </div>
          <p style={{ color: palette.inkSecondary }} className="text-xs mt-0.5">
            Track what lifts or drains your focus without sensors.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCheckIn}
          style={{
            backgroundColor: palette.accentOrange,
            color: '#FFFFFF'
          }}
          className="px-3.5 py-2 rounded-xl text-xs font-medium shrink-0"
        >
          Check in
        </button>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * SCREEN 1: TODAY (ENERGY & CHECK-IN HUB) + QUICK CHECK-IN DRAWER
 * ============================================================================
 */
function TodayScreen({
  palette,
  dataState,
  energyScore,
  timelinePoints,
  drivers,
  onOpenCheckIn,
  onConnectWearable,
  onSwitchToFull
}) {
  const [selectedTimeIdx, setSelectedTimeIdx] = useState(1);

  if (dataState === 'loading') {
    return <LoadingCalibrationState palette={palette} onSwitchToFull={onSwitchToFull} />;
  }

  if (dataState === 'empty') {
    return (
      <NoWearableConnectState
        palette={palette}
        onOpenCheckIn={onOpenCheckIn}
        onConnectWearable={onConnectWearable}
      />
    );
  }

  const isPartial = dataState === 'partial';
  const displayScore = isPartial ? Math.max(72, energyScore - 6) : energyScore;

  return (
    <div className="px-4 pt-2 pb-8 space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p style={{ color: palette.inkMuted }} className="text-xs">
            Monday, Dec 14
          </p>
          <h1
            style={{ color: palette.inkPrimary }}
            className="text-[24px] font-semibold tracking-[-0.02em] leading-tight"
          >
            Your energy today
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenCheckIn}
          style={{
            backgroundColor: palette.btnPrimaryBg,
            color: palette.btnPrimaryText
          }}
          className="px-3 py-2 rounded-full text-xs font-medium flex items-center gap-1.5 shadow-sm transition-transform active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Check in</span>
        </button>
      </div>

      {/* Sync / Partial Data Status Pill */}
      {isPartial ? (
        <div
          style={{
            backgroundColor: palette.bgSecondary,
            borderColor: palette.borderHairline
          }}
          className="p-3 rounded-2xl border flex items-center justify-between gap-2"
        >
          <div className="flex items-start gap-2">
            <Smartphone
              className="w-4 h-4 shrink-0 mt-0.5"
              style={{ color: palette.accentOrange }}
            />
            <div>
              <p style={{ color: palette.inkPrimary }} className="text-xs font-medium">
                Phone steps & check-ins active
              </p>
              <p style={{ color: palette.inkSecondary }} className="text-[11px] leading-snug mt-0.5">
                Pair a wearable to unlock overnight HRV, sleep stages, and resting heart rate recovery.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onConnectWearable}
            style={{ color: palette.accentOrange }}
            className="text-[11px] font-semibold shrink-0 underline"
          >
            Pair
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div
            style={{
              backgroundColor: palette.cardElevated,
              borderColor: palette.borderHairline
            }}
            className="px-2.5 py-1 rounded-full border inline-flex items-center gap-1.5"
          >
            <span
              style={{ backgroundColor: palette.sagePositive }}
              className="w-1.5 h-1.5 rounded-full"
            />
            <span style={{ color: palette.inkSecondary }} className="text-[11px]">
              Apple Health • Synced 4m ago
            </span>
          </div>
          <span style={{ color: palette.inkMuted }} className="text-[11px] tabular-nums">
            14-day baseline
          </span>
        </div>
      )}

      {/* Hero Energy & Stamina Score Card */}
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border"
      >
        <div className="flex items-center justify-between gap-3">
          <EnergyArcGauge
            score={displayScore}
            label="Steady energy"
            sublabel="of 100"
            palette={palette}
          />
          <div className="flex-1 min-w-0">
            <div
              style={{
                backgroundColor: palette.accentOrangeSoft,
                color: palette.accentOrange
              }}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium mb-1.5"
            >
              <TrendingUp className="w-3 h-3" />
              <span>+6 pts vs baseline</span>
            </div>
            <h2
              style={{ color: palette.inkPrimary }}
              className="text-[15px] font-semibold tracking-[-0.01em] leading-snug"
            >
              {isPartial
                ? 'Morning movement lifted your midday pace'
                : 'Restorative sleep and morning run lifted stamina'}
            </h2>
            <p
              style={{ color: palette.inkSecondary }}
              className="text-xs leading-relaxed mt-1"
            >
              {isPartial
                ? '6,840 steps logged before noon kept your afternoon energy steady.'
                : 'Your afternoon walk lifted stamina by +14 pts compared to your 14-day baseline.'}
            </p>
          </div>
        </div>
      </div>

      {/* 24-Hour Continuous Energy Timeline */}
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border"
      >
        <div className="flex items-center justify-between mb-1">
          <h3 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            Daily energy curve
          </h3>
          <span style={{ color: palette.inkMuted }} className="text-[11px]">
            Tap point to inspect
          </span>
        </div>
        <EnergyTimelineChart
          points={timelinePoints}
          selectedIdx={selectedTimeIdx}
          onSelectIdx={setSelectedTimeIdx}
          palette={palette}
          isPartial={isPartial}
        />
      </div>

      {/* What Lifted & Drained Your Day */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <h3 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            What lifted & drained your day
          </h3>
          <span style={{ color: palette.inkMuted }} className="text-[11px]">
            {drivers.length} signals
          </span>
        </div>

        {drivers.map((item) => {
          const isLift = item.type === 'lift';
          const isRecovery = item.type === 'recovery';
          const badgeBg = isLift
            ? palette.accentOrangeSoft
            : isRecovery
              ? palette.sagePositiveSoft
              : palette.slateNeutralSoft;
          const badgeColor = isLift
            ? palette.accentOrange
            : isRecovery
              ? palette.sagePositive
              : palette.slateNeutral;

          return (
            <div
              key={item.id}
              style={{
                backgroundColor: palette.cardElevated,
                borderColor: palette.borderHairline
              }}
              className="p-3.5 rounded-[18px] border flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <div style={{ color: palette.inkPrimary }} className="text-[13.5px] font-semibold">
                  {item.title}
                </div>
                <p
                  style={{ color: palette.inkSecondary }}
                  className="text-xs leading-relaxed mt-0.5"
                >
                  {item.detail}
                </p>
              </div>
              <span
                style={{ backgroundColor: badgeBg, color: badgeColor }}
                className="px-2.5 py-1 rounded-full text-xs font-semibold tabular-nums shrink-0"
              >
                {item.delta}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function QuickCheckInDrawer({ isOpen, onClose, onSaveCheckIn, palette }) {
  const [energyLevel, setEnergyLevel] = useState('Steady');
  const [selectedTags, setSelectedTags] = useState(['Focused', 'Rested']);
  const [habitTag, setHabitTag] = useState('Afternoon walk');

  if (!isOpen) return null;

  const feelingTags = ['Focused', 'Rested', 'Calm', 'Energized', 'Tense', 'Sluggish'];
  const contextHabits = ['Afternoon walk', 'Morning sunlight', 'Deep work', 'Late caffeine'];

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = () => {
    onSaveCheckIn({
      energyLevel,
      tags: selectedTags,
      habit: habitTag
    });
    onClose();
  };

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end bg-black/45 backdrop-blur-[2px]">
      <div
        style={{
          backgroundColor: palette.bgPrimary,
          borderColor: palette.borderHairline
        }}
        className="w-full rounded-t-[28px] border-t p-5 pb-7 shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 style={{ color: palette.inkPrimary }} className="text-base font-semibold">
              Quick energy check-in
            </h3>
            <p style={{ color: palette.inkSecondary }} className="text-xs">
              Updates your live timeline and daily drivers
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              backgroundColor: palette.bgSecondary,
              color: palette.inkPrimary
            }}
            className="px-2.5 py-1 rounded-full text-xs font-medium"
          >
            Close
          </button>
        </div>

        {/* Energy State Selector */}
        <div>
          <span style={{ color: palette.inkMuted }} className="text-xs block mb-1.5">
            How does your energy feel right now?
          </span>
          <div className="grid grid-cols-3 gap-2">
            {['Low', 'Steady', 'Charged'].map((lvl) => {
              const active = energyLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setEnergyLevel(lvl)}
                  style={{
                    backgroundColor: active ? palette.accentOrange : palette.cardElevated,
                    color: active ? '#FFFFFF' : palette.inkPrimary,
                    borderColor: active ? palette.accentOrange : palette.borderHairline
                  }}
                  className="py-2 rounded-xl border text-xs font-medium transition-colors"
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feeling Tags */}
        <div>
          <span style={{ color: palette.inkMuted }} className="text-xs block mb-1.5">
            Select signals
          </span>
          <div className="flex flex-wrap gap-1.5">
            {feelingTags.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  style={{
                    backgroundColor: active ? palette.inkPrimary : palette.cardElevated,
                    color: active ? palette.btnPrimaryText : palette.inkPrimary,
                    borderColor: active ? palette.inkPrimary : palette.borderHairline
                  }}
                  className="px-3 py-1.5 rounded-full border text-xs font-medium transition-colors"
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Context Habit */}
        <div>
          <span style={{ color: palette.inkMuted }} className="text-xs block mb-1.5">
            Notable context
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {contextHabits.map((hab) => {
              const active = habitTag === hab;
              return (
                <button
                  key={hab}
                  type="button"
                  onClick={() => setHabitTag(hab)}
                  style={{
                    backgroundColor: active ? palette.bgSecondary : palette.cardElevated,
                    color: palette.inkPrimary,
                    borderColor: active ? palette.accentOrange : palette.borderHairline
                  }}
                  className="px-3 py-2 rounded-xl border text-xs font-medium text-left flex items-center justify-between"
                >
                  <span>{hab}</span>
                  {active && (
                    <Check className="w-3.5 h-3.5" style={{ color: palette.accentOrange }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          style={{
            backgroundColor: palette.btnPrimaryBg,
            color: palette.btnPrimaryText
          }}
          className="w-full py-3 rounded-2xl text-xs font-semibold tracking-[-0.01em]"
        >
          Save check-in
        </button>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * SCREEN 2: ACTIVITY + 2 TAP-THROUGH DETAIL SCREENS
 * ============================================================================
 */
function ActivityScreen({
  palette,
  dataState,
  detailView,
  onOpenDetail,
  onBack,
  onOpenCheckIn,
  onConnectWearable,
  onSwitchToFull
}) {
  const [selectedDayIdx, setSelectedDayIdx] = useState(6);

  if (dataState === 'loading') {
    return <LoadingCalibrationState palette={palette} onSwitchToFull={onSwitchToFull} />;
  }
  if (dataState === 'empty') {
    return (
      <NoWearableConnectState
        palette={palette}
        onOpenCheckIn={onOpenCheckIn}
        onConnectWearable={onConnectWearable}
      />
    );
  }

  // DETAIL SCREEN A: Activity -> Stamina & strain timeline
  if (detailView === 'timeline') {
    const w = 329;
    const h = 146;
    const padL = 12;
    const padR = 12;
    const padT = 16;
    const padB = 24;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const toX = (i) => padL + (i / (HOURLY_EXERTION_RECOVERY.length - 1)) * plotW;
    const toY = (v) => padT + (1 - v / 100) * plotH;

    const exertionPath = HOURLY_EXERTION_RECOVERY.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(pt.exertion).toFixed(1)}`
    ).join(' ');
    const recoveryPath = HOURLY_EXERTION_RECOVERY.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(pt.recovery).toFixed(1)}`
    ).join(' ');

    return (
      <div className="px-4 pt-2 pb-8 space-y-3.5">
        <button
          type="button"
          onClick={onBack}
          style={{ color: palette.inkPrimary }}
          className="inline-flex items-center gap-1 text-xs font-medium py-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Activity</span>
        </button>

        <div>
          <h1
            style={{ color: palette.inkPrimary }}
            className="text-[22px] font-semibold tracking-[-0.02em] leading-tight"
          >
            Stamina & strain timeline
          </h1>
          <p style={{ color: palette.inkSecondary }} className="text-xs mt-1">
            Hour-by-hour exertion vs. recovery rebound today
          </p>
        </div>

        {/* Dual Curve Chart */}
        <div
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="p-4 rounded-[20px] border"
        >
          <div className="flex items-center justify-between text-[11px] mb-2">
            <span className="inline-flex items-center gap-1.5" style={{ color: palette.accentOrange }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.accentOrange }} />
              Exertion load
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ color: palette.sagePositive }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.sagePositive }} />
              Stamina recovery
            </span>
          </div>

          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[146px] block">
            {[25, 50, 75].map((v) => (
              <line
                key={v}
                x1={padL}
                y1={toY(v)}
                x2={w - padR}
                y2={toY(v)}
                stroke={palette.borderHairline}
                strokeDasharray="2 3"
              />
            ))}
            <path d={recoveryPath} fill="none" stroke={palette.sagePositive} strokeWidth="2.2" />
            <path d={exertionPath} fill="none" stroke={palette.accentOrange} strokeWidth="2.4" />
            {HOURLY_EXERTION_RECOVERY.map((pt, i) => (
              <text
                key={pt.hour}
                x={toX(i)}
                y={h - 6}
                textAnchor="middle"
                fill={palette.inkMuted}
                fontSize="10.5"
              >
                {pt.hour}
              </text>
            ))}
          </svg>
        </div>

        {/* Heart-Rate Zone Distribution */}
        <div
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="p-4 rounded-[20px] border space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
              Heart-rate zone distribution
            </h3>
            <span style={{ color: palette.inkMuted }} className="text-xs tabular-nums">
              46 zone min
            </span>
          </div>

          {HR_ZONES.map((z) => (
            <div key={z.zone} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: palette.inkPrimary }} className="font-medium">
                  {z.zone}
                </span>
                <span style={{ color: palette.inkMuted }} className="tabular-nums">
                  {z.mins} min • {z.range}
                </span>
              </div>
              <div
                style={{ backgroundColor: palette.trackBg }}
                className="w-full h-2 rounded-full overflow-hidden"
              >
                <div
                  style={{
                    width: `${z.pct}%`,
                    backgroundColor: z.active ? palette.accentOrange : palette.slateNeutral
                  }}
                  className="h-full rounded-full"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Baseline Comparison Card */}
        <div
          style={{
            backgroundColor: palette.bgSecondary,
            borderColor: palette.borderHairline
          }}
          className="p-4 rounded-[20px] border"
        >
          <span style={{ color: palette.accentOrange }} className="text-xs font-semibold">
            Baseline observation
          </span>
          <p style={{ color: palette.inkPrimary }} className="text-xs leading-relaxed mt-1">
            Your afternoon walk lifted stamina by +14 pts compared to your 14-day baseline while keeping evening heart rate calm.
          </p>
        </div>
      </div>
    );
  }

  // DETAIL SCREEN B: Activity -> What lifted your stamina
  if (detailView === 'lifts') {
    const patterns = [
      {
        title: 'Morning outdoor movement',
        lift: '+15 pts',
        desc: 'Days with 30+ minutes outdoors before 10:00 am show consistently higher afternoon focus.'
      },
      {
        title: 'Midday 15-minute walk',
        lift: '+9 pts',
        desc: 'Breaking up seated desk blocks between 1:00 pm and 3:00 pm prevents late-day sluggishness.'
      },
      {
        title: 'Evening mobility wind-down',
        lift: '+6 pts',
        desc: 'Light stretching after dinner correlates with 18% faster overnight heart-rate recovery.'
      }
    ];

    return (
      <div className="px-4 pt-2 pb-8 space-y-3.5">
        <button
          type="button"
          onClick={onBack}
          style={{ color: palette.inkPrimary }}
          className="inline-flex items-center gap-1 text-xs font-medium py-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Activity</span>
        </button>

        <div>
          <h1
            style={{ color: palette.inkPrimary }}
            className="text-[22px] font-semibold tracking-[-0.02em] leading-tight"
          >
            What lifted your stamina
          </h1>
          <p style={{ color: palette.inkSecondary }} className="text-xs mt-1">
            30-day pattern comparison across active vs. low-movement days
          </p>
        </div>

        {/* Active vs Sedentary Pattern Comparison */}
        <div
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="p-4 rounded-[20px] border space-y-3"
        >
          <h3 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            30-day stamina comparison
          </h3>

          <div className="space-y-2.5">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span style={{ color: palette.inkPrimary }} className="font-medium">
                  Active mornings (8,500+ steps)
                </span>
                <span style={{ color: palette.accentOrange }} className="font-semibold tabular-nums">
                  86 avg
                </span>
              </div>
              <div style={{ backgroundColor: palette.trackBg }} className="h-3 rounded-full overflow-hidden">
                <div
                  style={{ width: '86%', backgroundColor: palette.accentOrange }}
                  className="h-full rounded-full"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span style={{ color: palette.inkSecondary }}>
                  Low-movement mornings (&lt;3,500 steps)
                </span>
                <span style={{ color: palette.inkMuted }} className="tabular-nums">
                  71 avg
                </span>
              </div>
              <div style={{ backgroundColor: palette.trackBg }} className="h-3 rounded-full overflow-hidden">
                <div
                  style={{ width: '71%', backgroundColor: palette.slateNeutral }}
                  className="h-full rounded-full opacity-60"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Ranked Habit Lifts */}
        <div className="space-y-2.5">
          {patterns.map((p) => (
            <div
              key={p.title}
              style={{
                backgroundColor: palette.cardElevated,
                borderColor: palette.borderHairline
              }}
              className="p-3.5 rounded-[18px] border"
            >
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: palette.inkPrimary }} className="text-[13.5px] font-semibold">
                  {p.title}
                </span>
                <span
                  style={{
                    backgroundColor: palette.accentOrangeSoft,
                    color: palette.accentOrange
                  }}
                  className="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums"
                >
                  {p.lift}
                </span>
              </div>
              <p style={{ color: palette.inkSecondary }} className="text-xs leading-relaxed mt-1">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // MAIN ACTIVITY OVERVIEW SCREEN
  const activeDay = ACTIVITY_WEEK[selectedDayIdx] || ACTIVITY_WEEK[6];
  const isPartial = dataState === 'partial';

  return (
    <div className="px-4 pt-2 pb-8 space-y-3.5">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ color: palette.inkMuted }} className="text-xs">
            Movement & load
          </p>
          <h1
            style={{ color: palette.inkPrimary }}
            className="text-[24px] font-semibold tracking-[-0.02em] leading-tight"
          >
            Activity & stamina
          </h1>
        </div>
        <span
          style={{
            backgroundColor: palette.accentOrangeSoft,
            color: palette.accentOrange
          }}
          className="px-2.5 py-1 rounded-full text-xs font-semibold tabular-nums"
        >
          {activeDay.strain} strain
        </span>
      </div>

      {/* Key Activity Metrics Strip */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Active kcal', value: isPartial ? '410' : `${activeDay.kcal}` },
          { label: 'Zone mins', value: isPartial ? '28m' : `${activeDay.mins}m` },
          { label: 'Steps', value: '9,420' }
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              backgroundColor: palette.cardElevated,
              borderColor: palette.borderHairline
            }}
            className="p-3 rounded-2xl border"
          >
            <div style={{ color: palette.inkMuted }} className="text-[11px]">
              {stat.label}
            </div>
            <div
              style={{ color: palette.inkPrimary }}
              className="text-lg font-semibold tracking-[-0.02em] tabular-nums mt-0.5"
            >
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* 7-Day Strain vs 30-Day Range Chart */}
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border"
      >
        <div className="flex items-center justify-between mb-1">
          <h3 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            Weekly strain vs. personal range
          </h3>
          <span style={{ color: palette.inkMuted }} className="text-[11px] tabular-nums">
            {activeDay.date}: {activeDay.strain}
          </span>
        </div>
        <ActivityStrainBarChart
          days={ACTIVITY_WEEK}
          selectedDayIdx={selectedDayIdx}
          onSelectDay={setSelectedDayIdx}
          palette={palette}
        />
      </div>

      {/* Stamina vs Stress Load Balance Meter */}
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border"
      >
        <StaminaStressBalanceMeter staminaPct={68} stressPct={32} palette={palette} />
      </div>

      {/* 2 Tappable Insight Cards -> Push Detail Screens */}
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => onOpenDetail('timeline')}
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="w-full p-3.5 rounded-[18px] border flex items-center justify-between gap-3 text-left transition-colors hover:opacity-95"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                style={{ backgroundColor: palette.accentOrange }}
                className="w-2 h-2 rounded-full"
              />
              <span style={{ color: palette.inkPrimary }} className="text-[13.5px] font-semibold">
                Stamina & strain timeline
              </span>
            </div>
            <p style={{ color: palette.inkSecondary }} className="text-xs mt-0.5 truncate">
              Inspect hour-by-hour exertion and heart-rate zones
            </p>
          </div>
          <ChevronRight className="w-4 h-4 shrink-0" style={{ color: palette.inkMuted }} />
        </button>

        <button
          type="button"
          onClick={() => onOpenDetail('lifts')}
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="w-full p-3.5 rounded-[18px] border flex items-center justify-between gap-3 text-left transition-colors hover:opacity-95"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                style={{ backgroundColor: palette.sagePositive }}
                className="w-2 h-2 rounded-full"
              />
              <span style={{ color: palette.inkPrimary }} className="text-[13.5px] font-semibold">
                What lifted your stamina
              </span>
            </div>
            <p style={{ color: palette.inkSecondary }} className="text-xs mt-0.5 truncate">
              Morning movement added +15 pts over sedentary days
            </p>
          </div>
          <ChevronRight className="w-4 h-4 shrink-0" style={{ color: palette.inkMuted }} />
        </button>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * SCREEN 3: SLEEP + TAP-THROUGH DETAIL SCREEN
 * ============================================================================
 */
function SleepScreen({
  palette,
  dataState,
  showDetail,
  onOpenDetail,
  onBack,
  onOpenCheckIn,
  onConnectWearable,
  onSwitchToFull
}) {
  if (dataState === 'loading') {
    return <LoadingCalibrationState palette={palette} onSwitchToFull={onSwitchToFull} />;
  }
  if (dataState === 'empty') {
    return (
      <NoWearableConnectState
        palette={palette}
        onOpenCheckIn={onOpenCheckIn}
        onConnectWearable={onConnectWearable}
      />
    );
  }

  const isPartial = dataState === 'partial';

  // SLEEP DETAIL SCREEN: Sleep -> Recovery & overnight trend
  if (showDetail) {
    const w = 329;
    const h = 148;
    const padL = 12;
    const padR = 12;
    const padT = 16;
    const padB = 24;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const toX = (i) => padL + (i / (OVERNIGHT_TREND.length - 1)) * plotW;
    const toYHr = (v) => padT + (1 - (v - 45) / 25) * plotH;
    const toYHrv = (v) => padT + (1 - (v - 45) / 35) * plotH;

    const hrPath = OVERNIGHT_TREND.map(
      (d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toYHr(d.hr).toFixed(1)}`
    ).join(' ');
    const hrvPath = OVERNIGHT_TREND.map(
      (d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toYHrv(d.hrv).toFixed(1)}`
    ).join(' ');

    return (
      <div className="px-4 pt-2 pb-8 space-y-3.5">
        <button
          type="button"
          onClick={onBack}
          style={{ color: palette.inkPrimary }}
          className="inline-flex items-center gap-1 text-xs font-medium py-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Sleep</span>
        </button>

        <div>
          <h1
            style={{ color: palette.inkPrimary }}
            className="text-[22px] font-semibold tracking-[-0.02em] leading-tight"
          >
            Recovery & overnight trend
          </h1>
          <p style={{ color: palette.inkSecondary }} className="text-xs mt-1">
            Overnight resting heart rate and HRV stabilization
          </p>
        </div>

        <div
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="p-4 rounded-[20px] border"
        >
          <div className="flex items-center justify-between text-[11px] mb-2">
            <span style={{ color: palette.accentOrange }} className="font-medium">
              HRV curve (peak 74 ms)
            </span>
            <span style={{ color: palette.inkSecondary }}>
              Resting HR (low 51 bpm)
            </span>
          </div>

          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[148px] block">
            <path d={hrPath} fill="none" stroke={palette.slateNeutral} strokeWidth="2" strokeDasharray="3 3" />
            <path d={hrvPath} fill="none" stroke={palette.accentOrange} strokeWidth="2.4" />
            {OVERNIGHT_TREND.map((d, i) => (
              <text
                key={d.time}
                x={toX(i)}
                y={h - 6}
                textAnchor="middle"
                fill={palette.inkMuted}
                fontSize="10.5"
              >
                {d.time}
              </text>
            ))}
          </svg>
        </div>

        <div
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="p-4 rounded-[20px] border space-y-2.5"
        >
          <h3 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            Timing & consistency takeaways
          </h3>
          <p style={{ color: palette.inkSecondary }} className="text-xs leading-relaxed">
            Your lowest resting heart rate occurred at 3:00 am, indicating complete digestion and calm nervous system recovery before morning.
          </p>
          <p style={{ color: palette.inkSecondary }} className="text-xs leading-relaxed">
            Falling asleep before 11:15 pm adds an average of +22 minutes of restorative deep sleep across your 14-day history.
          </p>
        </div>
      </div>
    );
  }

  // MAIN SLEEP SCREEN
  const stages = [
    { name: 'Deep', dur: '1h 48m', pct: 23, color: palette.accentOrange },
    { name: 'REM', dur: '1h 54m', pct: 25, color: palette.sagePositive },
    { name: 'Light', dur: '3h 40m', pct: 48, color: palette.slateNeutral },
    { name: 'Awake', dur: '20m', pct: 4, color: palette.borderHairline }
  ];

  return (
    <div className="px-4 pt-2 pb-8 space-y-3.5">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ color: palette.inkMuted }} className="text-xs">
            Last night • 11:12 pm – 6:54 am
          </p>
          <h1
            style={{ color: palette.inkPrimary }}
            className="text-[24px] font-semibold tracking-[-0.02em] leading-tight"
          >
            Sleep architecture
          </h1>
        </div>
        <span
          style={{
            backgroundColor: palette.sagePositiveSoft,
            color: palette.sagePositive
          }}
          className="px-2.5 py-1 rounded-full text-xs font-semibold tabular-nums"
        >
          89% efficiency
        </span>
      </div>

      {/* Hero Sleep Duration Card */}
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border"
      >
        <div className="flex items-baseline justify-between">
          <div
            style={{ color: palette.inkPrimary }}
            className="text-[36px] font-semibold tracking-[-0.03em] tabular-nums leading-none"
          >
            {isPartial ? '7h 30m' : '7h 42m'}
          </div>
          <span style={{ color: palette.inkMuted }} className="text-xs">
            Target 7h 30m – 8h 15m
          </span>
        </div>
        <p style={{ color: palette.inkSecondary }} className="text-xs mt-2 leading-relaxed">
          {isPartial
            ? 'Estimated from phone sleep schedule. Pair a wearable to measure Deep, REM, and overnight HRV.'
            : 'Right inside your personal target window, supporting steady daytime energy.'}
        </p>

        {/* Segmented Stages Bar */}
        {!isPartial && (
          <div className="mt-4">
            <div className="w-full h-3 rounded-full overflow-hidden flex gap-0.5">
              {stages.map((st) => (
                <div
                  key={st.name}
                  style={{ width: `${st.pct}%`, backgroundColor: st.color }}
                  className="h-full"
                />
              ))}
            </div>
            <div className="grid grid-cols-4 gap-1.5 mt-3">
              {stages.map((st) => (
                <div key={st.name}>
                  <div className="flex items-center gap-1">
                    <span
                      style={{ backgroundColor: st.color }}
                      className="w-2 h-2 rounded-full shrink-0"
                    />
                    <span style={{ color: palette.inkMuted }} className="text-[11px]">
                      {st.name}
                    </span>
                  </div>
                  <div
                    style={{ color: palette.inkPrimary }}
                    className="text-xs font-semibold tabular-nums mt-0.5"
                  >
                    {st.dur}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 7-Day Consistency Range Chart */}
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border"
      >
        <div className="flex items-center justify-between mb-1">
          <h3 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            7-day consistency window
          </h3>
          <span style={{ color: palette.inkMuted }} className="text-[11px]">
            14-day target band
          </span>
        </div>
        <SleepConsistencyChart nights={SLEEP_WEEK} palette={palette} />
      </div>

      {/* Overnight Vitals + Tap-Through Detail Trigger */}
      {!isPartial ? (
        <>
          <div className="grid grid-cols-2 gap-2.5">
            <div
              style={{
                backgroundColor: palette.cardElevated,
                borderColor: palette.borderHairline
              }}
              className="p-3.5 rounded-[18px] border"
            >
              <span style={{ color: palette.inkMuted }} className="text-[11px]">
                Overnight resting HR
              </span>
              <div
                style={{ color: palette.inkPrimary }}
                className="text-xl font-semibold tabular-nums mt-0.5"
              >
                52 bpm
              </div>
              <span style={{ color: palette.sagePositive }} className="text-[11px] font-medium">
                -2 bpm vs baseline
              </span>
            </div>

            <div
              style={{
                backgroundColor: palette.cardElevated,
                borderColor: palette.borderHairline
              }}
              className="p-3.5 rounded-[18px] border"
            >
              <span style={{ color: palette.inkMuted }} className="text-[11px]">
                Overnight HRV
              </span>
              <div
                style={{ color: palette.inkPrimary }}
                className="text-xl font-semibold tabular-nums mt-0.5"
              >
                68 ms
              </div>
              <span style={{ color: palette.accentOrange }} className="text-[11px] font-medium">
                +6 ms vs baseline
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenDetail}
            style={{
              backgroundColor: palette.cardElevated,
              borderColor: palette.borderHairline
            }}
            className="w-full p-3.5 rounded-[18px] border flex items-center justify-between gap-3 text-left"
          >
            <div>
              <div style={{ color: palette.inkPrimary }} className="text-[13.5px] font-semibold">
                Recovery & overnight trend
              </div>
              <p style={{ color: palette.inkSecondary }} className="text-xs mt-0.5">
                Inspect overnight heart-rate nadir and HRV curve
              </p>
            </div>
            <ChevronRight className="w-4 h-4 shrink-0" style={{ color: palette.inkMuted }} />
          </button>
        </>
      ) : (
        <div
          style={{
            backgroundColor: palette.bgSecondary,
            borderColor: palette.borderHairline
          }}
          className="p-3.5 rounded-[18px] border flex items-center justify-between gap-2"
        >
          <p style={{ color: palette.inkSecondary }} className="text-xs">
            Pair Apple Watch, Oura, or Garmin to view overnight HRV and resting heart rate.
          </p>
          <button
            type="button"
            onClick={onConnectWearable}
            style={{
              backgroundColor: palette.btnPrimaryBg,
              color: palette.btnPrimaryText
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-medium shrink-0"
          >
            Connect
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * SCREEN 4: READINESS + TAP-THROUGH DETAIL SCREEN
 * ============================================================================
 */
function ReadinessScreen({
  palette,
  dataState,
  showDetail,
  onOpenDetail,
  onBack,
  onOpenCheckIn,
  onConnectWearable,
  onSwitchToFull
}) {
  const [selectedDayIdx, setSelectedDayIdx] = useState(6);
  const [syncing, setSyncing] = useState(false);

  if (dataState === 'loading') {
    return <LoadingCalibrationState palette={palette} onSwitchToFull={onSwitchToFull} />;
  }
  if (dataState === 'empty') {
    return (
      <NoWearableConnectState
        palette={palette}
        onOpenCheckIn={onOpenCheckIn}
        onConnectWearable={onConnectWearable}
      />
    );
  }

  const triggerSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 650);
  };

  // READINESS DETAIL SCREEN: Readiness -> Baseline & stress triggers
  if (showDetail) {
    const triggers = [
      {
        title: '20 min morning sunlight',
        impact: '+10 pts',
        positive: true,
        detail: 'Anchors circadian alertness and smooths afternoon stamina.'
      },
      {
        title: 'Caffeine after 3:00 pm',
        impact: '-11 pts',
        positive: false,
        detail: 'Observed on 4 days this month; shifts deep sleep later by ~35 min.'
      },
      {
        title: 'Back-to-back afternoon calls',
        impact: '-7 pts',
        positive: false,
        detail: 'Sustained seated blocks without a 5-min break elevate daytime stress load.'
      }
    ];

    return (
      <div className="px-4 pt-2 pb-8 space-y-3.5">
        <button
          type="button"
          onClick={onBack}
          style={{ color: palette.inkPrimary }}
          className="inline-flex items-center gap-1 text-xs font-medium py-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Readiness</span>
        </button>

        <div>
          <h1
            style={{ color: palette.inkPrimary }}
            className="text-[22px] font-semibold tracking-[-0.02em] leading-tight"
          >
            Baseline & stress triggers
          </h1>
          <p style={{ color: palette.inkSecondary }} className="text-xs mt-1">
            14-day personal ranges and nervous system buffers
          </p>
        </div>

        {/* 14-Day Personal Baseline Ranges */}
        <div
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="p-4 rounded-[20px] border space-y-2.5"
        >
          <h3 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            14-day personal baseline
          </h3>
          {[
            { label: 'HRV baseline window', val: '58 – 70 ms', current: '68 ms' },
            { label: 'Resting HR window', val: '51 – 55 bpm', current: '52 bpm' },
            { label: 'Cumulative sleep debt', val: '< 30 min', current: '15 min' }
          ].map((row) => (
            <div
              key={row.label}
              style={{ borderColor: palette.borderHairline }}
              className="flex items-center justify-between py-1.5 border-b last:border-b-0 text-xs"
            >
              <div>
                <div style={{ color: palette.inkPrimary }} className="font-medium">
                  {row.label}
                </div>
                <div style={{ color: palette.inkMuted }} className="text-[11px]">
                  Range {row.val}
                </div>
              </div>
              <span
                style={{ color: palette.accentOrange }}
                className="font-semibold tabular-nums"
              >
                {row.current}
              </span>
            </div>
          ))}
        </div>

        {/* Observed Stress Triggers & Recovery Buffers */}
        <div className="space-y-2">
          {triggers.map((t) => (
            <div
              key={t.title}
              style={{
                backgroundColor: palette.cardElevated,
                borderColor: palette.borderHairline
              }}
              className="p-3.5 rounded-[18px] border"
            >
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: palette.inkPrimary }} className="text-[13.5px] font-semibold">
                  {t.title}
                </span>
                <span
                  style={{
                    backgroundColor: t.positive
                      ? palette.sagePositiveSoft
                      : palette.slateNeutralSoft,
                    color: t.positive ? palette.sagePositive : palette.slateNeutral
                  }}
                  className="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums"
                >
                  {t.impact}
                </span>
              </div>
              <p style={{ color: palette.inkSecondary }} className="text-xs leading-relaxed mt-1">
                {t.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // MAIN READINESS SCREEN
  return (
    <div className="px-4 pt-2 pb-8 space-y-3.5">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ color: palette.inkMuted }} className="text-xs">
            Morning capacity
          </p>
          <h1
            style={{ color: palette.inkPrimary }}
            className="text-[24px] font-semibold tracking-[-0.02em] leading-tight"
          >
            Readiness
          </h1>
        </div>

        <button
          type="button"
          onClick={triggerSync}
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline,
            color: palette.inkSecondary
          }}
          className="px-2.5 py-1.5 rounded-full border text-[11px] inline-flex items-center gap-1.5"
        >
          <RefreshCw className={`w-3 h-3 ${syncing ? 'animate-spin' : ''}`} style={{ color: palette.sagePositive }} />
          <span>{syncing ? 'Syncing...' : 'Apple Health • Synced 4m ago'}</span>
        </button>
      </div>

      {/* Morning Readiness & Nervous System Balance Card */}
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border flex items-center justify-between gap-3"
      >
        <EnergyArcGauge
          score={82}
          label="Primed"
          sublabel="readiness"
          palette={palette}
        />
        <div className="flex-1 space-y-2">
          <h2
            style={{ color: palette.inkPrimary }}
            className="text-[15px] font-semibold tracking-[-0.01em] leading-snug"
          >
            Primed for steady output
          </h2>
          <p style={{ color: palette.inkSecondary }} className="text-xs leading-relaxed">
            Balanced overnight recovery keeps your nervous system stress load low heading into today.
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <span
              style={{
                backgroundColor: palette.accentOrangeSoft,
                color: palette.accentOrange
              }}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium"
            >
              Stamina: High
            </span>
            <span
              style={{
                backgroundColor: palette.sagePositiveSoft,
                color: palette.sagePositive
              }}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium"
            >
              Stress: Low
            </span>
          </div>
        </div>
      </div>

      {/* 7-Day Stamina vs Stress Comparative Trend Chart */}
      <div
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="p-4 rounded-[20px] border"
      >
        <div className="flex items-center justify-between mb-1">
          <h3 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            7-day stamina vs. stress load
          </h3>
          <span style={{ color: palette.inkMuted }} className="text-[11px]">
            Tap day
          </span>
        </div>
        <StaminaVsStressTrendChart
          series={READINESS_7DAY}
          selectedIdx={selectedDayIdx}
          onSelectIdx={setSelectedDayIdx}
          palette={palette}
        />
      </div>

      {/* Tap-Through Detail Trigger */}
      <button
        type="button"
        onClick={onOpenDetail}
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="w-full p-3.5 rounded-[18px] border flex items-center justify-between gap-3 text-left"
      >
        <div>
          <div style={{ color: palette.inkPrimary }} className="text-[13.5px] font-semibold">
            Baseline & stress triggers
          </div>
          <p style={{ color: palette.inkSecondary }} className="text-xs mt-0.5">
            View 14-day HRV bounds and observed daily triggers
          </p>
        </div>
        <ChevronRight className="w-4 h-4 shrink-0" style={{ color: palette.inkMuted }} />
      </button>
    </div>
  );
}

/**
 * ============================================================================
 * REALISTIC IPHONE 16 PRO SHELL (393PX x 852PX)
 * ============================================================================
 */
function IPhone16ProFrame({
  activeTab,
  onSelectTab,
  palette,
  children,
  overlayModal
}) {
  const navTabs = [
    { id: 'today', label: 'Today', icon: Zap },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'sleep', label: 'Sleep', icon: Moon },
    { id: 'readiness', label: 'Readiness', icon: Sun }
  ];

  return (
    <div
      style={{
        backgroundColor: palette.phoneBezel,
        boxShadow: '0 28px 70px -15px rgba(20, 20, 19, 0.35)'
      }}
      className="relative w-[393px] h-[852px] rounded-[54px] p-[11px] shrink-0 select-none"
    >
      {/* Inner iOS Screen Viewport */}
      <div
        style={{ backgroundColor: palette.bgPrimary }}
        className="relative w-full h-full rounded-[44px] overflow-hidden flex flex-col"
      >
        {/* iOS Status Bar + Dynamic Island */}
        <div
          style={{ backgroundColor: palette.bgPrimary }}
          className="relative h-[50px] shrink-0 px-7 pt-2 flex items-center justify-between z-20"
        >
          <span
            style={{ color: palette.inkPrimary }}
            className="text-[14px] font-semibold tracking-tight tabular-nums"
          >
            9:41
          </span>

          {/* Dynamic Island */}
          <div className="w-[116px] h-[32px] bg-black rounded-full flex items-center justify-end px-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#192338] border border-white/10" />
          </div>

          {/* Signal / Wi-Fi / Battery */}
          <div className="flex items-center gap-1.5" style={{ color: palette.inkPrimary }}>
            <div className="flex items-end gap-[1.5px] h-2.5">
              <span className="w-[2.5px] h-1 rounded-xs bg-current" />
              <span className="w-[2.5px] h-1.5 rounded-xs bg-current" />
              <span className="w-[2.5px] h-2 rounded-xs bg-current" />
              <span className="w-[2.5px] h-2.5 rounded-xs bg-current" />
            </div>
            <div className="w-[22px] h-[11px] rounded-[3.5px] border border-current p-[1.5px] flex items-center">
              <div className="w-full h-full rounded-[1.5px] bg-current" />
            </div>
          </div>
        </div>

        {/* Smooth Internal Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {children}
        </div>

        {/* Optional Modal Drawer inside Phone */}
        {overlayModal}

        {/* Bottom iOS Tab Bar + Home Indicator */}
        <div
          style={{
            backgroundColor: palette.cardElevated,
            borderColor: palette.borderHairline
          }}
          className="shrink-0 border-t pt-2 pb-2 px-3 z-20"
        >
          <div className="grid grid-cols-4 gap-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className="flex flex-col items-center justify-center py-1 gap-1 transition-colors"
                >
                  <Icon
                    className="w-[20px] h-[20px]"
                    strokeWidth={isActive ? 2.3 : 1.8}
                    style={{
                      color: isActive ? palette.accentOrange : palette.inkMuted
                    }}
                  />
                  <span
                    style={{
                      color: isActive ? palette.accentOrange : palette.inkMuted
                    }}
                    className={`text-[10.5px] ${isActive ? 'font-semibold' : 'font-medium'}`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* iOS Home Indicator */}
          <div className="mt-2 flex justify-center">
            <div
              style={{ backgroundColor: palette.inkPrimary }}
              className="w-[132px] h-[4.5px] rounded-full opacity-80"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * FIGMA SYSTEM & SPEC TOKENS INSPECTOR PANEL
 * ============================================================================
 */
function SpecTokensPanel({ isOpen, onClose, palette }) {
  const [copiedHex, setCopiedHex] = useState('');

  if (!isOpen) return null;

  const handleCopyHex = (hex) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(''), 1600);
  };

  return (
    <aside
      style={{
        backgroundColor: palette.cardElevated,
        borderColor: palette.borderHairline
      }}
      className="w-full lg:w-[330px] shrink-0 border-t lg:border-t-0 lg:border-l p-4 overflow-y-auto space-y-5"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 style={{ color: palette.inkPrimary }} className="text-sm font-semibold">
            Figma system & spec tokens
          </h2>
          <p style={{ color: palette.inkMuted }} className="text-[11px]">
            dojo. v1.0 mobile foundation
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          style={{
            backgroundColor: palette.bgSecondary,
            color: palette.inkPrimary
          }}
          className="px-2.5 py-1 rounded-lg text-xs font-medium"
        >
          Hide
        </button>
      </div>

      {/* Color Swatches */}
      <div className="space-y-2">
        <div style={{ color: palette.inkMuted }} className="text-xs font-medium">
          Color tokens (click to copy)
        </div>
        <div className="space-y-1.5">
          {SPEC_COLOR_SWATCHES.map((sw) => (
            <button
              key={sw.token}
              type="button"
              onClick={() => handleCopyHex(sw.hex)}
              style={{
                backgroundColor: palette.bgPrimary,
                borderColor: palette.borderHairline
              }}
              className="w-full p-2 rounded-xl border flex items-center justify-between gap-2 text-left transition-opacity hover:opacity-90"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-7 h-7 rounded-lg border shrink-0"
                  style={{
                    backgroundColor: sw.hex,
                    borderColor: palette.borderHairline
                  }}
                />
                <div className="min-w-0">
                  <div style={{ color: palette.inkPrimary }} className="text-xs font-medium truncate">
                    {sw.name}
                  </div>
                  <div style={{ color: palette.inkMuted }} className="text-[10.5px] truncate">
                    {sw.usage}
                  </div>
                </div>
              </div>
              <span
                style={{ color: palette.inkSecondary }}
                className="text-[11px] font-mono shrink-0"
              >
                {copiedHex === sw.hex ? 'Copied' : sw.hex}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Type Scale */}
      <div className="space-y-2">
        <div style={{ color: palette.inkMuted }} className="text-xs font-medium">
          Typography & sentence-case rules
        </div>
        <div
          style={{
            backgroundColor: palette.bgPrimary,
            borderColor: palette.borderHairline
          }}
          className="p-3 rounded-xl border space-y-2 text-xs"
        >
          <div className="flex justify-between">
            <span style={{ color: palette.inkPrimary }} className="font-semibold">
              Hero score
            </span>
            <span style={{ color: palette.inkMuted }} className="tabular-nums">
              38px • -0.03em tabular
            </span>
          </div>
          <div className="flex justify-between">
            <span style={{ color: palette.inkPrimary }} className="font-semibold">
              Screen heading
            </span>
            <span style={{ color: palette.inkMuted }} className="tabular-nums">
              24px • -0.02em
            </span>
          </div>
          <div className="flex justify-between">
            <span style={{ color: palette.inkPrimary }} className="font-semibold">
              Insight card title
            </span>
            <span style={{ color: palette.inkMuted }} className="tabular-nums">
              14px • -0.01em
            </span>
          </div>
          <div className="flex justify-between">
            <span style={{ color: palette.inkPrimary }} className="font-semibold">
              Body observation
            </span>
            <span style={{ color: palette.inkMuted }} className="tabular-nums">
              12px • 1.45 line-height
            </span>
          </div>
        </div>
      </div>

      {/* Layout & Radii */}
      <div className="space-y-2">
        <div style={{ color: palette.inkMuted }} className="text-xs font-medium">
          Layout & component tokens
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-xs">
          {[
            { k: 'Viewport', v: '393 × 852 px' },
            { k: 'Card radius', v: '20 px' },
            { k: 'Screen gutter', v: '16 px' },
            { k: 'Hairline stroke', v: '1 px solid' }
          ].map((item) => (
            <div
              key={item.k}
              style={{
                backgroundColor: palette.bgPrimary,
                borderColor: palette.borderHairline
              }}
              className="p-2.5 rounded-xl border"
            >
              <div style={{ color: palette.inkMuted }} className="text-[10.5px]">
                {item.k}
              </div>
              <div style={{ color: palette.inkPrimary }} className="font-semibold tabular-nums mt-0.5">
                {item.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

/**
 * ============================================================================
 * HIGH-DPI PNG SNAPSHOT EXPORTER (RENDERS ACTIVE SCREEN OR 3-SCREEN BOARD)
 * ============================================================================
 */
function exportDojoSnapshotPNG({ boardMode, activeTab, energyScore, palette, dataState }) {
  const isBoard = boardMode === 'board';
  const canvasW = isBoard ? 1560 : 680;
  const canvasH = 980;
  const dpr = 2;

  const canvas = document.createElement('canvas');
  canvas.width = canvasW * dpr;
  canvas.height = canvasH * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(dpr, dpr);

  // Studio canvas background
  ctx.fillStyle = palette.studioCanvas;
  ctx.fillRect(0, 0, canvasW, canvasH);

  // Header watermark
  ctx.fillStyle = palette.inkPrimary;
  ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('dojo.', 42, 46);

  ctx.fillStyle = palette.inkMuted;
  ctx.font = '500 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(
    isBoard
      ? `3-screen production board • ${palette.modeName} • ${dataState}`
      : `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} view • ${palette.modeName}`,
    106,
    45
  );

  const drawRoundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  };

  const renderPhoneCard = (px, py, screenTitle, subtitle, metricBig, metricSub, bars, note) => {
    const pw = 393;
    const ph = 852;

    // Bezel
    ctx.fillStyle = palette.phoneBezel;
    drawRoundRect(px, py, pw, ph, 52);
    ctx.fill();

    // Screen surface
    ctx.fillStyle = palette.bgPrimary;
    drawRoundRect(px + 10, py + 10, pw - 20, ph - 20, 43);
    ctx.fill();

    // Dynamic Island
    ctx.fillStyle = '#000000';
    drawRoundRect(px + pw / 2 - 56, py + 22, 112, 28, 14);
    ctx.fill();

    // Screen Title
    ctx.fillStyle = palette.inkMuted;
    ctx.font = '500 12px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(subtitle, px + 28, py + 84);

    ctx.fillStyle = palette.inkPrimary;
    ctx.font = '600 24px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(screenTitle, px + 28, py + 112);

    // Hero Metric Card
    ctx.fillStyle = palette.cardElevated;
    drawRoundRect(px + 26, py + 132, pw - 52, 148, 20);
    ctx.fill();
    ctx.strokeStyle = palette.borderHairline;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = palette.inkPrimary;
    ctx.font = '600 42px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(metricBig, px + 46, py + 194);

    ctx.fillStyle = palette.accentOrange;
    ctx.font = '600 13px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(metricSub, px + 46, py + 220);

    ctx.fillStyle = palette.inkSecondary;
    ctx.font = '400 12px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(note, px + 46, py + 250);

    // Chart Card
    ctx.fillStyle = palette.cardElevated;
    drawRoundRect(px + 26, py + 298, pw - 52, 210, 20);
    ctx.fill();
    ctx.strokeStyle = palette.borderHairline;
    ctx.stroke();

    // Baseline band
    ctx.fillStyle = palette.bgSecondary;
    drawRoundRect(px + 44, py + 356, pw - 88, 52, 8);
    ctx.fill();

    // Bars
    const barAreaW = pw - 96;
    const step = barAreaW / bars.length;
    bars.forEach((val, i) => {
      const bh = (val / 100) * 124;
      const bx = px + 48 + i * step + 6;
      const by = py + 472 - bh;
      ctx.fillStyle = i === bars.length - 1 ? palette.accentOrange : palette.inkPrimary;
      drawRoundRect(bx, by, Math.max(14, step - 14), bh, 6);
      ctx.fill();
    });

    // Insight Cards
    [
      { t: 'Morning outdoor run', d: '+16 pts lift vs 14-day baseline' },
      { t: '7h 42m restorative sleep', d: '1h 48m deep sleep supported focus' }
    ].forEach((card, idx) => {
      const cy = py + 526 + idx * 82;
      ctx.fillStyle = palette.cardElevated;
      drawRoundRect(px + 26, cy, pw - 52, 70, 18);
      ctx.fill();
      ctx.strokeStyle = palette.borderHairline;
      ctx.stroke();

      ctx.fillStyle = palette.inkPrimary;
      ctx.font = '600 14px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(card.t, px + 44, cy + 28);

      ctx.fillStyle = palette.inkSecondary;
      ctx.font = '400 12px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(card.d, px + 44, cy + 49);
    });
  };

  if (isBoard) {
    renderPhoneCard(
      90,
      82,
      'Activity & stamina',
      'Movement & load',
      '68 strain',
      'Balanced load • 9,420 steps',
      [62, 74, 48, 71, 81, 58, 68],
      'Afternoon walk lifted stamina by +14 pts'
    );
    renderPhoneCard(
      583,
      82,
      'Sleep architecture',
      'Last night • 89% efficiency',
      '7h 42m',
      'Inside 7h 30m – 8h 15m target',
      [72, 78, 67, 76, 71, 81, 77],
      'Overnight resting HR 52 bpm • HRV 68 ms'
    );
    renderPhoneCard(
      1076,
      82,
      'Readiness',
      'Morning capacity',
      '82 score',
      'Primed for steady output',
      [76, 81, 74, 82, 80, 85, 84],
      'Apple Health • Synced 4m ago'
    );
  } else {
    const titleMap = {
      today: ['Your energy today', 'Monday, Dec 14', `${energyScore} pts`, '+6 pts vs 14-day baseline'],
      activity: ['Activity & stamina', 'Movement & load', '68 strain', 'Balanced aerobic strain'],
      sleep: ['Sleep architecture', 'Last night', '7h 42m', '89% restorative efficiency'],
      readiness: ['Readiness', 'Morning capacity', '82 score', 'Primed for steady output']
    };
    const [t, sub, big, mSub] = titleMap[activeTab] || titleMap.today;
    renderPhoneCard(
      143,
      82,
      t,
      sub,
      big,
      mSub,
      [72, 88, 85, 81, 79, 84, 86],
      'Calm, observational daily energy guidance'
    );
  }

  const link = document.createElement('a');
  link.download = isBoard ? 'dojo-3-screen-board.png' : `dojo-${activeTab}-ios.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

/**
 * ============================================================================
 * MAIN APPLICATION: DOJO. IOS HEALTH & ENERGY VISUALIZATION PROTOTYPE
 * ============================================================================
 */
export default function App() {
  // Outer Studio Controls
  const [themeMode, setThemeMode] = useState('light'); // 'light' | 'dark'
  const [boardMode, setBoardMode] = useState('single'); // 'single' | 'board'
  const [dataState, setDataState] = useState('full'); // 'full' | 'partial' | 'empty' | 'loading'
  const [specOpen, setSpecOpen] = useState(true);
  const [toast, setToast] = useState('');

  // Single Interactive Phone Navigation & Detail States
  const [activeTab, setActiveTab] = useState('today');
  const [activityDetail, setActivityDetail] = useState(null); // null | 'timeline' | 'lifts'
  const [sleepDetail, setSleepDetail] = useState(false);
  const [readinessDetail, setReadinessDetail] = useState(false);
  const [checkInOpen, setCheckInOpen] = useState(false);

  // Independent Detail States for the 3-Screen Production Board phones
  const [boardActivityDetail, setBoardActivityDetail] = useState(null);
  const [boardSleepDetail, setBoardSleepDetail] = useState(false);
  const [boardReadinessDetail, setBoardReadinessDetail] = useState(false);

  // Interactive User Energy & Check-in State
  const [energyScore, setEnergyScore] = useState(84);
  const [timelinePoints, setTimelinePoints] = useState(INITIAL_TIMELINE_POINTS);
  const [drivers, setDrivers] = useState(INITIAL_DRIVERS);

  const palette = DESIGN_TOKENS[themeMode];

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 2400);
  }, []);

  // Keyboard Escape closes check-in drawer
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && checkInOpen) setCheckInOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [checkInOpen]);

  // Handle Quick Check-In submission
  const handleSaveCheckIn = ({ energyLevel, tags, habit }) => {
    const deltaNum =
      energyLevel === 'Charged' ? 4 : energyLevel === 'Steady' ? 2 : -4;
    const nextScore = Math.max(55, Math.min(98, energyScore + deltaNum));
    setEnergyScore(nextScore);

    // Update afternoon timeline point with live check-in note
    const tagSummary = tags.length > 0 ? tags.join(', ') : energyLevel;
    setTimelinePoints((prev) =>
      prev.map((pt, idx) =>
        idx === 3
          ? {
              ...pt,
              energy: Math.max(55, Math.min(96, pt.energy + deltaNum)),
              note: `Check-in: ${energyLevel} (${tagSummary}) • ${habit}`
            }
          : pt
      )
    );

    const isDrain = energyLevel === 'Low' || habit === 'Late caffeine';
    const newDriver = {
      id: `checkin-${Date.now()}`,
      title: `${habit} (${energyLevel.toLowerCase()})`,
      delta: isDrain ? '-5 pts' : '+7 pts',
      type: isDrain ? 'drain' : 'lift',
      detail: `Logged via quick check-in with ${tagSummary.toLowerCase()} signals`
    };

    setDrivers((prev) => [newDriver, ...prev.slice(0, 3)]);
    notify('Check-in logged to your daily timeline');
  };

  const handleConnectWearable = () => {
    setDataState('full');
    notify('Apple Health connected • Synced baseline');
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setActivityDetail(null);
    setSleepDetail(false);
    setReadinessDetail(false);
  };

  const handleExportPNG = () => {
    exportDojoSnapshotPNG({
      boardMode,
      activeTab,
      energyScore,
      palette,
      dataState
    });
    notify(
      boardMode === 'board'
        ? 'Exported 3-screen board PNG'
        : `Exported ${activeTab} screen PNG`
    );
  };

  return (
    <div
      style={{
        backgroundColor: palette.studioCanvas,
        color: palette.inkPrimary
      }}
      className="min-h-screen w-full flex flex-col font-sans antialiased transition-colors duration-200"
    >
      {/* ====================================================================
          OUTER STUDIO BAR (BRAND, BOARD MODE, LIGHT/DARK PREVIEW, SPEC & PNG)
      ==================================================================== */}
      <header
        style={{
          backgroundColor: palette.cardElevated,
          borderColor: palette.borderHairline
        }}
        className="sticky top-0 z-30 border-b px-4 py-2.5 flex flex-wrap items-center justify-between gap-3"
      >
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span
              style={{ backgroundColor: palette.accentOrange }}
              className="w-2.5 h-2.5 rounded-full"
            />
            <span
              style={{ color: palette.inkPrimary }}
              className="text-lg font-bold tracking-[-0.03em]"
            >
              dojo.
            </span>
          </div>
          <span
            style={{
              backgroundColor: palette.bgSecondary,
              color: palette.inkSecondary
            }}
            className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-xs font-medium"
          >
            iOS energy & health design system
          </span>
        </div>

        {/* Presentation & Theme Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Single Interactive Phone vs 3-Screen Production Board */}
          <div
            style={{
              backgroundColor: palette.bgSecondary,
              borderColor: palette.borderHairline
            }}
            className="p-0.5 rounded-xl border inline-flex items-center"
          >
            {[
              { id: 'single', label: 'Single interactive phone' },
              { id: 'board', label: '3-screen production board' }
            ].map((view) => {
              const active = boardMode === view.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => setBoardMode(view.id)}
                  style={{
                    backgroundColor: active ? palette.cardElevated : 'transparent',
                    color: active ? palette.inkPrimary : palette.inkMuted
                  }}
                  className="px-3 py-1.5 rounded-[10px] text-xs font-medium transition-all"
                >
                  {view.label}
                </button>
              );
            })}
          </div>

          {/* Light Mode (Default) vs Dark Mode Preview */}
          <button
            type="button"
            onClick={() => setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'))}
            style={{
              backgroundColor: palette.bgSecondary,
              borderColor: palette.borderHairline,
              color: palette.inkPrimary
            }}
            className="px-3 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5"
          >
            {themeMode === 'light' ? (
              <Sun className="w-3.5 h-3.5" style={{ color: palette.accentOrange }} />
            ) : (
              <Moon className="w-3.5 h-3.5" style={{ color: palette.accentOrange }} />
            )}
            <span>
              {themeMode === 'light' ? 'Light mode (default)' : 'Dark mode preview'}
            </span>
          </button>

          {/* Figma System & Spec Tokens Drawer Toggle */}
          <button
            type="button"
            onClick={() => setSpecOpen((prev) => !prev)}
            style={{
              backgroundColor: specOpen ? palette.inkPrimary : palette.bgSecondary,
              color: specOpen ? palette.btnPrimaryText : palette.inkPrimary,
              borderColor: palette.borderHairline
            }}
            className="px-3 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Spec tokens</span>
          </button>

          {/* Capture Screen PNG */}
          <button
            type="button"
            onClick={handleExportPNG}
            style={{
              backgroundColor: palette.accentOrange,
              color: '#FFFFFF'
            }}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm hover:opacity-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Capture screen PNG</span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          STUDIO WORKSPACE: STATE SWITCHER + IPHONE STAGE + SPEC PANEL
      ==================================================================== */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Main Mobile Presentation Stage */}
        <main className="flex-1 overflow-y-auto px-4 py-5 flex flex-col items-center">
          {/* 4 Required Product & Edge State Pill Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-center gap-1.5">
            {DATA_STATES.map((st) => {
              const active = dataState === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setDataState(st.id)}
                  style={{
                    backgroundColor: active ? palette.btnPrimaryBg : palette.cardElevated,
                    color: active ? palette.btnPrimaryText : palette.inkSecondary,
                    borderColor: active ? palette.btnPrimaryBg : palette.borderHairline
                  }}
                  className="px-3.5 py-1.5 rounded-full border text-xs font-medium transition-all"
                >
                  {st.label}
                </button>
              );
            })}
          </div>

          {/* Toast Feedback Banner */}
          {toast && (
            <div
              style={{
                backgroundColor: palette.inkPrimary,
                color: palette.btnPrimaryText
              }}
              className="mb-4 px-3.5 py-1.5 rounded-full text-xs font-medium shadow-md"
            >
              {toast}
            </div>
          )}

          {/* SINGLE INTERACTIVE PHONE VS. 3-SCREEN PRODUCTION BOARD */}
          {boardMode === 'single' ? (
            <div className="flex flex-col items-center">
              <IPhone16ProFrame
                activeTab={activeTab}
                onSelectTab={handleTabChange}
                palette={palette}
                overlayModal={
                  <QuickCheckInDrawer
                    isOpen={checkInOpen}
                    onClose={() => setCheckInOpen(false)}
                    onSaveCheckIn={handleSaveCheckIn}
                    palette={palette}
                  />
                }
              >
                {activeTab === 'today' && (
                  <TodayScreen
                    palette={palette}
                    dataState={dataState}
                    energyScore={energyScore}
                    timelinePoints={timelinePoints}
                    drivers={drivers}
                    onOpenCheckIn={() => setCheckInOpen(true)}
                    onConnectWearable={handleConnectWearable}
                    onSwitchToFull={() => setDataState('full')}
                  />
                )}

                {activeTab === 'activity' && (
                  <ActivityScreen
                    palette={palette}
                    dataState={dataState}
                    detailView={activityDetail}
                    onOpenDetail={(view) => setActivityDetail(view)}
                    onBack={() => setActivityDetail(null)}
                    onOpenCheckIn={() => setCheckInOpen(true)}
                    onConnectWearable={handleConnectWearable}
                    onSwitchToFull={() => setDataState('full')}
                  />
                )}

                {activeTab === 'sleep' && (
                  <SleepScreen
                    palette={palette}
                    dataState={dataState}
                    showDetail={sleepDetail}
                    onOpenDetail={() => setSleepDetail(true)}
                    onBack={() => setSleepDetail(false)}
                    onOpenCheckIn={() => setCheckInOpen(true)}
                    onConnectWearable={handleConnectWearable}
                    onSwitchToFull={() => setDataState('full')}
                  />
                )}

                {activeTab === 'readiness' && (
                  <ReadinessScreen
                    palette={palette}
                    dataState={dataState}
                    showDetail={readinessDetail}
                    onOpenDetail={() => setReadinessDetail(true)}
                    onBack={() => setReadinessDetail(false)}
                    onOpenCheckIn={() => setCheckInOpen(true)}
                    onConnectWearable={handleConnectWearable}
                    onSwitchToFull={() => setDataState('full')}
                  />
                )}
              </IPhone16ProFrame>

              <p style={{ color: palette.inkMuted }} className="text-xs mt-3 text-center">
                Interactive iOS 393 × 852 pt prototype • Tap cards to explore detail views or log a check-in
              </p>
            </div>
          ) : (
            /* 3-SCREEN PRODUCTION BOARD (Activity, Sleep & Readiness Side-by-Side) */
            <div className="w-full flex flex-col items-center">
              <div className="flex flex-wrap xl:flex-nowrap items-start justify-center gap-6">
                {/* Phone 1: Activity */}
                <div className="flex flex-col items-center gap-2">
                  <span style={{ color: palette.inkSecondary }} className="text-xs font-medium">
                    01 • Activity & stamina (tap cards for detail views)
                  </span>
                  <IPhone16ProFrame
                    activeTab="activity"
                    onSelectTab={(tab) => {
                      setBoardMode('single');
                      handleTabChange(tab);
                    }}
                    palette={palette}
                  >
                    <ActivityScreen
                      palette={palette}
                      dataState={dataState}
                      detailView={boardActivityDetail}
                      onOpenDetail={(v) => setBoardActivityDetail(v)}
                      onBack={() => setBoardActivityDetail(null)}
                      onOpenCheckIn={() => {
                        setBoardMode('single');
                        setCheckInOpen(true);
                      }}
                      onConnectWearable={handleConnectWearable}
                      onSwitchToFull={() => setDataState('full')}
                    />
                  </IPhone16ProFrame>
                </div>

                {/* Phone 2: Sleep */}
                <div className="flex flex-col items-center gap-2">
                  <span style={{ color: palette.inkSecondary }} className="text-xs font-medium">
                    02 • Sleep architecture & overnight recovery
                  </span>
                  <IPhone16ProFrame
                    activeTab="sleep"
                    onSelectTab={(tab) => {
                      setBoardMode('single');
                      handleTabChange(tab);
                    }}
                    palette={palette}
                  >
                    <SleepScreen
                      palette={palette}
                      dataState={dataState}
                      showDetail={boardSleepDetail}
                      onOpenDetail={() => setBoardSleepDetail(true)}
                      onBack={() => setBoardSleepDetail(false)}
                      onOpenCheckIn={() => {
                        setBoardMode('single');
                        setCheckInOpen(true);
                      }}
                      onConnectWearable={handleConnectWearable}
                      onSwitchToFull={() => setDataState('full')}
                    />
                  </IPhone16ProFrame>
                </div>

                {/* Phone 3: Readiness */}
                <div className="flex flex-col items-center gap-2">
                  <span style={{ color: palette.inkSecondary }} className="text-xs font-medium">
                    03 • Morning readiness & stress balance
                  </span>
                  <IPhone16ProFrame
                    activeTab="readiness"
                    onSelectTab={(tab) => {
                      setBoardMode('single');
                      handleTabChange(tab);
                    }}
                    palette={palette}
                  >
                    <ReadinessScreen
                      palette={palette}
                      dataState={dataState}
                      showDetail={boardReadinessDetail}
                      onOpenDetail={() => setBoardReadinessDetail(true)}
                      onBack={() => setBoardReadinessDetail(false)}
                      onOpenCheckIn={() => {
                        setBoardMode('single');
                        setCheckInOpen(true);
                      }}
                      onConnectWearable={handleConnectWearable}
                      onSwitchToFull={() => setDataState('full')}
                    />
                  </IPhone16ProFrame>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Collapsible Right-Side Figma System & Spec Tokens Panel */}
        <SpecTokensPanel
          isOpen={specOpen}
          onClose={() => setSpecOpen(false)}
          palette={palette}
        />
      </div>
    </div>
  );
}