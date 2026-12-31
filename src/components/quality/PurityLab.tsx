import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Check, RotateCcw, X } from 'lucide-react';
import {
  PURITY_LAB_SPICES,
  type PuritySpiceId,
  type PurityTestMode,
} from '../../data/purityLab';
import { SITE_INFO } from '../../data/site';

gsap.registerPlugin(useGSAP);

interface ParticleSeed {
  id: number;
  startX: number;
  endX: number;
  endY: number;
  size: number;
  rotate: number;
  delay: number;
  duration: number;
  alt: boolean;
}

const PARTICLES: ParticleSeed[] = [
  { id: 0, startX: 112, endX: 74, endY: 256, size: 3.1, rotate: 22, delay: 0.0, duration: 1.45, alt: false },
  { id: 1, startX: 128, endX: 92, endY: 260, size: 2.8, rotate: -34, delay: 0.08, duration: 1.6, alt: true },
  { id: 2, startX: 141, endX: 112, endY: 263, size: 3.4, rotate: 14, delay: 0.04, duration: 1.5, alt: false },
  { id: 3, startX: 121, endX: 130, endY: 264, size: 2.6, rotate: 48, delay: 0.14, duration: 1.7, alt: true },
  { id: 4, startX: 136, endX: 148, endY: 262, size: 3.2, rotate: -18, delay: 0.1, duration: 1.55, alt: false },
  { id: 5, startX: 150, endX: 168, endY: 259, size: 2.9, rotate: 31, delay: 0.18, duration: 1.65, alt: true },
  { id: 6, startX: 118, endX: 184, endY: 255, size: 3.0, rotate: -42, delay: 0.22, duration: 1.75, alt: false },
  { id: 7, startX: 133, endX: 84, endY: 252, size: 2.5, rotate: 15, delay: 0.26, duration: 1.55, alt: true },
  { id: 8, startX: 126, endX: 103, endY: 258, size: 3.3, rotate: -25, delay: 0.16, duration: 1.48, alt: false },
  { id: 9, startX: 144, endX: 124, endY: 255, size: 2.7, rotate: 60, delay: 0.28, duration: 1.62, alt: true },
  { id: 10, startX: 115, endX: 142, endY: 257, size: 3.1, rotate: -12, delay: 0.34, duration: 1.58, alt: false },
  { id: 11, startX: 138, endX: 158, endY: 254, size: 2.6, rotate: 38, delay: 0.3, duration: 1.72, alt: true },
  { id: 12, startX: 129, endX: 176, endY: 256, size: 3.0, rotate: -28, delay: 0.38, duration: 1.68, alt: false },
  { id: 13, startX: 123, endX: 96, endY: 251, size: 2.4, rotate: 52, delay: 0.42, duration: 1.52, alt: true },
  { id: 14, startX: 147, endX: 134, endY: 252, size: 2.9, rotate: -19, delay: 0.46, duration: 1.64, alt: false },
  { id: 15, startX: 131, endX: 164, endY: 250, size: 2.5, rotate: 27, delay: 0.5, duration: 1.7, alt: true },
  { id: 16, startX: 119, endX: 116, endY: 254, size: 2.8, rotate: -48, delay: 0.54, duration: 1.5, alt: false },
  { id: 17, startX: 140, endX: 152, endY: 251, size: 2.6, rotate: 12, delay: 0.58, duration: 1.62, alt: true },
  { id: 18, startX: 127, endX: 79, endY: 258, size: 2.4, rotate: 33, delay: 0.2, duration: 1.66, alt: true },
  { id: 19, startX: 135, endX: 188, endY: 258, size: 2.5, rotate: -30, delay: 0.36, duration: 1.74, alt: false },
];

