import React from 'react';
import { storeConfig } from '../data/storeConfig';

export function BrandMark({ tone = 'light', compact = false }) {
  const isLight = tone === 'light';
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex items-center justify-center rounded-full border ${
          compact ? 'h-9 w-9' : 'h-10 w-10'
        } ${
          isLight
            ? 'border-gold-400/70 bg-forest-900/70 text-gold-300'
            : 'border-gold-500/70 bg-forest-800 text-gold-300'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className={compact ? 'h-5 w-5' : 'h-6 w-6'} fill="none">
          <path
            d="M18 6c-6 5.5-9.5 11.5-9.5 17.5a9.5 9.5 0 0 0 19 0C27.5 17.5 24 11.5 18 6Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M18 12.5V28M18 19l-4.2 3.8M18 22.2l4.2 3.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.18em] ${
            compact ? 'text-lg' : 'text-xl'
          } ${isLight ? 'text-cream-50' : 'text-forest-900'}`}
        >
          {storeConfig.brandName}
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.2em] uppercase ${
              isLight ? 'text-gold-300/90' : 'text-forest-700/80'
            }`}
          >
            Telugu Kitchen
          </span>
        )}
      </span>
    </span>
  );
}
