import React, { useCallback, useEffect, useState } from 'react';
import { mediaConfig } from '../data/mediaConfig';
import { storeConfig } from '../data/storeConfig';

/**
 * Deterministic golden spice-dust / flour particles positioned around the centre crest.
 */
const DUST_PARTICLES = [
  { left: '12%', top: '68%', size: 4, dx: '12px', dur: '3.6s', delay: '0.05s' },
  { left: '19%', top: '34%', size: 3, dx: '-9px', dur: '3.2s', delay: '0.35s' },
  { left: '26%', top: '76%', size: 5, dx: '14px', dur: '4.1s', delay: '0.15s' },
  { left: '34%', top: '24%', size: 3, dx: '7px', dur: '3.4s', delay: '0.55s' },
  { left: '42%', top: '80%', size: 4, dx: '-11px', dur: '3.8s', delay: '0.25s' },
  { left: '49%', top: '18%', size: 3, dx: '10px', dur: '3.1s', delay: '0.45s' },
  { left: '57%', top: '74%', size: 5, dx: '-13px', dur: '4.0s', delay: '0.1s' },
  { left: '65%', top: '26%', size: 4, dx: '9px', dur: '3.5s', delay: '0.5s' },
  { left: '72%', top: '64%', size: 4, dx: '-10px', dur: '3.3s', delay: '0.2s' },
  { left: '80%', top: '32%', size: 3, dx: '8px', dur: '3.9s', delay: '0.4s' },
  { left: '86%', top: '60%', size: 3, dx: '-8px', dur: '3.4s', delay: '0.3s' },
  { left: '22%', top: '52%', size: 2, dx: '6px', dur: '2.9s', delay: '0.5s' },
  { left: '77%', top: '78%', size: 2, dx: '-7px', dur: '3.0s', delay: '0.3s' },
  { left: '46%', top: '42%', size: 2, dx: '5px', dur: '3.2s', delay: '0.6s' },
];

function checkReducedMotion() {
  try {
    return Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  } catch {
    return false;
  }
}

