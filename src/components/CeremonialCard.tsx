import {Clock, ExternalLink, MapPin, RotateCcw, Sparkles} from 'lucide-react';
import {motion, useMotionValue, useReducedMotion, useSpring, useTransform} from 'motion/react';
import React, {useRef, useState} from 'react';
import {INVITATION_DETAILS} from '../data/invitation';
import {
  CrownArabesque,
  HangingLantern,
  JasmineSpray,
  MonogramCrest,
  OrnamentalDivider,
} from './OrnamentalMotifs';

type FolioSide = 'front' | 'back';
type FolioTheme = 'ivory' | 'emerald';

const MughalSpandrels: React.FC<{dark: boolean}> = ({dark}) => {
  const stroke = dark ? '#DFBE68' : '#B58927';
  const fillSoft = dark ? 'rgba(223,190,104,0.12)' : 'rgba(181,137,39,0.11)';

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      viewBox="0 0 600 840"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`archGold-${dark ? 'd' : 'l'}`} x1="0" y1="0" x2="600" y2="840" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9CC77" />
          <stop offset="35%" stopColor="#B88924" />
          <stop offset="68%" stopColor="#F5E1A1" />
          <stop offset="100%" stopColor="#9A701B" />
        </linearGradient>
      </defs>

      {/* Outer Rectangular Filigree Frame */}
      <rect
        x="12"
        y="12"
        width="576"
        height="816"
        rx="14"
        stroke={`url(#archGold-${dark ? 'd' : 'l'})`}
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
      <rect
        x="20"
        y="20"
        width="560"
        height="800"
        rx="10"
        stroke={`url(#archGold-${dark ? 'd' : 'l'})`}
        strokeWidth="0.75"
        strokeOpacity="0.4"
      />

      {/* Grand Central Oval / Mughal Medallion Arch */}
      <ellipse
        cx="300"
        cy="420"
        rx="262"
        ry="388"
        stroke={`url(#archGold-${dark ? 'd' : 'l'})`}
        strokeWidth="2.8"
      />
      <ellipse
        cx="300"
        cy="420"
        rx="254"
        ry="380"
        stroke={`url(#archGold-${dark ? 'd' : 'l'})`}
        strokeWidth="0.9"
        strokeOpacity="0.72"
      />

      {/* Corner Jaali Arabesque Spandrels */}
      {[
        'translate(18,18)',
        'translate(582,18) scale(-1,1)',
        'translate(18,822) scale(1,-1)',
        'translate(582,822) scale(-1,-1)',
      ].map((t, i) => (
        <g key={i} transform={t}>
          <path
            d="M4 4 L96 4 C64 26, 26 64, 4 96 Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <path
            d="M12 12 C34 12, 52 24, 62 34 C44 40, 26 56, 12 74 Z"
            stroke={stroke}
            strokeWidth="0.85"
            strokeOpacity="0.7"
          />
          <circle cx="24" cy="24" r="3.2" fill={stroke} fillOpacity="0.7" />
        </g>
      ))}
    </svg>
  );
};