export function PurityLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedSpiceId, setSelectedSpiceId] = useState<PuritySpiceId>('chilli');
  const [testMode, setTestMode] = useState<PurityTestMode | null>(null);
  const [runCounter, setRunCounter] = useState(0);

  const activeSpice = useMemo(
    () => PURITY_LAB_SPICES.find((spice) => spice.id === selectedSpiceId) ?? PURITY_LAB_SPICES[0],
    [selectedSpiceId]
  );

  const activeOutcome = testMode ? activeSpice[testMode] : null;

  const handleSelectSpice = (spiceId: PuritySpiceId) => {
    setSelectedSpiceId(spiceId);
    setTestMode(null);
    setRunCounter((count) => count + 1);
  };

  const handleRunTest = (mode: PurityTestMode) => {
    setTestMode(mode);
    setRunCounter((count) => count + 1);
  };

  const handleReset = () => {
    setTestMode(null);
    setRunCounter((count) => count + 1);
  };

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const waterTint = containerRef.current?.querySelector<SVGRectElement>('.lab-water-tint');
      const dyeStreaks = containerRef.current?.querySelectorAll<SVGPathElement>('.lab-dye-streak');
      const cloudLayer = containerRef.current?.querySelector<SVGEllipseElement>('.lab-cloud-haze');
      const sedimentLayer = containerRef.current?.querySelector<SVGPathElement>('.lab-sediment-bed');
      const particleEls = containerRef.current?.querySelectorAll<SVGElement>('.lab-particle');

      if (!testMode || !activeOutcome) {
        gsap.set(waterTint ?? [], { fill: '#dff0f6', fillOpacity: 0.22 });
        gsap.set(dyeStreaks ?? [], { opacity: 0, strokeDashoffset: 180 });
        gsap.set(cloudLayer ?? [], { opacity: 0, scaleY: 0.6, transformOrigin: 'center bottom' });
        gsap.set(sedimentLayer ?? [], { opacity: 0, scaleY: 0.2, transformOrigin: 'center bottom' });
        gsap.set(particleEls ?? [], { opacity: 0, x: 0, y: 0 });
        return;
      }

      if (reducedMotion) {
        gsap.set(waterTint ?? [], {
          fill: activeOutcome.waterFill,
          fillOpacity: activeOutcome.waterOpacity,
        });
        gsap.set(dyeStreaks ?? [], {
          opacity: activeOutcome.streakOpacity * 0.75,
          strokeDashoffset: 0,
        });
        gsap.set(cloudLayer ?? [], {
          opacity: activeOutcome.cloudOpacity,
          scaleY: 1,
          transformOrigin: 'center bottom',
        });
        gsap.set(sedimentLayer ?? [], {
          opacity: activeOutcome.sedimentOpacity,
          scaleY: 1,
          transformOrigin: 'center bottom',
        });
        particleEls?.forEach((el, index) => {
          const seed = PARTICLES[index];
          if (!seed) return;
          gsap.set(el, {
            opacity: 0.95,
            x: seed.endX - seed.startX,
            y: seed.endY - 40,
            rotate: seed.rotate,
            transformOrigin: 'center center',
          });
        });
        return;
      }

      // 1. Animate falling spice particles entering the meniscus and settling cleanly
      particleEls?.forEach((el, index) => {
        const seed = PARTICLES[index];
        if (!seed) return;
        gsap.fromTo(
          el,
          {
            opacity: 0,
            x: 0,
            y: 0,
            rotate: 0,
            transformOrigin: 'center center',
          },
          {
            opacity: 0.96,
            x: seed.endX - seed.startX,
            y: seed.endY - 40,
            rotate: seed.rotate,
            duration: seed.duration,
            delay: seed.delay,
            ease: testMode === 'pure' ? 'power2.out' : 'power1.inOut',
          }
        );
      });

      // 2. Smoothly transition liquid tint inside the glass
      if (waterTint) {
        gsap.to(waterTint, {
          fill: activeOutcome.waterFill,
          fillOpacity: activeOutcome.waterOpacity,
          duration: testMode === 'adulterated' ? 1.35 : 1.5,
          delay: 0.2,
          ease: 'power2.out',
        });
      }

      // 3. Swirling artificial dye streaks for adulterated tests
      if (dyeStreaks && activeOutcome.streakOpacity > 0) {
        gsap.fromTo(
          dyeStreaks,
          {
            opacity: 0,
            strokeDashoffset: 180,
          },
          {
            opacity: activeOutcome.streakOpacity,
            strokeDashoffset: 0,
            duration: 1.45,
            delay: 0.18,
            stagger: 0.12,
            ease: 'power2.out',
          }
        );
      } else if (dyeStreaks) {
        gsap.set(dyeStreaks, { opacity: 0, strokeDashoffset: 180 });
      }

      // 4. Cloudy haze expansion for adulterated turmeric/cumin/chilli
      if (cloudLayer) {
        gsap.fromTo(
          cloudLayer,
          {
            opacity: 0,
            scaleY: 0.35,
            transformOrigin: 'center top',
          },
          {
            opacity: activeOutcome.cloudOpacity,
            scaleY: 1,
            duration: 1.55,
            delay: 0.25,
            ease: 'power2.out',
          }
        );
      }

      // 5. Sediment layer resting cleanly along the bottom curvature of the glass
      if (sedimentLayer) {
        gsap.fromTo(
          sedimentLayer,
          {
            opacity: 0,
            scaleY: 0.15,
            transformOrigin: 'center bottom',
          },
          {
            opacity: activeOutcome.sedimentOpacity,
            scaleY: 1,
            duration: 1.1,
            delay: 0.85,
            ease: 'power2.out',
          }
        );
      }
    },
    { scope: containerRef, dependencies: [selectedSpiceId, testMode, runCounter], revertOnUpdate: true }
  );

  return (
    <div ref={containerRef} className="space-y-8 sm:space-y-10">
      {/* Bilingual Header */}
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-sans text-[12px] sm:text-[13px] font-semibold tracking-[0.04em] text-brand-gold">
          INTERACTIVE PURITY LAB • <span lang="gu">ઘરે બેઠા શુદ્ધતા તપાસો</span>
        </p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] text-brand-cream text-balance">
          Test Purity in a Glass of Water
        </h2>
        <p className="mt-4 max-w-[60ch] mx-auto font-sans text-sm sm:text-base leading-[1.65] text-brand-cream-muted">
          Select Chilli, Turmeric, or Cumin below to see how pure {SITE_INFO.brandName} behaves in water versus adulterated spices (based on standard home water tests).
        </p>
      </div>

      {/* 3 Spice Selector Pills */}
      <div
        role="group"
        aria-label="Choose a spice to test in water"
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
      >
        {PURITY_LAB_SPICES.map((spice) => {
          const isSelected = spice.id === selectedSpiceId;
          return (
            <button
              key={spice.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectSpice(spice.id)}
              className={[
                'inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 font-sans text-sm font-semibold whitespace-nowrap cursor-pointer transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold',
                isSelected
                  ? 'bg-brand-gold text-brand-dark border-brand-gold'
                  : 'bg-white/[0.04] text-brand-cream border-brand-border-dark hover:border-brand-gold/60 hover:text-brand-gold',
              ].join(' ')}
            >
              <span
                aria-hidden="true"
                className={['h-2.5 w-2.5 rounded-full shrink-0 border border-black/20', spice.swatchClass].join(' ')}
              />
              <span>
                {spice.labelEn} (<span lang="gu">{spice.labelGu}</span>)
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Simulation Stage */}
      <div className="mx-auto max-w-4xl rounded-2xl border border-brand-border-dark bg-[radial-gradient(ellipse_at_50%_38%,rgba(215,166,56,0.11)_0%,rgba(255,255,255,0.02)_46%,rgba(18,11,8,0.55)_100%)] px-4 py-8 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          {/* Centre 3D-Look Glass Tumbler */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[260px]">
              <svg
                viewBox="0 0 260 320"
                role="img"
                aria-label={
                  activeOutcome
                    ? `${activeSpice.labelEn} ${testMode === 'pure' ? `pure ${SITE_INFO.brandName}` : 'adulterated spice'} water test glass showing ${activeOutcome.titleEn}`
                    : `Clear glass of water ready to test ${activeSpice.labelEn}`
                }
                className="block h-auto w-full overflow-visible"
              >
                <defs>
                  {/* Contact table shadow */}
                  <radialGradient id="labTableShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.68" />
                    <stop offset="65%" stopColor="#000000" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                  </radialGradient>

                  {/* Glass body subtle tint */}
                  <linearGradient id="labGlassWall" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
                    <stop offset="14%" stopColor="#ffffff" stopOpacity="0.06" />
                    <stop offset="50%" stopColor="#f3ebdd" stopOpacity="0.03" />
                    <stop offset="86%" stopColor="#ffffff" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.32" />
                  </linearGradient>

                  {/* Thick glass base gradient */}
                  <linearGradient id="labGlassBase" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f3ebdd" stopOpacity="0.32" />
                    <stop offset="55%" stopColor="#d7a638" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.36" />
                  </linearGradient>

                  {/* Specular vertical reflection */}
                  <linearGradient id="labHighlightLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
                  </linearGradient>

                  <linearGradient id="labHighlightRight" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
                    <stop offset="60%" stopColor="#ffffff" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
                  </linearGradient>

                  {/* Curved interior water clip */}
                  <clipPath id="labWaterClip">
                    <path d="M56 106 L204 106 L193 252 Q192 269 130 270 Q68 269 67 252 Z" />
                  </clipPath>

                  {/* Cloud blur */}
                  <filter id="labCloudBlur" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="10" />
                  </filter>

                  {/* Subtle dye streak blur */}
                  <filter id="labStreakBlur" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3.2" />
                  </filter>
                </defs>

                {/* Ground contact shadow */}
                <ellipse cx="130" cy="291" rx="88" ry="18" fill="url(#labTableShadow)" />

                {/* Back rim of tumbler */}
                <ellipse
                  cx="130"
                  cy="64"
                  rx="82"
                  ry="16"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(243,235,221,0.34)"
                  strokeWidth="1.5"
                />

                {/* Outer glass background wall */}
                <path
                  d="M48 64 L62 266 Q63 288 130 289 Q197 288 198 266 L212 64"
                  fill="url(#labGlassWall)"
                  stroke="rgba(243,235,221,0.28)"
                  strokeWidth="1.5"
                />

                {/* Liquid clipped cleanly inside the tumbler */}
                <g clipPath="url(#labWaterClip)">
                  {/* Base clear water sheen */}
                  <rect x="52" y="102" width="156" height="172" fill="#e5f2f7" fillOpacity="0.16" />

                  {/* Animated liquid tint layer */}
                  <rect
                    className="lab-water-tint"
                    x="52"
                    y="102"
                    width="156"
                    height="172"
                    fill="#dff0f6"
                    fillOpacity="0.22"
                  />

                  {/* Cloudy haze for adulterated spice */}
                  <ellipse
                    className="lab-cloud-haze"
                    cx="130"
                    cy="185"
                    rx="72"
                    ry="84"
                    fill={activeOutcome?.waterFill ?? '#dff0f6'}
                    opacity="0"
                    filter="url(#labCloudBlur)"
                  />

                  {/* Swirling chemical dye streaks (only shown on adulterated tests) */}
                  <g filter="url(#labStreakBlur)">
                    <path
                      className="lab-dye-streak"
                      d="M110 108 C100 144, 128 168, 114 206 C106 228, 92 246, 86 266"
                      fill="none"
                      stroke={activeOutcome?.streakColor ?? 'transparent'}
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray="180"
                      strokeDashoffset="180"
                      opacity="0"
                    />
                    <path
                      className="lab-dye-streak"
                      d="M132 108 C148 140, 118 176, 138 214 C148 234, 152 248, 146 268"
                      fill="none"
                      stroke={activeOutcome?.streakColor ?? 'transparent'}
                      strokeWidth="11"
                      strokeLinecap="round"
                      strokeDasharray="180"
                      strokeDashoffset="180"
                      opacity="0"
                    />
                    <path
                      className="lab-dye-streak"
                      d="M152 108 C164 138, 144 166, 162 204 C172 224, 178 242, 174 266"
                      fill="none"
                      stroke={activeOutcome?.streakColor ?? 'transparent'}
                      strokeWidth="7.5"
                      strokeLinecap="round"
                      strokeDasharray="180"
                      strokeDashoffset="180"
                      opacity="0"
                    />
                  </g>

                  {/* Bottom sediment bed */}
                  <path
                    className="lab-sediment-bed"
                    d="M65 256 Q104 244 130 247 Q156 244 195 256 L194 270 Q130 274 66 270 Z"
                    fill={activeOutcome?.sedimentColor ?? activeSpice.pure.sedimentColor}
                    opacity="0"
                  />
                </g>

                {/* Liquid meniscus surface */}
                <ellipse
                  cx="130"
                  cy="106"
                  rx="74"
                  ry="12.5"
                  fill={activeOutcome ? activeOutcome.waterFill : '#dff0f6'}
                  fillOpacity={activeOutcome ? Math.min(activeOutcome.waterOpacity + 0.12, 0.72) : 0.28}
                  stroke="rgba(255,255,255,0.48)"
                  strokeWidth="1.2"
                />

                {/* Falling spice particles */}
                <g>
                  {PARTICLES.map((seed) => {
                    const shape = activeOutcome?.particleShape ?? activeSpice.pure.particleShape;
                    const color = seed.alt
                      ? (activeOutcome?.particleAltColor ?? activeSpice.pure.particleAltColor)
                      : (activeOutcome?.particleColor ?? activeSpice.pure.particleColor);

                    if (shape === 'seed') {
                      return (
                        <ellipse
                          key={seed.id}
                          className="lab-particle"
                          cx={seed.startX}
                          cy={40}
                          rx={seed.size * 1.45}
                          ry={seed.size * 0.62}
                          fill={color}
                          opacity="0"
                        />
                      );
                    }

                    return (
                      <circle
                        key={seed.id}
                        className="lab-particle"
                        cx={seed.startX}
                        cy={40}
                        r={shape === 'dust' ? seed.size * 0.78 : seed.size}
                        fill={color}
                        opacity="0"
                      />
                    );
                  })}
                </g>

                {/* Thick glass optical base */}
                <path
                  d="M65 256 Q130 272 195 256 L198 267 Q197 288 130 289 Q63 288 62 267 Z"
                  fill="url(#labGlassBase)"
                  stroke="rgba(243,235,221,0.32)"
                  strokeWidth="1.2"
                />

                {/* Curved glass base highlight arc */}
                <path
                  d="M78 273 Q130 284 182 273"
                  fill="none"
                  stroke="rgba(255,255,255,0.36)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Front curved glass reflections */}
                <path
                  d="M62 78 L73 255"
                  fill="none"
                  stroke="url(#labHighlightLeft)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M76 80 L84 248"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M196 80 L185 252"
                  fill="none"
                  stroke="url(#labHighlightRight)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Crisp front rim highlight */}
                <path
                  d="M48 64 Q130 84 212 64"
                  fill="none"
                  stroke="rgba(255,255,255,0.58)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="mt-2 font-sans text-xs text-brand-cream-muted">
              {activeSpice.labelEn} (<span lang="gu">{activeSpice.labelGu}</span>)
              {testMode ? (
                <>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className={testMode === 'pure' ? 'text-brand-gold font-semibold' : 'text-[#ff8a80] font-semibold'}>
                    {testMode === 'pure' ? `Pure ${SITE_INFO.brandName}` : 'Adulterated Sample'}
                  </span>
                </>
              ) : (
                <>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>Ready to test</span>
                </>
              )}
            </p>
          </div>

          {/* Controls & Bilingual Result Card */}
          <div className="md:col-span-6 space-y-5">
            {/* 2 Action Buttons */}
            <div className="flex flex-col gap-3">
              <button
                type="button"
                aria-pressed={testMode === 'pure'}
                onClick={() => handleRunTest('pure')}
                className={[
                  'inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg border px-5 py-3 font-sans text-sm sm:text-base font-semibold cursor-pointer transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold',
                  testMode === 'pure'
                    ? 'bg-brand-green text-brand-cream border-brand-gold ring-1 ring-inset ring-brand-gold/50'
                    : 'bg-brand-green/90 text-brand-cream border-brand-cream/25 hover:bg-brand-green',
                ].join(' ')}
              >
                <Check className="h-5 w-5 shrink-0 text-brand-gold" aria-hidden="true" />
                <span>
                  Pure {SITE_INFO.brandName} Test (<span lang="gu">શુદ્ધ {SITE_INFO.brandNameGu}</span>)
                </span>
              </button>

              <button
                type="button"
                aria-pressed={testMode === 'adulterated'}
                onClick={() => handleRunTest('adulterated')}
                className={[
                  'inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg border px-5 py-3 font-sans text-sm sm:text-base font-semibold cursor-pointer transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold',
                  testMode === 'adulterated'
                    ? 'bg-brand-red text-brand-cream border-brand-gold ring-1 ring-inset ring-brand-gold/50'
                    : 'bg-transparent text-brand-cream border-brand-red/80 hover:bg-brand-red/20',
                ].join(' ')}
              >
                <X className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  Adulterated Spice (<span lang="gu">ભેળસેળવાળો મસાલો</span>)
                </span>
              </button>

              {testMode ? (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 self-center rounded-md px-4 py-2 font-sans text-xs font-semibold text-brand-cream-muted hover:text-brand-gold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Glass</span>
                </button>
              ) : null}
            </div>

            {/* Bilingual Result Card */}
            <div
              role="status"
              aria-live="polite"
              className={[
                'rounded-xl border p-5 sm:p-6 transition-colors duration-200',
                testMode === 'pure'
                  ? 'border-brand-gold/50 bg-brand-green/35 text-brand-cream'
                  : testMode === 'adulterated'
                    ? 'border-brand-red/70 bg-brand-red/20 text-brand-cream'
                    : 'border-brand-border-dark bg-white/[0.03] text-brand-cream-muted',
              ].join(' ')}
            >
              {activeOutcome ? (
                <div className="space-y-3">
                  <p
                    className={[
                      'font-sans text-xs font-semibold tracking-[0.04em]',
                      testMode === 'pure' ? 'text-brand-gold' : 'text-[#ffb4ab]',
                    ].join(' ')}
                  >
                    {activeOutcome.titleEn} · <span lang="gu">{activeOutcome.titleGu}</span>
                  </p>
                  <p className="font-sans text-sm sm:text-[15px] leading-[1.65] text-brand-cream">
                    {activeOutcome.messageEn}
                  </p>
                  <p lang="gu" className="font-sans text-sm leading-[1.7] text-brand-cream/90 border-t border-brand-cream/15 pt-3">
                    {activeOutcome.messageGu}
                  </p>
                </div>
              ) : (
                <div className="space-y-2 text-center md:text-left">
                  <p className="font-serif text-lg font-semibold text-brand-cream">
                    Choose a test above to drop {activeSpice.labelEn} into the glass
                  </p>
                  <p lang="gu" className="font-sans text-sm text-brand-cream-muted">
                    પાણીમાં {activeSpice.labelGu} નાખવા માટે ઉપરનું બટન દબાવો.
                  </p>
                </div>
              )}
            </div>

            <p className="font-sans text-xs leading-relaxed text-brand-cream-muted text-center md:text-left">
              Try this same simple water test at home with any {SITE_INFO.brandName} pack.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