export function IntroOverlay() {
  const [reducedMotion] = useState(checkReducedMotion);
  const [phase, setPhase] = useState('visible'); // 'visible' | 'exiting' | 'done'
  const [step, setStep] = useState(reducedMotion ? 3 : 0);

  const finishIntro = useCallback(() => {
    setPhase((current) => (current === 'done' ? 'done' : 'exiting'));
  }, []);

  useEffect(() => {
    if (phase !== 'visible') return undefined;

    if (reducedMotion) {
      // Calm, static welcome fade without sliding/particles for reduced-motion preference
      const quickExit = window.setTimeout(finishIntro, 1100);
      const onKey = (e) => {
        if (e.key === 'Escape') finishIntro();
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.clearTimeout(quickExit);
        window.removeEventListener('keydown', onKey);
      };
    }

    // Choreographed luxury opening sequence
    const s1 = window.setTimeout(() => setStep(1), 60);   // Rings + crest emblem + wordmark
    const s2 = window.setTimeout(() => setStep(2), 620);  // Gold hairline + tagline
    const s3 = window.setTimeout(() => setStep(3), 1200); // Telugu flourish + Hyderabad sublabel
    const exitTimer = window.setTimeout(finishIntro, mediaConfig.intro.durationMs);

    const onKey = (e) => {
      if (e.key === 'Escape') finishIntro();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(s1);
      window.clearTimeout(s2);
      window.clearTimeout(s3);
      window.clearTimeout(exitTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [phase, reducedMotion, finishIntro]);

  useEffect(() => {
    if (phase !== 'exiting') return undefined;
    const removeTimer = window.setTimeout(
      () => setPhase('done'),
      reducedMotion ? 250 : mediaConfig.intro.exitTransitionMs
    );
    return () => window.clearTimeout(removeTimer);
  }, [phase, reducedMotion]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exiting';

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={`Welcome to ${storeConfig.brandName}`}
      className={`fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-cream-100 px-6 text-center transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? 'opacity-0 scale-[1.03] pointer-events-none duration-700'
          : 'opacity-100 scale-100 duration-500'
      }`}
    >
      {/* Subtle heritage radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(194, 149, 59, 0.20) 0%, rgba(250, 246, 238, 0.92) 52%, rgba(243, 236, 224, 1) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Forest-green edge curtain accents that gently soften away on exit */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-forest-900 via-gold-500 to-forest-900 transition-opacity duration-700 ${
          step >= 1 && !isExiting ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Outer & inner royal botanical frame rings */}
      <div
        className={`pointer-events-none absolute h-[320px] w-[320px] sm:h-[490px] sm:w-[490px] rounded-full border border-gold-400/30 transition-all duration-[1200ms] ease-out ${
          step >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute h-[256px] w-[256px] sm:h-[395px] sm:w-[395px] rounded-full border border-dashed border-gold-500/25 transition-all duration-[1300ms] ease-out delay-100 ${
          step >= 1 ? 'opacity-100 scale-100 rotate-12' : 'opacity-0 scale-75 rotate-0'
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute h-[220px] w-[220px] sm:h-[340px] sm:w-[340px] rounded-full border border-forest-800/12 transition-all duration-[1000ms] ease-out delay-150 ${
          step >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
        aria-hidden="true"
      />

      {/* Delicate golden flour / spice-dust particles */}
      {!reducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {DUST_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="intro-dust-particle absolute rounded-full bg-gold-500/60"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--drift-x': p.dx,
                '--drift-dur': p.dur,
                '--drift-delay': p.delay,
                opacity: 0,
              }}
            />
          ))}
        </div>
      )}

      {/* Subtle corner gold flourishes */}
      <div
        className={`pointer-events-none hidden sm:block absolute left-8 top-8 h-12 w-12 border-l border-t border-gold-500/40 transition-all duration-700 ${
          step >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none hidden sm:block absolute right-8 bottom-8 h-12 w-12 border-r border-b border-gold-500/40 transition-all duration-700 ${
          step >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
        aria-hidden="true"
      />

      {/* Accessible Skip Intro button */}
      <button
        type="button"
        onClick={finishIntro}
        className="absolute right-5 top-5 sm:right-8 sm:top-7 z-20 rounded-full border border-forest-800/20 bg-cream-50/95 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-900 shadow-sm transition-colors hover:border-gold-500 hover:bg-forest-800 hover:text-cream-50"
      >
        Skip Intro
      </button>

      {/* Centrepiece Royal Reveal Sequence */}
      <div className="relative z-10 flex flex-col items-center max-w-xl">
        {/* Emblem with gentle golden halo */}
        <div className="relative flex items-center justify-center">
          <div
            className={`absolute -inset-3 rounded-full bg-gold-400/20 blur-xl transition-all duration-1000 ${
              step >= 1 ? 'opacity-100 scale-110' : 'opacity-0 scale-75'
            }`}
            aria-hidden="true"
          />
          <div
            className={`relative flex h-[72px] w-[72px] sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-gold-400/80 bg-forest-800 text-gold-300 shadow-elevated transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              step >= 1 ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-4'
            }`}
          >
            <svg viewBox="0 0 36 36" className="h-9 w-9 sm:h-10 sm:w-10" fill="none" aria-hidden="true">
              <path
                d="M18 6c-6 5.5-9.5 11.5-9.5 17.5a9.5 9.5 0 0 0 19 0C27.5 17.5 24 11.5 18 6Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M18 12.5V28M18 19l-4.2 3.8M18 22.2l4.2 3.2"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Brand Wordmark */}
        <h2
          className={`mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.24em] text-forest-900 pl-[0.24em] transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-100 ${
            step >= 1 ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
          }`}
        >
          {storeConfig.brandName}
        </h2>

        {/* Expanding gold hairline */}
        <div
          className={`mt-5 h-px w-48 sm:w-64 origin-center bg-gradient-to-r from-transparent via-gold-500 to-transparent transition-all duration-[800ms] ease-out ${
            step >= 2 ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
          aria-hidden="true"
        />

        {/* Tagline */}
        <p
          className={`mt-5 font-serif italic text-xl sm:text-2xl lg:text-[28px] text-gold-700 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-100 ${
            step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {mediaConfig.intro.tagline}
        </p>

        {/* Telugu heritage accent */}
        {mediaConfig.intro.teluguAccent && (
          <p
            className={`mt-2 text-xs sm:text-sm font-medium tracking-wide text-forest-800/80 transition-all duration-700 ease-out ${
              step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            {mediaConfig.intro.teluguAccent}
          </p>
        )}

        {/* Subtle botanical emblem + sublabel */}
        <div
          className={`mt-5 flex items-center gap-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-forest-800/75 transition-all duration-700 ease-out delay-100 ${
            step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <span className="h-px w-6 bg-gold-500/65" aria-hidden="true" />
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 text-gold-600"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 21c0-6 4.5-10.5 9-12-1.5 5-5.5 10-9 12ZM12 21c0-6-4.5-10.5-9-12 1.5 5 5.5 10 9 12Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span>{mediaConfig.intro.sublabel}</span>
          <span className="h-px w-6 bg-gold-500/65" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom gold progress rule */}
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-forest-900/10" aria-hidden="true">
        <div
          className={`h-full origin-left bg-gradient-to-r from-forest-800 via-gold-500 to-gold-300 transition-transform ease-linear ${
            step >= 1 ? 'scale-x-100' : 'scale-x-0'
          }`}
          style={{
            transitionDuration: `${reducedMotion ? 1100 : mediaConfig.intro.durationMs}ms`,
          }}
        />
      </div>
    </div>
  );
}
