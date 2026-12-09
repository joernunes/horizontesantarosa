import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'mark' | 'image' | 'horizontal';
  theme?: 'dark' | 'light' | 'auto';
  showText?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export default function Logo({
  className = '',
  variant = 'horizontal',
  theme = 'auto',
  showText = true,
  size = 'md',
}: LogoProps) {
  // Size metrics
  const emblemSizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  const textSizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
    xl: 'text-2xl',
  };

  // Cormorant tem altura de x menor: um passo acima para igualar o peso visual.
  const serifSizes = {
    xs: 'text-sm',
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  const subTextSizes = {
    xs: 'text-[8px] tracking-wider',
    sm: 'text-[9px] tracking-widest',
    md: 'text-[11px] tracking-[0.2em]',
    lg: 'text-xs tracking-[0.25em]',
    xl: 'text-sm tracking-[0.3em]',
  };

  const titleColor =
    theme === 'dark'
      ? 'text-white'
      : theme === 'light'
      ? 'text-[#0e6833]'
      : 'text-inherit';

  const subColor =
    theme === 'dark'
      ? 'text-sky-300'
      : 'text-[#1a88e1]';

  // If using the official image directly
  if (variant === 'image') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <img
          src="/images/logo.jpg"
          alt="Horizonte Santa Rosa Logo"
          referrerPolicy="no-referrer"
          className={`${emblemSizes[size]} object-contain rounded-full shadow-sm`}
        />
        {showText && (
          <div className="ml-2.5 flex flex-col leading-none">
            <span className={`font-serif font-semibold tracking-normal ${titleColor} ${serifSizes[size]}`}>
              Horizonte
            </span>
            <span className={`font-sans font-semibold uppercase ${subColor} ${subTextSizes[size]} mt-0.5`}>
              SANTA ROSA
            </span>
          </div>
        )}
      </div>
    );
  }

  // Pure SVG emblem matching the official brand artwork
  const EmblemSvg = (
    <svg
      viewBox="0 0 120 120"
      className={`${emblemSizes[size]} shrink-0`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Horizonte Santa Rosa Crest"
    >
      {/* Outer circular badge frame */}
      <circle
        cx="60"
        cy="56"
        r="44"
        stroke="#0e6833"
        strokeWidth="6"
        className="transition-colors"
      />

      {/* Left Palm Tree */}
      <g id="palm-left">
        {/* Curved trunk */}
        <path
          d="M48 80 C48 65 52 50 56 40"
          stroke="#0e6833"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Palm fronds */}
        <path
          d="M56 40 C44 32 32 36 28 44 C34 40 44 42 56 40 Z"
          fill="#0e6833"
        />
        <path
          d="M56 40 C42 22 52 14 58 20 C54 28 55 36 56 40 Z"
          fill="#0e6833"
        />
        <path
          d="M56 40 C66 26 78 28 80 36 C74 34 66 36 56 40 Z"
          fill="#0e6833"
        />
        <path
          d="M56 40 C40 46 34 56 38 64 C42 56 48 50 56 40 Z"
          fill="#0e6833"
        />
      </g>

      {/* Right Palm Tree */}
      <g id="palm-right">
        {/* Curved trunk */}
        <path
          d="M66 80 C67 68 70 54 74 46"
          stroke="#0e6833"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Fronds */}
        <path
          d="M74 46 C66 40 60 42 58 48 C62 46 68 47 74 46 Z"
          fill="#0e6833"
        />
        <path
          d="M74 46 C70 34 78 30 82 34 C80 39 79 43 74 46 Z"
          fill="#0e6833"
        />
        <path
          d="M74 46 C84 38 92 42 94 48 C88 46 82 46 74 46 Z"
          fill="#0e6833"
        />
        <path
          d="M74 46 C82 52 86 60 84 66 C82 58 78 54 74 46 Z"
          fill="#0e6833"
        />
      </g>

      {/* Azure Ocean Waves (overlapping curved swooshes) */}
      <path
        d="M24 84 C38 72 52 74 68 85 C84 94 100 86 108 78 C94 88 80 84 64 74 C48 66 36 72 24 84 Z"
        fill="#1a88e1"
      />
      <path
        d="M32 94 C46 86 58 87 72 96 C86 103 98 97 104 90 C92 97 80 94 68 86 C54 78 44 84 32 94 Z"
        fill="#1a88e1"
        opacity="0.9"
      />
    </svg>
  );

  if (variant === 'mark') {
    return <div className={`inline-block ${className}`}>{EmblemSvg}</div>;
  }

  if (variant === 'full') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {EmblemSvg}
        {showText && (
          <div className="mt-3 flex flex-col items-center leading-tight">
            <span className={`font-serif font-semibold tracking-normal ${titleColor} ${serifSizes[size]}`}>
              Horizonte
            </span>
            <span className={`font-sans font-semibold uppercase ${subColor} ${subTextSizes[size]} mt-1`}>
              SANTA ROSA
            </span>
          </div>
        )}
      </div>
    );
  }

  // Default: Horizontal brand lockup
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {EmblemSvg}
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-extrabold tracking-tight ${titleColor} ${textSizes[size]}`}>
            Horizonte
          </span>
          <span className={`font-sans font-semibold uppercase ${subColor} ${subTextSizes[size]} mt-0.5`}>
            SANTA ROSA
          </span>
        </div>
      )}
    </div>
  );
}
