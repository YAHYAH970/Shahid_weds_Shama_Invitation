import {motion, useReducedMotion} from 'motion/react';
import React from 'react';

interface LanternProps {
  chainLength?: number;
  scale?: number;
  delay?: number;
  swayRange?: number;
  className?: string;
}

export const HangingLantern: React.FC<LanternProps> = ({
  chainLength = 42,
  scale = 1,
  delay = 0,
  swayRange = 2.6,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={`origin-top pointer-events-none select-none ${className}`}
      style={{transform: `scale(${scale})`}}
      animate={
        prefersReduced
          ? undefined
          : {
              rotate: [-swayRange, swayRange, -swayRange],
            }
      }
      transition={{
        duration: 5.8 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      <svg
        width="48"
        height={chainLength + 84}
        viewBox={`0 0 48 ${chainLength + 84}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`goldBody-${delay}`} x1="0" y1="0" x2="48" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8E7A6" />
            <stop offset="35%" stopColor="#D3A947" />
            <stop offset="70%" stopColor="#8E691B" />
            <stop offset="100%" stopColor="#E6C770" />
          </linearGradient>
          <radialGradient id={`lanternGlow-${delay}`} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#F5C95C" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D49A2A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Suspension Chain */}
        <line
          x1="24"
          y1="0"
          x2="24"
          y2={chainLength}
          stroke={`url(#goldBody-${delay})`}
          strokeWidth="1.5"
          strokeDasharray="2.5 2.5"
        />
        <circle cx="24" cy={chainLength} r="2.5" stroke={`url(#goldBody-${delay})`} strokeWidth="1.2" />

        <g transform={`translate(0, ${chainLength})`}>
          {/* Warm Inner Aura */}
          <motion.circle
            cx="24"
            cy="42"
            r="22"
            fill={`url(#lanternGlow-${delay})`}
            animate={prefersReduced ? undefined : {opacity: [0.65, 1, 0.7]}}
            transition={{duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay}}
          />

          {/* Dome Cap */}
          <path
            d="M24 4 C20 10, 14 14, 12 20 L36 20 C34 14, 28 10, 24 4 Z"
            fill={`url(#goldBody-${delay})`}
            stroke="#FFF2C2"
            strokeWidth="0.6"
          />
          <circle cx="24" cy="3.5" r="1.5" fill="#FBEBB0" />
          <rect x="10" y="20" width="28" height="3" rx="1.2" fill={`url(#goldBody-${delay})`} />

          {/* Lantern Glass Chamber */}
          <path
            d="M12 23 L10 54 L14 62 L34 62 L38 54 L36 23 Z"
            fill="#FFF3C4"
            fillOpacity="0.22"
            stroke={`url(#goldBody-${delay})`}
            strokeWidth="1.4"
          />
          {/* Filigree Arch Ribs */}
          <path
            d="M17 23 L16 62 M24 23 L24 62 M31 23 L32 62"
            stroke={`url(#goldBody-${delay})`}
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />
          <path
            d="M13 31 Q18.5 25 24 31 Q29.5 25 35 31"
            stroke={`url(#goldBody-${delay})`}
            strokeWidth="0.9"
            fill="none"
          />
          {/* Inner Flame */}
          <ellipse cx="24" cy="43" rx="3.2" ry="6.5" fill="#FFF7D4" />
          <ellipse cx="24" cy="44" rx="1.6" ry="3.6" fill="#FFCA57" />

          {/* Lower Base & Tassel Finial */}
          <rect x="12" y="62" width="24" height="2.8" rx="1" fill={`url(#goldBody-${delay})`} />
          <path d="M15 65 L24 75 L33 65 Z" fill={`url(#goldBody-${delay})`} />
          <circle cx="24" cy="78.5" r="2" fill="#E9CA72" />
        </g>
      </svg>
    </motion.div>
  );
};

interface JasmineSprayProps {
  flip?: boolean;
  className?: string;
}

export const JasmineSpray: React.FC<JasmineSprayProps> = ({flip = false, className = ''}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={`pointer-events-none select-none ${className}`}
      style={{transform: flip ? 'scaleX(-1)' : undefined}}
      initial={prefersReduced ? undefined : {opacity: 0, scale: 0.94}}
      animate={prefersReduced ? undefined : {opacity: 1, scale: 1}}
      transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
    >
      <svg
        width="136"
        height="190"
        viewBox="0 0 136 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="leafEmerald" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6E9E56" />
            <stop offset="55%" stopColor="#2F663C" />
            <stop offset="100%" stopColor="#133D26" />
          </linearGradient>
          <linearGradient id="leafGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F9E9AD" />
            <stop offset="55%" stopColor="#C89F40" />
            <stop offset="100%" stopColor="#7C5916" />
          </linearGradient>
          <radialGradient id="petalIvory" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#F8F4E6" />
            <stop offset="100%" stopColor="#DFD5B6" />
          </radialGradient>
        </defs>

        {/* Graceful Botanical Stems */}
        <path
          d="M54 176 C56 140, 62 104, 72 68 C78 46, 86 28, 96 14"
          stroke="url(#leafGold)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M60 124 C44 106, 28 96, 16 86"
          stroke="url(#leafGold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M66 98 C84 94, 102 88, 118 78"
          stroke="url(#leafGold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Emerald & Gold Leaves */}
        <path d="M52 146 C32 142, 22 128, 20 116 C34 118, 46 130, 52 146 Z" fill="url(#leafEmerald)" />
        <path d="M62 138 C78 134, 94 142, 102 154 C84 156, 70 148, 62 138 Z" fill="url(#leafGold)" />
        <path d="M40 108 C22 104, 12 94, 8 82 C24 84, 34 94, 40 108 Z" fill="url(#leafEmerald)" />
        <path d="M74 88 C92 78, 108 78, 122 86 C106 96, 88 96, 74 88 Z" fill="url(#leafEmerald)" />
        <path d="M68 68 C52 54, 46 40, 48 26 C62 34, 68 50, 68 68 Z" fill="url(#leafGold)" />
        <path d="M84 44 C98 34, 110 34, 120 40 C108 50, 96 50, 84 44 Z" fill="url(#leafEmerald)" />

        {/* Gold Buds along Upper Stem */}
        <ellipse cx="96" cy="14" rx="4" ry="7" transform="rotate(18 96 14)" fill="url(#leafGold)" />
        <ellipse cx="83" cy="27" rx="3.5" ry="6" transform="rotate(-12 83 27)" fill="url(#petalIvory)" stroke="#C9A24D" strokeWidth="0.6" />

        {/* Secondary Upper Blossom */}
        <g transform="translate(88, 56) scale(0.74)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M0 0 C-7 -12, -5 -24, 0 -28 C5 -24, 7 -12, 0 0 Z"
              fill="url(#petalIvory)"
              stroke="#C9A24D"
              strokeWidth="0.7"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="5" fill="#D4A93F" />
          <circle cx="0" cy="0" r="2.5" fill="#FFF7D6" />
        </g>

        {/* Primary Focal Jasmine Blossom */}
        <g transform="translate(62, 108)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M0 0 C-9 -14, -7 -29, 0 -34 C7 -29, 9 -14, 0 0 Z"
              fill="url(#petalIvory)"
              stroke="#C9A24D"
              strokeWidth="0.8"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="6.5" fill="#C9982E" />
          <circle cx="0" cy="0" r="3.4" fill="#FFF8DC" />
        </g>

        {/* Lower Side Blossom */}
        <g transform="translate(28, 134) scale(0.62)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M0 0 C-7 -12, -5 -24, 0 -28 C5 -24, 7 -12, 0 0 Z"
              fill="url(#petalIvory)"
              stroke="#C9A24D"
              strokeWidth="0.8"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="4.8" fill="#D4A93F" />
        </g>
      </svg>
    </motion.div>
  );
};

export const OrnamentalDivider: React.FC<{dark?: boolean; className?: string}> = ({
  dark = false,
  className = '',
}) => {
  const strokeMain = dark ? '#E2C36B' : '#B68A28';
  const strokeSoft = dark ? 'rgba(226,195,107,0.45)' : 'rgba(182,138,40,0.45)';

  return (
    <div className={`flex items-center justify-center gap-3 w-full max-w-xs mx-auto ${className}`} aria-hidden="true">
      <div className="h-px flex-1" style={{background: `linear-gradient(to right, transparent, ${strokeSoft})`}} />
      <svg width="78" height="22" viewBox="0 0 78 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M4 11 C14 11, 18 4, 26 7 C30 8.5, 32 11, 39 11 C46 11, 48 8.5, 52 7 C60 4, 64 11, 74 11"
          stroke={strokeMain}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M14 11 C20 15, 28 17, 39 11 C50 17, 58 15, 64 11"
          stroke={strokeSoft}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path d="M39 5 L44 11 L39 17 L34 11 Z" fill={strokeMain} />
        <circle cx="39" cy="11" r="2" fill={dark ? '#07261A' : '#FAF8F0'} />
        <circle cx="24" cy="11" r="1.4" fill={strokeMain} />
        <circle cx="54" cy="11" r="1.4" fill={strokeMain} />
      </svg>
      <div className="h-px flex-1" style={{background: `linear-gradient(to left, transparent, ${strokeSoft})`}} />
    </div>
  );
};

export const CrownArabesque: React.FC<{dark?: boolean; className?: string}> = ({
  dark = false,
  className = '',
}) => {
  const color = dark ? '#E5C672' : '#B88924';
  const accent = dark ? '#FAF0CE' : '#7D5B14';

  return (
    <svg
      width="170"
      height="42"
      viewBox="0 0 170 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M85 4 C81 12, 76 18, 85 24 C94 18, 89 12, 85 4 Z"
        fill={color}
      />
      <path
        d="M85 24 C74 16, 62 18, 54 27 C62 29, 72 28, 85 24 Z"
        fill={color}
        fillOpacity="0.88"
      />
      <path
        d="M85 24 C96 16, 108 18, 116 27 C108 29, 98 28, 85 24 Z"
        fill={color}
        fillOpacity="0.88"
      />
      <path
        d="M12 31 C34 31, 48 16, 64 24 C72 28, 78 33, 85 33 C92 33, 98 28, 106 24 C122 16, 136 31, 158 31"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M30 35 C45 36, 56 30, 68 32 M140 35 C125 36, 114 30, 102 32"
        stroke={accent}
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <circle cx="85" cy="14" r="2.2" fill={accent} />
      <circle cx="48" cy="24" r="1.7" fill={color} />
      <circle cx="122" cy="24" r="1.7" fill={color} />
    </svg>
  );
};

export const MonogramCrest: React.FC<{dark?: boolean; className?: string}> = ({
  dark = false,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const ringStroke = dark ? '#E4C56F' : '#B58927';
  const textMain = dark ? '#FAF3D8' : '#0B3B26';

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        width="136"
        height="136"
        viewBox="0 0 136 136"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer Rotating Dashed Filigree Halo */}
        <motion.circle
          cx="68"
          cy="68"
          r="62"
          stroke={ringStroke}
          strokeWidth="0.9"
          strokeDasharray="3 5"
          strokeOpacity="0.65"
          animate={prefersReduced ? undefined : {rotate: 360}}
          transition={{duration: 42, repeat: Infinity, ease: 'linear'}}
          style={{transformOrigin: '68px 68px'}}
        />
        <circle cx="68" cy="68" r="55" stroke={ringStroke} strokeWidth="1.6" />
        <circle cx="68" cy="68" r="50" stroke={ringStroke} strokeWidth="0.65" strokeOpacity="0.6" />

        {/* Left Laurel Leaf Sprig */}
        {[22, 34, 46, 58, 70, 82, 94].map((deg, idx) => (
          <ellipse
            key={deg}
            cx="14"
            cy="68"
            rx="4.6"
            ry="2.1"
            fill={ringStroke}
            fillOpacity={0.85}
            transform={`rotate(${deg - 60} 68 68) translate(${idx % 2 === 0 ? 1 : -1}, 0)`}
          />
        ))}
        {/* Right Laurel Leaf Sprig */}
        {[22, 34, 46, 58, 70, 82, 94].map((deg, idx) => (
          <ellipse
            key={deg}
            cx="122"
            cy="68"
            rx="4.6"
            ry="2.1"
            fill={ringStroke}
            fillOpacity={0.85}
            transform={`rotate(${60 - deg} 68 68) translate(${idx % 2 === 0 ? -1 : 1}, 0)`}
          />
        ))}
      </svg>

      {/* Monogram Letters & Couple Name */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span
          className="font-display text-4xl font-semibold tracking-tight leading-none"
          style={{color: textMain}}
        >
          SS
        </span>
        <span
          className="font-display italic text-xs tracking-wide mt-0.5 px-2 py-0.5 rounded-sm"
          style={{
            color: dark ? '#E8CA74' : '#966F1A',
            backgroundColor: dark ? 'rgba(6, 33, 22, 0.85)' : 'rgba(246, 248, 241, 0.9)',
          }}
        >
          Shahid &amp; Shama
        </span>
      </div>
    </div>
  );
};

export const FloatingGoldenMotes: React.FC = () => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  const motes = [
    {left: '8%', top: '18%', size: 3, duration: 7.5, delay: 0.2},
    {left: '16%', top: '62%', size: 2.5, duration: 9.2, delay: 1.4},
    {left: '27%', top: '34%', size: 2, duration: 8.4, delay: 2.1},
    {left: '74%', top: '22%', size: 3, duration: 7.8, delay: 0.8},
    {left: '84%', top: '54%', size: 2.5, duration: 9.6, delay: 1.9},
    {left: '91%', top: '30%', size: 2, duration: 8.1, delay: 0.5},
    {left: '42%', top: '14%', size: 2, duration: 10.2, delay: 2.6},
    {left: '61%', top: '76%', size: 3, duration: 8.8, delay: 1.1},
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {motes.map((mote, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[#F5DC8E]"
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
            boxShadow: '0 0 8px rgba(245, 220, 142, 0.75)',
          }}
          animate={{
            y: [0, -28, 0],
            opacity: [0.15, 0.72, 0.15],
            scale: [0.9, 1.35, 0.9],
          }}
          transition={{
            duration: mote.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: mote.delay,
          }}
        />
      ))}
    </div>
  );
};