export const CeremonialCard: React.FC = () => {
  const [activeSide, setActiveSide] = useState<FolioSide>('front');
  const [theme, setTheme] = useState<FolioTheme>('ivory');
  const [entranceKey, setEntranceKey] = useState(0);
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {stiffness: 140, damping: 22});
  const smoothY = useSpring(pointerY, {stiffness: 140, damping: 22});
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const isDark = theme === 'emerald';
  const surfaceClass = isDark
    ? 'bg-velvet-emerald text-[#F5EFE0] border-[#D4AF52]/40 shadow-[0_32px_90px_rgba(0,0,0,0.65)]'
    : 'bg-silk-ivory text-[#102F20] border-[#B88924]/45 shadow-[0_32px_90px_rgba(3,18,11,0.55)]';

  const mutedText = isDark ? 'text-[#D6CFAF]' : 'text-[#355444]';
  const goldAccentText = isDark ? 'text-[#E7C873]' : 'text-[#8D6512]';
  const primaryNameClass = isDark ? 'text-gold-foil' : 'text-emerald-gold-foil';

  const staggerParent = {
    hidden: {opacity: 0},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.08,
        delayChildren: prefersReduced ? 0 : 0.08,
      },
    },
  };

  const staggerItem = {
    hidden: prefersReduced ? {opacity: 1, y: 0} : {opacity: 0, y: 12},
    visible: {
      opacity: 1,
      y: 0,
      transition: {duration: 0.55, ease: [0.16, 1, 0.3, 1] as const},
    },
  };

  return (
    <div className="w-full max-w-[660px] mx-auto">
      {/* Clean Single-Row Interactive Card Controls */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6 px-1">
        {/* Folio Switcher */}
        <div
          role="tablist"
          aria-label="Invitation Folio Pages"
          className="inline-flex items-center p-1 rounded-lg bg-[#0A2C1E]/90 border border-[#C9A24D]/30 backdrop-blur-sm"
        >
          <button
            role="tab"
            aria-selected={activeSide === 'front'}
            onClick={() => setActiveSide('front')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C97B] ${
              activeSide === 'front'
                ? 'bg-[#C9A24D] text-[#051B12] shadow-sm font-semibold'
                : 'text-[#E2D9BE] hover:text-white'
            }`}
          >
            1 · Nikah &amp; Couple
          </button>
          <button
            role="tab"
            aria-selected={activeSide === 'back'}
            onClick={() => setActiveSide('back')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C97B] ${
              activeSide === 'back'
                ? 'bg-[#C9A24D] text-[#051B12] shadow-sm font-semibold'
                : 'text-[#E2D9BE] hover:text-white'
            }`}
          >
            2 · Dawat-e-Walima
          </button>
        </div>

        {/* Finish & Replay Controls */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center p-1 rounded-lg bg-[#0A2C1E]/90 border border-[#C9A24D]/30"
            role="group"
            aria-label="Card paper theme"
          >
            <button
              type="button"
              onClick={() => setTheme('ivory')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'ivory'
                  ? 'bg-[#F6F8F1] text-[#0A2E1F] font-semibold'
                  : 'text-[#E2D9BE] hover:text-white'
              }`}
            >
              Silk Ivory
            </button>
            <button
              type="button"
              onClick={() => setTheme('emerald')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'emerald'
                  ? 'bg-[#124932] text-[#F8E7A6] font-semibold'
                  : 'text-[#E2D9BE] hover:text-white'
              }`}
            >
              Royal Emerald
            </button>
          </div>

          <button
            type="button"
            onClick={() => setEntranceKey((k) => k + 1)}
            title="Replay entrance animation"
            aria-label="Replay entrance animation"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#0A2C1E]/90 border border-[#C9A24D]/30 text-[#E8D8AA] hover:text-white hover:border-[#C9A24D]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* 3D Interactive Card Stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="perspective-1600 relative"
      >
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  rotateX: tiltRotateX,
                  rotateY: tiltRotateY,
                }
          }
          className="preserve-3d"
        >
          <motion.div
            animate={{rotateY: activeSide === 'back' ? 180 : 0}}
            transition={
              prefersReduced
                ? {duration: 0}
                : {type: 'spring', stiffness: 150, damping: 22, mass: 0.9}
            }
            className="preserve-3d grid"
          >
            {/* ==================== FRONT FOLIO (PAGE 1) ==================== */}
            <article
              key={`front-${entranceKey}`}
              aria-hidden={activeSide !== 'front'}
              className={`col-start-1 row-start-1 backface-hidden relative rounded-2xl border overflow-hidden px-6 py-10 sm:px-12 sm:py-12 ${surfaceClass} ${
                activeSide === 'front' ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <MughalSpandrels dark={isDark} />

              {/* Four Swaying Brass Fanoos Lanterns */}
              <div className="absolute top-3 left-6 sm:left-11 flex items-start gap-2 sm:gap-3 z-10">
                <HangingLantern chainLength={54} scale={0.78} delay={0.1} swayRange={2.4} />
                <HangingLantern chainLength={24} scale={0.68} delay={0.9} swayRange={3.1} className="hidden xs:block sm:block" />
              </div>
              <div className="absolute top-3 right-6 sm:right-11 flex items-start gap-2 sm:gap-3 z-10">
                <HangingLantern chainLength={24} scale={0.68} delay={1.3} swayRange={3.1} className="hidden xs:block sm:block" />
                <HangingLantern chainLength={54} scale={0.78} delay={0.5} swayRange={2.4} />
              </div>

              {/* Symmetrical Jasmine Sprays */}
              <JasmineSpray className="hidden sm:block absolute left-3 top-[52%] -translate-y-1/2 opacity-90 z-10" />
              <JasmineSpray flip className="hidden sm:block absolute right-3 top-[52%] -translate-y-1/2 opacity-90 z-10" />

              {/* Inner Calligraphic Typography */}
              <motion.div
                variants={staggerParent}
                initial="hidden"
                animate="visible"
                className="relative z-20 flex flex-col items-center text-center max-w-[440px] mx-auto pt-2"
              >
                <motion.div variants={staggerItem}>
                  <CrownArabesque dark={isDark} className="mx-auto mb-3" />
                </motion.div>

                <motion.div variants={staggerItem} className="space-y-1.5">
                  <p
                    dir="rtl"
                    lang="ar"
                    className={`font-urdu text-xl sm:text-2xl leading-relaxed ${goldAccentText}`}
                  >
                    {INVITATION_DETAILS.bismillahArabic}
                  </p>
                  <p className={`text-xs sm:text-[13px] font-medium italic tracking-wide ${mutedText}`}>
                    {INVITATION_DETAILS.bismillahEnglish}
                  </p>
                </motion.div>

                <motion.div variants={staggerItem} className="w-full my-4">
                  <OrnamentalDivider dark={isDark} />
                </motion.div>

                <motion.p
                  variants={staggerItem}
                  className={`font-display italic text-[15px] sm:text-base leading-relaxed max-w-sm ${mutedText}`}
                >
                  “{INVITATION_DETAILS.duaPrayer}”
                </motion.p>

                <motion.div variants={staggerItem} className="w-full my-4">
                  <OrnamentalDivider dark={isDark} />
                </motion.div>

                {/* Hosts Header */}
                <motion.div variants={staggerItem} className="space-y-2.5">
                  <div
                    className={`inline-block px-5 py-1.5 border-y ${
                      isDark
                        ? 'border-[#DFBE68]/45 bg-[#0D3825]/60'
                        : 'border-[#B58927]/45 bg-white/55'
                    }`}
                  >
                    <p
                      className={`font-display text-lg sm:text-xl font-semibold tracking-[0.14em] uppercase ${
                        isDark ? 'text-[#F5E09D]' : 'text-[#0B3B26]'
                      }`}
                    >
                      {INVITATION_DETAILS.hosts}
                    </p>
                  </div>
                  <p className={`font-display italic text-base sm:text-lg leading-snug max-w-xs mx-auto ${mutedText}`}>
                    {INVITATION_DETAILS.invitationLead}
                  </p>
                </motion.div>

                {/* Groom */}
                <motion.div variants={staggerItem} className="mt-5 mb-2 space-y-1">
                  <h1
                    className={`font-display text-4xl sm:text-[46px] font-semibold italic leading-tight tracking-tight ${primaryNameClass}`}
                  >
                    {INVITATION_DETAILS.groom.name}
                  </h1>
                  <p
                    dir="rtl"
                    lang="ur"
                    className={`font-urdu text-2xl sm:text-[26px] leading-loose pt-0.5 ${
                      isDark ? 'text-[#F3DDA0]' : 'text-[#0D3F29]'
                    }`}
                  >
                    {INVITATION_DETAILS.groom.urdu}
                  </p>
                  <p className={`text-xs sm:text-sm font-medium tracking-wide ${mutedText}`}>
                    ({INVITATION_DETAILS.groom.parentage})
                  </p>
                </motion.div>

                {/* Weds Crest */}
                <motion.div
                  variants={staggerItem}
                  className="my-3 flex items-center justify-center gap-3 w-full max-w-[260px]"
                >
                  <div
                    className="h-px flex-1"
                    style={{
                      background: isDark
                        ? 'linear-gradient(to right, transparent, rgba(229,198,114,0.65))'
                        : 'linear-gradient(to right, transparent, rgba(181,137,39,0.65))',
                    }}
                  />
                  <span
                    className={`font-display italic text-lg px-4 py-1 border rounded-sm tracking-wider ${
                      isDark
                        ? 'bg-[#0F422B] border-[#DFBE68]/70 text-[#F7E5AE]'
                        : 'bg-[#0E3F28] border-[#B58927] text-[#FAF3D8]'
                    }`}
                  >
                    weds
                  </span>
                  <div
                    className="h-px flex-1"
                    style={{
                      background: isDark
                        ? 'linear-gradient(to left, transparent, rgba(229,198,114,0.65))'
                        : 'linear-gradient(to left, transparent, rgba(181,137,39,0.65))',
                    }}
                  />
                </motion.div>

                {/* Bride */}
                <motion.div variants={staggerItem} className="mt-2 mb-5 space-y-1">
                  <h2
                    className={`font-display text-4xl sm:text-[46px] font-semibold italic leading-tight tracking-tight ${primaryNameClass}`}
                  >
                    {INVITATION_DETAILS.bride.name}
                  </h2>
                  <p
                    dir="rtl"
                    lang="ur"
                    className={`font-urdu text-2xl sm:text-[26px] leading-loose pt-0.5 ${
                      isDark ? 'text-[#F3DDA0]' : 'text-[#0D3F29]'
                    }`}
                  >
                    {INVITATION_DETAILS.bride.urdu}
                  </p>
                  <p className={`text-xs sm:text-sm font-medium tracking-wide ${mutedText}`}>
                    ({INVITATION_DETAILS.bride.parentage})
                  </p>
                </motion.div>

                {/* Bottom Action Prompt inside Front Folio */}
                <motion.div variants={staggerItem} className="pt-2 flex flex-col items-center gap-3">
                  <CrownArabesque dark={isDark} className="rotate-180 opacity-85" />
                  <button
                    type="button"
                    onClick={() => setActiveSide('back')}
                    className={`no-print inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] rounded-md border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      isDark
                        ? 'border-[#DFBE68]/55 text-[#F6E2A5] hover:bg-[#DFBE68] hover:text-[#051B12]'
                        : 'border-[#0E3F28]/35 text-[#0E3F28] hover:bg-[#0E3F28] hover:text-[#FAF6E9]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Turn to Date &amp; Venue</span>
                  </button>
                </motion.div>
              </motion.div>
            </article>

            {/* ==================== BACK FOLIO (PAGE 2) ==================== */}
            <article
              aria-hidden={activeSide !== 'back'}
              style={{transform: 'rotateY(180deg)'}}
              className={`col-start-1 row-start-1 backface-hidden relative rounded-2xl border overflow-hidden px-6 py-10 sm:px-12 sm:py-12 ${surfaceClass} ${
                activeSide === 'back' ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <MughalSpandrels dark={isDark} />

              {/* Hanging Brass Fanoos Lanterns */}
              <div className="absolute top-3 left-6 sm:left-11 flex items-start gap-2 sm:gap-3 z-10">
                <HangingLantern chainLength={52} scale={0.76} delay={0.3} swayRange={2.3} />
                <HangingLantern chainLength={22} scale={0.66} delay={1.1} swayRange={2.9} className="hidden xs:block sm:block" />
              </div>
              <div className="absolute top-3 right-6 sm:right-11 flex items-start gap-2 sm:gap-3 z-10">
                <HangingLantern chainLength={22} scale={0.66} delay={0.7} swayRange={2.9} className="hidden xs:block sm:block" />
                <HangingLantern chainLength={52} scale={0.76} delay={1.5} swayRange={2.3} />
              </div>

              {/* Symmetrical Jasmine Sprays */}
              <JasmineSpray className="hidden sm:block absolute left-3 top-[50%] -translate-y-1/2 opacity-90 z-10" />
              <JasmineSpray flip className="hidden sm:block absolute right-3 top-[50%] -translate-y-1/2 opacity-90 z-10" />

              <div className="relative z-20 flex flex-col items-center text-center max-w-[440px] mx-auto pt-2">
                <CrownArabesque dark={isDark} className="mx-auto mb-3" />

                <p className={`text-[11px] font-semibold uppercase tracking-[0.22em] mb-1 ${goldAccentText}`}>
                  Walima Reception
                </p>
                <h2
                  className={`font-display text-3xl sm:text-4xl font-semibold tracking-[0.08em] uppercase ${primaryNameClass}`}
                >
                  {INVITATION_DETAILS.ceremonyTitle}
                </h2>

                <div className="w-full my-4">
                  <OrnamentalDivider dark={isDark} />
                </div>

                {/* Date Plinth */}
                <div
                  className={`w-full max-w-[330px] px-6 py-4 rounded-xl border ${
                    isDark
                      ? 'bg-[#0C3523]/75 border-[#DFBE68]/40'
                      : 'bg-white/75 border-[#B58927]/40'
                  }`}
                >
                  <p className={`text-xs font-semibold uppercase tracking-[0.22em] ${goldAccentText}`}>
                    {INVITATION_DETAILS.date.dayOfWeek}
                  </p>
                  <div className="flex items-baseline justify-center gap-0.5 my-1 tabular-nums">
                    <span
                      className={`font-display text-5xl sm:text-[54px] font-bold leading-none ${
                        isDark ? 'text-[#F8E7A6]' : 'text-[#0B3B26]'
                      }`}
                    >
                      {INVITATION_DETAILS.date.dayNumber}
                    </span>
                    <sup
                      className={`font-display text-xl font-semibold ${
                        isDark ? 'text-[#DFBE68]' : 'text-[#8D6512]'
                      }`}
                    >
                      {INVITATION_DETAILS.date.daySuffix}
                    </sup>
                  </div>
                  <p
                    className={`font-display text-lg sm:text-xl font-semibold tracking-[0.12em] uppercase ${
                      isDark ? 'text-[#F5EFE0]' : 'text-[#123A27]'
                    }`}
                  >
                    {INVITATION_DETAILS.date.monthYear}
                  </p>
                </div>

                <p className={`font-display italic text-base sm:text-lg mt-2.5 ${mutedText}`}>
                  ({INVITATION_DETAILS.date.hijri})
                </p>

                {/* Time */}
                <div className="flex items-center justify-center gap-2 mt-3 text-sm sm:text-base font-medium">
                  <Clock className={`w-4 h-4 shrink-0 ${goldAccentText}`} aria-hidden="true" />
                  <span className={isDark ? 'text-[#F6ECCD]' : 'text-[#0D3924]'}>
                    At : {INVITATION_DETAILS.date.timeDisplay}
                  </span>
                </div>

                <div className="w-full my-4">
                  <OrnamentalDivider dark={isDark} />
                </div>

                {/* Venue Details */}
                <div className="space-y-2 max-w-[380px]">
                  <div className="inline-flex items-center gap-1.5">
                    <MapPin className={`w-4 h-4 shrink-0 ${goldAccentText}`} aria-hidden="true" />
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${goldAccentText}`}>
                      Venue
                    </span>
                  </div>
                  <h3
                    className={`font-display text-xl sm:text-2xl font-semibold ${
                      isDark ? 'text-[#FAF0CE]' : 'text-[#0B3B26]'
                    }`}
                  >
                    {INVITATION_DETAILS.venue.name}
                  </h3>
                  <address className={`not-italic font-display italic text-[15px] sm:text-base leading-relaxed ${mutedText}`}>
                    {INVITATION_DETAILS.venue.addressLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                {/* SS Laurel Monogram Crest */}
                <div className="my-4">
                  <MonogramCrest dark={isDark} />
                </div>

                {/* Best Compliments */}
                <div className="space-y-1.5 max-w-[380px]">
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-[0.18em] px-4 py-1 border-y ${
                      isDark
                        ? 'border-[#DFBE68]/40 text-[#F4DF9B] bg-[#0C3523]/70'
                        : 'border-[#B58927]/40 text-[#0B3B26] bg-white/60'
                    }`}
                  >
                    With Best Compliments From
                  </p>
                  <p className={`font-display italic text-sm sm:text-[15px] leading-relaxed ${mutedText}`}>
                    {INVITATION_DETAILS.compliments.join(', ')}
                  </p>
                </div>

                {/* Flip Back & Direct Venue Map Link */}
                <div className="no-print mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveSide('front')}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isDark
                        ? 'border-[#DFBE68]/50 text-[#F6E2A5] hover:bg-[#DFBE68] hover:text-[#051B12]'
                        : 'border-[#0E3F28]/35 text-[#0E3F28] hover:bg-[#0E3F28] hover:text-[#FAF6E9]'
                    }`}
                  >
                    <span>Back to Couple</span>
                  </button>
                  <a
                    href={INVITATION_DETAILS.venue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] rounded-md bg-[#C9A24D] text-[#051B12] hover:bg-[#D9B664] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Map</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
