import React from 'react';
import { hasCustomWorldArtwork } from '../../utils/worldItemVisuals';

interface WorldItemPictureProps {
  itemId?: string;
  emoji: string;
  secondaryEmoji?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  alt?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', { svg: string; emoji: string; sub: string }> = {
  sm: { svg: 'w-9 h-9', emoji: 'text-3xl', sub: 'text-2xl' },
  md: { svg: 'w-12 h-12 sm:w-14 sm:h-14', emoji: 'text-4xl sm:text-5xl', sub: 'text-3xl sm:text-4xl' },
  lg: { svg: 'w-16 h-16 sm:w-20 sm:h-20', emoji: 'text-5xl sm:text-6xl', sub: 'text-4xl sm:text-5xl' },
  xl: { svg: 'w-20 h-20 sm:w-24 sm:h-24', emoji: 'text-6xl sm:text-7xl', sub: 'text-5xl sm:text-6xl' },
};

function renderCustomSvg(itemId: string): React.ReactNode {
  switch (itemId) {
    /* ========================== FRUITS (36) ========================== */
    case 'fruit-guava':
      return (
        <>
          <circle cx="27" cy="36" r="18" fill="#84CC16" stroke="#4D7C0F" strokeWidth="2.5" />
          <path d="M27 18 C27 12, 34 10, 38 14 C33 17, 29 18, 27 18Z" fill="#22C55E" />
          <circle cx="42" cy="40" r="14" fill="#BEF264" stroke="#4D7C0F" strokeWidth="2.2" />
          <circle cx="42" cy="40" r="10.5" fill="#FB7185" />
          <circle cx="39" cy="38" r="1.4" fill="#FEF08A" />
          <circle cx="45" cy="38" r="1.4" fill="#FEF08A" />
          <circle cx="42" cy="43" r="1.4" fill="#FEF08A" />
          <circle cx="40" cy="42" r="1.2" fill="#FEF08A" />
          <circle cx="45" cy="42" r="1.2" fill="#FEF08A" />
        </>
      );
    case 'fruit-papaya':
      return (
        <>
          <ellipse cx="32" cy="34" rx="18" ry="23" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <ellipse cx="32" cy="35" rx="12" ry="16" fill="#FDBA74" />
          <ellipse cx="32" cy="36" rx="6.5" ry="11" fill="#FEF3C7" />
          {[29, 33, 37, 41].map((y) => (
            <React.Fragment key={y}>
              <circle cx="30" cy={y} r="1.9" fill="#1E293B" />
              <circle cx="34.5" cy={y + 1} r="1.9" fill="#1E293B" />
            </React.Fragment>
          ))}
        </>
      );
    case 'fruit-pomegranate':
      return (
        <>
          <path d="M25 14 L28 9 L32 13 L36 9 L39 14 Z" fill="#B91C1C" />
          <circle cx="32" cy="36" r="20" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M32 22 C42 22, 48 31, 47 41 C43 49, 34 52, 27 49 L32 36 Z" fill="#FEE2E2" />
          {[
            [35, 29], [40, 31], [37, 35], [42, 36], [35, 41], [40, 42], [32, 45], [37, 46],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.6" fill="#BE123C" />
          ))}
        </>
      );
    case 'fruit-lychee':
      return (
        <>
          <path d="M32 10 L23 24 M32 10 L42 26" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 11 C40 6, 49 9, 50 15 C42 17, 36 15, 32 11Z" fill="#22C55E" />
          <circle cx="23" cy="37" r="14" fill="#F43F5E" stroke="#BE123C" strokeWidth="2.2" />
          <circle cx="42" cy="40" r="13" fill="#FB7185" stroke="#BE123C" strokeWidth="2.2" />
          {[
            [18, 33], [24, 31], [28, 36], [20, 41], [26, 43],
            [38, 36], [44, 35], [47, 41], [40, 44], [45, 46],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.4" fill="#FFE4E6" />
          ))}
        </>
      );
    case 'fruit-jackfruit':
      return (
        <>
          <path d="M32 8 L32 15" stroke="#713F12" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="32" cy="37" rx="18" ry="22" fill="#84CC16" stroke="#3F6212" strokeWidth="2.6" />
          {[22, 28, 34, 40, 46, 52].map((y, row) =>
            [22, 29, 36, 43].map((x, col) =>
              Math.hypot((x - 32) / 15, (y - 37) / 19) <= 0.92 ? (
                <path
                  key={`${row}-${col}`}
                  d={`M${x - 2} ${y} L${x} ${y - 3} L${x + 2} ${y} Z`}
                  fill="#4D7C0F"
                />
              ) : null
            )
          )}
        </>
      );
    case 'fruit-jamun':
      return (
        <>
          <path d="M22 12 C32 14, 40 16, 48 12" stroke="#713F12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M36 14 C44 8, 52 10, 54 17 C46 20, 40 18, 36 14Z" fill="#22C55E" />
          <ellipse cx="23" cy="37" rx="10" ry="14" transform="rotate(-14 23 37)" fill="#4C1D95" stroke="#2E1065" strokeWidth="2" />
          <ellipse cx="39" cy="40" rx="10" ry="14" transform="rotate(12 39 40)" fill="#5B21B6" stroke="#2E1065" strokeWidth="2" />
          <ellipse cx="20" cy="33" rx="2.5" ry="5" transform="rotate(-14 20 33)" fill="#A78BFA" opacity="0.6" />
          <ellipse cx="36" cy="36" rx="2.5" ry="5" transform="rotate(12 36 36)" fill="#A78BFA" opacity="0.6" />
        </>
      );
    case 'fruit-chikoo':
      return (
        <>
          <ellipse cx="27" cy="34" rx="16" ry="19" fill="#A16207" stroke="#713F12" strokeWidth="2.4" />
          <circle cx="43" cy="41" r="13" fill="#D97706" stroke="#78350F" strokeWidth="2.2" />
          <circle cx="43" cy="41" r="9.5" fill="#FDE68A" />
          <ellipse cx="40" cy="40" rx="2.2" ry="3.8" transform="rotate(-20 40 40)" fill="#1E293B" />
          <ellipse cx="46" cy="42" rx="2.2" ry="3.8" transform="rotate(20 46 42)" fill="#1E293B" />
        </>
      );
    case 'fruit-custard-apple':
      return (
        <>
          <path d="M32 10 L32 17" stroke="#713F12" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 16 C47 16, 53 28, 49 42 C46 52, 38 56, 32 56 C26 56, 18 52, 15 42 C11 28, 17 16, 32 16Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.4" />
          {[
            [24, 26], [32, 25], [40, 26],
            [20, 34], [28, 34], [36, 34], [44, 34],
            [23, 43], [32, 43], [41, 43],
            [28, 50], [36, 50],
          ].map(([x, y], i) => (
            <path key={i} d={`M${x - 4} ${y - 1} Q${x} ${y + 5} ${x + 4} ${y - 1}`} fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
          ))}
        </>
      );
    case 'fruit-amla':
      return (
        <>
          <circle cx="32" cy="36" r="19" fill="#A3E635" stroke="#4D7C0F" strokeWidth="2.4" />
          <path d="M32 17 C24 25, 24 47, 32 55" stroke="#65A30D" strokeWidth="2" fill="none" />
          <path d="M32 17 C40 25, 40 47, 32 55" stroke="#65A30D" strokeWidth="2" fill="none" />
          <path d="M32 17 L32 55" stroke="#65A30D" strokeWidth="1.8" />
          <path d="M32 16 C37 10, 46 9, 50 13 C44 17, 37 17, 32 16Z" fill="#22C55E" />
        </>
      );
    case 'fruit-muskmelon':
      return (
        <>
          <circle cx="30" cy="34" r="19" fill="#FDE68A" stroke="#B45309" strokeWidth="2.4" />
          <path d="M18 22 Q30 34 18 46 M42 22 Q30 34 42 46 M14 34 L46 34 M30 15 L30 53" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
          <path d="M32 48 A16 16 0 0 0 56 38 L44 38 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2" />
        </>
      );
    case 'fruit-fig':
      return (
        <>
          <path d="M26 14 C30 14, 30 22, 36 28 C42 34, 42 48, 30 52 C18 52, 14 40, 18 30 C22 22, 22 14, 26 14Z" fill="#6D28D9" stroke="#4C1D95" strokeWidth="2.2" />
          <path d="M43 20 C46 20, 47 26, 51 32 C55 38, 54 50, 44 53 C35 53, 33 43, 36 34 C39 27, 40 20, 43 20Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
          <ellipse cx="44" cy="42" rx="6.5" ry="8" fill="#FB7185" />
          <circle cx="42" cy="40" r="1.2" fill="#FEF08A" />
          <circle cx="46" cy="42" r="1.2" fill="#FEF08A" />
          <circle cx="43" cy="45" r="1.2" fill="#FEF08A" />
        </>
      );
    case 'fruit-plum':
      return (
        <>
          <path d="M32 10 L32 18" stroke="#713F12" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M33 13 C41 8, 48 11, 49 17 C42 19, 36 17, 33 13Z" fill="#22C55E" />
          <ellipse cx="32" cy="37" rx="18" ry="20" fill="#7E22CE" stroke="#581C87" strokeWidth="2.5" />
          <path d="M32 18 C27 29, 27 45, 32 56" stroke="#581C87" strokeWidth="2.2" fill="none" />
          <ellipse cx="22" cy="31" rx="3.5" ry="7" fill="#C084FC" opacity="0.55" />
        </>
      );
    case 'fruit-apricot':
      return (
        <>
          <path d="M32 11 L32 18" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M33 14 C40 9, 48 11, 49 17 C42 19, 37 18, 33 14Z" fill="#22C55E" />
          <circle cx="32" cy="38" r="19" fill="#FB923C" stroke="#C2410C" strokeWidth="2.4" />
          <circle cx="39" cy="40" r="9" fill="#F97316" opacity="0.5" />
          <path d="M31 20 C27 30, 27 46, 31 56" stroke="#EA580C" strokeWidth="2" fill="none" />
        </>
      );
    case 'fruit-sweet-lime':
      return (
        <>
          <circle cx="27" cy="34" r="18" fill="#BEF264" stroke="#65A30D" strokeWidth="2.4" />
          <circle cx="43" cy="41" r="13.5" fill="#ECFCCB" stroke="#65A30D" strokeWidth="2.2" />
          <circle cx="43" cy="41" r="10.5" fill="#FDE047" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1="43"
              y1="30.5"
              x2="43"
              y2="51.5"
              stroke="#ECFCCB"
              strokeWidth="1.6"
              transform={`rotate(${deg} 43 41)`}
            />
          ))}
        </>
      );
    case 'fruit-dates':
      return (
        <>
          <ellipse cx="24" cy="32" rx="9" ry="14" transform="rotate(-24 24 32)" fill="#92400E" stroke="#451A03" strokeWidth="2.2" />
          <ellipse cx="40" cy="31" rx="9" ry="14" transform="rotate(20 40 31)" fill="#78350F" stroke="#451A03" strokeWidth="2.2" />
          <ellipse cx="32" cy="44" rx="10" ry="13" transform="rotate(8 32 44)" fill="#B45309" stroke="#451A03" strokeWidth="2.2" />
          <ellipse cx="21" cy="28" rx="2.2" ry="5" transform="rotate(-24 21 28)" fill="#F59E0B" opacity="0.45" />
          <ellipse cx="29" cy="41" rx="2.2" ry="5" transform="rotate(8 29 41)" fill="#F59E0B" opacity="0.45" />
        </>
      );
    case 'fruit-jujube':
      return (
        <>
          <path d="M32 10 L32 18" stroke="#713F12" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M33 13 C41 8, 49 11, 50 17 C42 19, 37 17, 33 13Z" fill="#16A34A" />
          <ellipse cx="32" cy="38" rx="16" ry="19" fill="#84CC16" stroke="#4D7C0F" strokeWidth="2.4" />
          <ellipse cx="39" cy="42" rx="7" ry="11" fill="#F97316" opacity="0.5" />
          <ellipse cx="24" cy="31" rx="3" ry="6" fill="#ECFCCB" opacity="0.6" />
        </>
      );
    case 'fruit-wood-apple':
      return (
        <>
          <circle cx="28" cy="34" r="18" fill="#D6D3D1" stroke="#78716C" strokeWidth="2.8" />
          <circle cx="43" cy="41" r="13.5" fill="#A8A29E" stroke="#57534E" strokeWidth="2.4" />
          <circle cx="43" cy="41" r="10" fill="#F59E0B" />
          <circle cx="40" cy="39" r="1.4" fill="#FEF3C7" />
          <circle cx="46" cy="40" r="1.4" fill="#FEF3C7" />
          <circle cx="43" cy="45" r="1.4" fill="#FEF3C7" />
        </>
      );
    case 'fruit-mulberry':
      return (
        <>
          <path d="M32 8 L32 16" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M32 14 C42 8, 50 11, 51 18 C43 20, 36 18, 32 14Z" fill="#22C55E" />
          {[
            [27, 22], [35, 22],
            [24, 29], [32, 29], [40, 29],
            [25, 36], [33, 36], [40, 36],
            [27, 43], [35, 43],
            [31, 50],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5.2" fill="#4C1D95" stroke="#2E1065" strokeWidth="1.5" />
          ))}
        </>
      );
    case 'fruit-raspberry':
      return (
        <>
          <path d="M22 18 L32 11 L42 18 L36 22 L32 17 L28 22 Z" fill="#16A34A" />
          {[
            [25, 25], [32, 24], [39, 25],
            [22, 33], [29, 33], [36, 33], [42, 33],
            [25, 41], [32, 41], [39, 41],
            [29, 48], [35, 48],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5.3" fill="#E11D48" stroke="#9F1239" strokeWidth="1.4" />
          ))}
        </>
      );
    case 'fruit-blackberry':
      return (
        <>
          <path d="M21 18 L32 10 L43 18 L36 22 L32 16 L28 22 Z" fill="#15803D" />
          {[
            [25, 25], [32, 24], [39, 25],
            [22, 33], [29, 33], [36, 33], [42, 33],
            [25, 41], [32, 41], [39, 41],
            [29, 49], [35, 49],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5.4" fill="#1E1B4B" stroke="#0F172A" strokeWidth="1.4" />
          ))}
          <circle cx="28" cy="31" r="1.6" fill="#818CF8" opacity="0.6" />
          <circle cx="35" cy="39" r="1.6" fill="#818CF8" opacity="0.6" />
        </>
      );
    case 'fruit-passionfruit':
      return (
        <>
          <circle cx="26" cy="34" r="17" fill="#6B21A8" stroke="#4C1D95" strokeWidth="2.4" />
          <circle cx="42" cy="41" r="14" fill="#7E22CE" stroke="#4C1D95" strokeWidth="2.2" />
          <circle cx="42" cy="41" r="10.5" fill="#FACC15" />
          {[
            [39, 37], [45, 38], [41, 42], [46, 44], [38, 44], [43, 47],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.5" fill="#1E293B" />
          ))}
        </>
      );
    case 'fruit-tamarind':
      return (
        <>
          <path
            d="M16 44 C15 35, 22 27, 29 25 C34 23, 39 16, 47 16 C53 16, 54 24, 48 29 C43 33, 39 38, 33 43 C27 49, 17 51, 16 44 Z"
            fill="#92400E"
            stroke="#451A03"
            strokeWidth="2.6"
          />
          <circle cx="24" cy="41" r="4.5" fill="#B45309" />
          <circle cx="34" cy="33" r="4.5" fill="#B45309" />
          <circle cx="44" cy="23" r="4" fill="#B45309" />
        </>
      );
    case 'fruit-pomelo':
      return (
        <>
          <path d="M27 14 C35 14, 42 26, 42 38 C42 49, 35 54, 27 54 C19 54, 12 49, 12 38 C12 26, 19 14, 27 14Z" fill="#A3E635" stroke="#4D7C0F" strokeWidth="2.4" />
          <path d="M35 45 A14 14 0 0 0 56 35 L43 35 Z" fill="#FDA4AF" stroke="#E11D48" strokeWidth="2" />
        </>
      );
    case 'fruit-rambutan':
      return (
        <>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 32 33)`}>
              <path d="M32 14 Q36 8 33 5" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" fill="none" />
              <circle cx="33" cy="5.5" r="1.5" fill="#A3E635" />
            </g>
          ))}
          <circle cx="32" cy="33" r="17" fill="#DC2626" stroke="#991B1B" strokeWidth="2.4" />
          <ellipse cx="26" cy="27" rx="4.5" ry="6.5" transform="rotate(-20 26 27)" fill="#FCA5A5" opacity="0.5" />
        </>
      );
    case 'fruit-mangosteen':
      return (
        <>
          <circle cx="25" cy="36" r="16" fill="#6B21A8" stroke="#3B0764" strokeWidth="2.4" />
          <path d="M16 21 C18 14, 24 14, 25 20 C26 14, 32 14, 34 21 C30 24, 20 24, 16 21Z" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
          <path d="M25 14 L25 9" stroke="#713F12" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="43" cy="41" r="14" fill="#7E22CE" stroke="#3B0764" strokeWidth="2.2" />
          <circle cx="43" cy="41" r="10.2" fill="#F8FAFC" />
          <path d="M43 31 L43 51 M34 36 L52 46 M52 36 L34 46" stroke="#CBD5E1" strokeWidth="1.6" />
        </>
      );
    case 'fruit-persimmon':
      return (
        <>
          <path d="M32 10 L32 16" stroke="#713F12" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="32" cy="37" rx="20" ry="17" fill="#F97316" stroke="#C2410C" strokeWidth="2.4" />
          <path d="M19 22 C24 15, 29 17, 32 21 C35 17, 40 15, 45 22 C39 24, 35 23, 32 25 C29 23, 25 24, 19 22Z" fill="#15803D" stroke="#14532D" strokeWidth="1.8" />
          <ellipse cx="23" cy="34" rx="4" ry="7" transform="rotate(-18 23 34)" fill="#FDBA74" opacity="0.6" />
        </>
      );
    case 'fruit-cranberry':
      return (
        <>
          <path d="M18 16 Q32 20 46 15" stroke="#15803D" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="21" cy="15" rx="7" ry="3.8" transform="rotate(-22 21 15)" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
          <ellipse cx="44" cy="16" rx="7" ry="3.8" transform="rotate(20 44 16)" fill="#4ADE80" stroke="#15803D" strokeWidth="1.6" />
          <path d="M27 18 L22 34 M34 19 L34 42 M40 18 L44 34" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
          <circle cx="21" cy="38" r="10" fill="#E11D48" stroke="#9F1239" strokeWidth="2.2" />
          <circle cx="43" cy="38" r="10" fill="#BE123C" stroke="#881337" strokeWidth="2.2" />
          <circle cx="32" cy="44" r="10.5" fill="#F43F5E" stroke="#9F1239" strokeWidth="2.2" />
          <circle cx="28.5" cy="40.5" r="2.2" fill="#FFE4E6" opacity="0.7" />
          <circle cx="18" cy="34.5" r="2" fill="#FFE4E6" opacity="0.7" />
        </>
      );
    case 'fruit-grapefruit':
      return (
        <>
          <circle cx="24" cy="32" r="16" fill="#FBBF24" stroke="#D97706" strokeWidth="2.3" />
          <path d="M24 16 C25 10, 32 9, 36 13 C31 16, 27 17, 24 16Z" fill="#22C55E" />
          <circle cx="41" cy="40" r="15" fill="#FDE68A" stroke="#D97706" strokeWidth="2.2" />
          <circle cx="41" cy="40" r="11.5" fill="#FB7185" />
          <path d="M41 28.5 L41 51.5 M29.5 40 L52.5 40 M33 32 L49 48 M49 32 L33 48" stroke="#FFFBEB" strokeWidth="1.8" />
          <circle cx="41" cy="40" r="2.2" fill="#FFFBEB" />
        </>
      );
    case 'fruit-tangerine':
      return (
        <>
          <ellipse cx="27" cy="35" rx="17" ry="15" fill="#FB923C" stroke="#EA580C" strokeWidth="2.4" />
          <path d="M27 20 L27 13" stroke="#713F12" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="36" cy="16" rx="8" ry="4" transform="rotate(-18 36 16)" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
          <circle cx="20" cy="33" r="1.1" fill="#C2410C" opacity="0.5" />
          <circle cx="24" cy="39" r="1.1" fill="#C2410C" opacity="0.5" />
          <path d="M37 48 C46 53, 55 46, 54 36 C47 41, 41 43, 37 48Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
        </>
      );
    case 'fruit-rose-apple':
      return (
        <>
          <path d="M32 10 L32 16" stroke="#713F12" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="41" cy="14" rx="8" ry="4" transform="rotate(-20 41 14)" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
          <path
            d="M32 16 C40 16, 46 25, 48 36 C50 47, 42 54, 32 54 C22 54, 14 47, 16 36 C18 25, 24 16, 32 16Z"
            fill="#FEF08A"
            stroke="#CA8A04"
            strokeWidth="2.3"
          />
          <ellipse cx="38" cy="39" rx="7" ry="10" fill="#FDA4AF" opacity="0.55" />
          <path d="M27 54 L30 57 L32 54 L34 57 L37 54" stroke="#A16207" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      );
    case 'fruit-water-apple':
      return (
        <>
          <path d="M22 14 L42 14" stroke="#713F12" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M24 14 L22 21 M40 14 L42 21" stroke="#713F12" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M22 21 C27 21, 31 32, 33 43 C34 49, 28 52, 22 50 C16 52, 10 49, 11 43 C13 32, 17 21, 22 21Z"
            fill="#FB7185"
            stroke="#BE123C"
            strokeWidth="2.2"
          />
          <path
            d="M42 21 C47 21, 51 32, 53 43 C54 49, 48 52, 42 50 C36 52, 30 49, 31 43 C33 32, 37 21, 42 21Z"
            fill="#F43F5E"
            stroke="#BE123C"
            strokeWidth="2.2"
          />
          <ellipse cx="18" cy="36" rx="2.4" ry="5.5" fill="#FFE4E6" opacity="0.65" />
          <ellipse cx="38" cy="36" rx="2.4" ry="5.5" fill="#FFE4E6" opacity="0.65" />
        </>
      );
    case 'fruit-elephant-apple':
      return (
        <>
          <path d="M32 8 L32 15" stroke="#3F6212" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="44" cy="14" rx="9" ry="4.5" transform="rotate(-24 44 14)" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
          <circle cx="32" cy="35" r="20" fill="#84CC16" stroke="#3F6212" strokeWidth="2.5" />
          <path d="M14 29 C22 24, 34 26, 40 37 C43 44, 37 54, 27 54" fill="#65A30D" stroke="#3F6212" strokeWidth="2" />
          <path d="M50 28 C41 24, 28 28, 24 41 C22 48, 28 54, 38 54" fill="#A3E635" stroke="#3F6212" strokeWidth="2" opacity="0.9" />
          <path d="M22 18 C30 22, 38 22, 44 20" stroke="#3F6212" strokeWidth="1.8" fill="none" />
        </>
      );
    case 'fruit-karonda':
      return (
        <>
          <path d="M16 18 Q32 14 48 22" stroke="#15803D" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="22" cy="14" rx="7" ry="3.5" transform="rotate(-15 22 14)" fill="#22C55E" stroke="#15803D" strokeWidth="1.5" />
          <path d="M25 18 L22 30 M39 19 L41 32" stroke="#15803D" strokeWidth="2" />
          <ellipse cx="22" cy="38" rx="9.5" ry="12" transform="rotate(-12 22 38)" fill="#FFF1F2" stroke="#BE123C" strokeWidth="2.2" />
          <path d="M13 38 C13 46, 20 51, 27 49 C32 46, 32 36, 26 32 C22 38, 17 39, 13 38Z" fill="#F43F5E" />
          <ellipse cx="42" cy="40" rx="9.5" ry="12" transform="rotate(14 42 40)" fill="#FFF1F2" stroke="#BE123C" strokeWidth="2.2" />
          <path d="M33 41 C34 48, 41 53, 47 50 C52 46, 51 36, 45 33 C42 39, 38 41, 33 41Z" fill="#EC4899" />
        </>
      );
    case 'fruit-phalsa':
      return (
        <>
          <path d="M18 14 C28 10, 44 12, 48 26 C40 30, 26 28, 18 14Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          {[
            [24, 30], [34, 28], [43, 33],
            [19, 39], [29, 38], [39, 41],
            [25, 48], [35, 49], [44, 48],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="6.2" fill={i % 2 === 0 ? '#6B21A8' : '#7E22CE'} stroke="#3B0764" strokeWidth="1.8" />
          ))}
          <circle cx="27" cy="36" r="1.5" fill="#E9D5FF" opacity="0.7" />
          <circle cx="37" cy="39" r="1.5" fill="#E9D5FF" opacity="0.7" />
        </>
      );
    case 'fruit-longan':
      return (
        <>
          <circle cx="24" cy="32" r="15" fill="#D97706" stroke="#92400E" strokeWidth="2.4" />
          <circle cx="24" cy="32" r="11" fill="#F59E0B" opacity="0.55" />
          <circle cx="42" cy="41" r="14" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
          <circle cx="42" cy="41" r="10.5" fill="#F8FAFC" />
          <circle cx="42" cy="41" r="5" fill="#1E293B" />
          <circle cx="40.5" cy="39.5" r="1.4" fill="#FFFFFF" />
        </>
      );
    case 'fruit-honeydew':
      return (
        <>
          <circle cx="28" cy="30" r="18" fill="#ECFCCB" stroke="#84CC16" strokeWidth="2.4" />
          <path d="M28 12 L31 8" stroke="#4D7C0F" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M18 46 A20 20 0 0 0 56 46 Z" fill="#BEF264" stroke="#4D7C0F" strokeWidth="2.3" />
          <path d="M23 46 A15 15 0 0 0 51 46 Z" fill="#DCFCE7" />
          {[31, 35, 39, 43].map((x) => (
            <ellipse key={x} cx={x} cy="49.5" rx="1.4" ry="2.2" fill="#CA8A04" />
          ))}
        </>
      );

    /* ========================== VEGETABLES (36) ========================== */
    case 'veg-cauliflower':
      return (
        <>
          <path d="M12 40 C12 52, 24 56, 32 54 C40 56, 52 52, 52 40 C48 44, 42 44, 32 45 C22 44, 16 44, 12 40Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="24" cy="31" r="10" fill="#FFFBEB" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="40" cy="31" r="10" fill="#FFFBEB" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="32" cy="24" r="11" fill="#FEFCE8" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="32" cy="35" r="11" fill="#FFFBEB" stroke="#CBD5E1" strokeWidth="2" />
        </>
      );
    case 'veg-spinach':
      return (
        <>
          <path d="M32 56 L32 36 M32 46 L21 36 M32 46 L43 36" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="21" cy="30" rx="10" ry="15" transform="rotate(-22 21 30)" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <ellipse cx="43" cy="30" rx="10" ry="15" transform="rotate(22 43 30)" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <ellipse cx="32" cy="24" rx="11" ry="16" fill="#22C55E" stroke="#14532D" strokeWidth="2.2" />
          <path d="M32 13 L32 37" stroke="#86EFAC" strokeWidth="1.6" />
        </>
      );
    case 'veg-okra':
      return (
        <>
          <g transform="rotate(-20 26 34)">
            <path d="M22 14 L30 14 L28 52 Q26 56 24 52 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
            <line x1="26" y1="16" x2="26" y2="51" stroke="#15803D" strokeWidth="1.4" />
          </g>
          <g transform="rotate(14 40 34)">
            <path d="M36 14 L44 14 L42 52 Q40 56 38 52 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
            <line x1="40" y1="16" x2="40" y2="51" stroke="#15803D" strokeWidth="1.4" />
          </g>
        </>
      );
    case 'veg-beetroot':
      return (
        <>
          <path d="M32 20 C24 10, 17 10, 18 18 C23 20, 28 21, 32 20Z" fill="#22C55E" />
          <path d="M32 20 C40 10, 47 10, 46 18 C41 20, 36 21, 32 20Z" fill="#16A34A" />
          <path d="M32 20 L32 9" stroke="#BE123C" strokeWidth="2.5" />
          <path d="M32 20 C46 20, 50 34, 44 45 C39 51, 34 54, 32 58 C30 54, 25 51, 20 45 C14 34, 18 20, 32 20Z" fill="#9D174D" stroke="#831843" strokeWidth="2.5" />
          <ellipse cx="25" cy="33" rx="3.5" ry="6" fill="#F472B6" opacity="0.45" />
        </>
      );
    case 'veg-bottle-gourd':
      return (
        <>
          <path d="M32 8 L32 14" stroke="#4D7C0F" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M27 14 C31 12, 33 12, 37 14 C39 20, 38 25, 42 32 C47 41, 45 54, 32 56 C19 54, 17 41, 22 32 C26 25, 25 20, 27 14Z"
            fill="#BEF264"
            stroke="#4D7C0F"
            strokeWidth="2.5"
          />
          <ellipse cx="26" cy="40" rx="3" ry="8" fill="#ECFCCB" opacity="0.65" />
        </>
      );
    case 'veg-bitter-gourd':
      return (
        <>
          <ellipse cx="32" cy="34" rx="13" ry="22" transform="rotate(-18 32 34)" fill="#15803D" stroke="#14532D" strokeWidth="2.4" />
          {[
            [24, 22], [31, 20], [21, 30], [29, 28], [37, 27],
            [24, 38], [32, 36], [40, 35], [29, 45], [37, 44], [35, 51],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.6" fill="#4ADE80" stroke="#14532D" strokeWidth="1" />
          ))}
        </>
      );
    case 'veg-ridge-gourd':
      return (
        <>
          <path
            d="M44 12 C48 14, 47 22, 42 32 C37 42, 30 51, 22 54 C17 55, 16 49, 20 40 C25 30, 34 17, 44 12Z"
            fill="#16A34A"
            stroke="#14532D"
            strokeWidth="2.4"
          />
          <path d="M42 15 L20 50 M45 19 L25 52 M39 14 L19 44" stroke="#86EFAC" strokeWidth="1.6" />
        </>
      );
    case 'veg-drumstick':
      return (
        <>
          <line x1="16" y1="52" x2="42" y2="12" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
          <line x1="25" y1="54" x2="50" y2="16" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
          <line x1="16" y1="52" x2="42" y2="12" stroke="#86EFAC" strokeWidth="1.6" strokeDasharray="4 4" />
          <line x1="25" y1="54" x2="50" y2="16" stroke="#DCFCE7" strokeWidth="1.6" strokeDasharray="4 4" />
        </>
      );
    case 'veg-green-beans':
      return (
        <>
          <path d="M16 46 Q28 30 38 14" stroke="#16A34A" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M24 50 Q35 34 45 18" stroke="#22C55E" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M32 52 Q42 38 51 24" stroke="#4ADE80" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        </>
      );
    case 'veg-turnip':
      return (
        <>
          <path d="M32 18 C24 9, 17 11, 20 18 Z" fill="#22C55E" />
          <path d="M32 18 C40 9, 47 11, 44 18 Z" fill="#16A34A" />
          <path d="M32 18 C47 18, 50 35, 42 46 C37 51, 34 53, 32 58 C30 53, 27 51, 22 46 C14 35, 17 18, 32 18Z" fill="#FAF5FF" stroke="#6B21A8" strokeWidth="2.4" />
          <path d="M18 32 C22 20, 42 20, 46 32 C41 35, 23 35, 18 32Z" fill="#A855F7" />
        </>
      );
    case 'veg-pointed-gourd':
      return (
        <>
          <path d="M16 46 C16 32, 32 16, 48 16 C48 32, 32 48, 16 46Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.4" />
          <path d="M21 43 Q32 32 45 19 M19 37 Q29 27 40 18 M26 45 Q36 36 46 26" stroke="#DCFCE7" strokeWidth="1.8" fill="none" />
        </>
      );
    case 'veg-taro':
      return (
        <>
          <ellipse cx="32" cy="36" rx="16" ry="20" transform="rotate(-12 32 36)" fill="#A16207" stroke="#713F12" strokeWidth="2.5" />
          <path d="M19 28 Q32 25 44 30 M17 37 Q32 34 47 39 M20 46 Q32 44 43 47" stroke="#713F12" strokeWidth="2" fill="none" />
        </>
      );
    case 'veg-ash-gourd':
      return (
        <>
          <ellipse cx="32" cy="36" rx="22" ry="16" fill="#CBD5E1" stroke="#475569" strokeWidth="2.4" />
          <ellipse cx="32" cy="36" rx="18" ry="13" fill="#DCFCE7" opacity="0.65" />
          <path d="M22 23 Q32 36 22 49 M42 23 Q32 36 42 49" stroke="#94A3B8" strokeWidth="1.6" fill="none" />
        </>
      );
    case 'veg-fenugreek':
      return (
        <>
          <path d="M32 54 L32 22 M32 42 L20 34 M32 36 L44 28" stroke="#15803D" strokeWidth="2.6" strokeLinecap="round" />
          {[
            [27, 19], [37, 19], [32, 13],
            [16, 33], [21, 28], [21, 38],
            [47, 27], [42, 23], [43, 33],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.8" fill="#22C55E" stroke="#15803D" strokeWidth="1.4" />
          ))}
        </>
      );
    case 'veg-coriander':
      return (
        <>
          <path d="M32 56 L32 24 M32 44 L19 32 M32 42 L45 30" stroke="#15803D" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M22 24 C17 16, 26 10, 32 16 C38 10, 47 16, 42 24 C38 28, 26 28, 22 24Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
          <path d="M12 34 C9 28, 17 24, 21 29 C23 34, 16 39, 12 34Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
          <path d="M43 29 C47 24, 55 28, 52 34 C48 39, 41 34, 43 29Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
        </>
      );
    case 'veg-mint':
      return (
        <>
          <path d="M32 54 L32 30" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M32 34 C16 32, 12 20, 22 14 C30 14, 34 24, 32 34Z" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <path d="M32 34 C48 32, 52 20, 42 14 C34 14, 30 24, 32 34Z" fill="#34D399" stroke="#047857" strokeWidth="2" />
          <path d="M32 38 C22 40, 18 48, 26 52 C32 50, 34 44, 32 38Z" fill="#059669" />
        </>
      );
    case 'veg-lettuce':
      return (
        <>
          <circle cx="32" cy="34" r="20" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.4" />
          <path d="M16 30 Q22 20 32 24 Q42 18 48 30 Q46 44 32 48 Q18 44 16 30Z" fill="#BBF7D0" stroke="#22C55E" strokeWidth="2" />
          <path d="M24 34 Q32 28 40 34 Q32 42 24 34Z" fill="#DCFCE7" stroke="#4ADE80" strokeWidth="1.6" />
        </>
      );
    case 'veg-zucchini':
      return (
        <>
          <path d="M16 46 C15 41, 34 21, 44 16 C49 14, 52 19, 49 24 C44 33, 25 51, 19 50 C17 50, 16 48, 16 46Z" fill="#15803D" stroke="#14532D" strokeWidth="2.4" />
          <path d="M46 16 L51 11 L53 15 Z" fill="#FACC15" />
          <ellipse cx="32" cy="33" rx="3" ry="11" transform="rotate(42 32 33)" fill="#4ADE80" opacity="0.45" />
        </>
      );
    case 'veg-celery':
      return (
        <>
          <path d="M23 54 L20 24 M32 54 L32 20 M41 54 L44 24" stroke="#84CC16" strokeWidth="6" strokeLinecap="round" />
          <path d="M20 52 L44 52" stroke="#ECFCCB" strokeWidth="6" strokeLinecap="round" />
          <circle cx="19" cy="19" r="6" fill="#22C55E" />
          <circle cx="32" cy="15" r="7" fill="#4ADE80" />
          <circle cx="45" cy="19" r="6" fill="#22C55E" />
        </>
      );
    case 'veg-spring-onion':
      return (
        <>
          <path d="M26 42 L22 10 M32 42 L32 8 M38 42 L42 12" stroke="#22C55E" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="32" cy="46" rx="9" ry="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.2" />
          <path d="M28 56 L27 60 M32 56 L32 61 M36 56 L37 60" stroke="#94A3B8" strokeWidth="1.6" />
        </>
      );
    case 'veg-cluster-beans':
      return (
        <>
          <path d="M32 14 L18 46 M32 14 L27 50 M32 14 L37 50 M32 14 L46 46" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="32" cy="13" r="4" fill="#15803D" />
        </>
      );
    case 'veg-snake-gourd':
      return (
        <>
          <path d="M16 18 C34 12, 48 26, 32 36 C18 44, 30 56, 48 50" stroke="#22C55E" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M16 18 C34 12, 48 26, 32 36 C18 44, 30 56, 48 50" stroke="#DCFCE7" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
        </>
      );
    case 'veg-ivy-gourd':
      return (
        <>
          <ellipse cx="24" cy="36" rx="8" ry="14" transform="rotate(-18 24 36)" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <ellipse cx="41" cy="34" rx="8" ry="14" transform="rotate(18 41 34)" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <line x1="22" y1="26" x2="26" y2="46" stroke="#BBF7D0" strokeWidth="1.6" />
          <line x1="43" y1="24" x2="39" y2="44" stroke="#BBF7D0" strokeWidth="1.6" />
        </>
      );
    case 'veg-amaranth':
      return (
        <>
          <path d="M32 56 L32 28" stroke="#BE123C" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="22" cy="30" rx="9" ry="14" transform="rotate(-24 22 30)" fill="#E11D48" stroke="#881337" strokeWidth="2" />
          <ellipse cx="42" cy="30" rx="9" ry="14" transform="rotate(24 42 30)" fill="#BE123C" stroke="#881337" strokeWidth="2" />
          <ellipse cx="32" cy="22" rx="10" ry="14" fill="#F43F5E" stroke="#881337" strokeWidth="2" />
          <path d="M32 12 L32 32" stroke="#FDA4AF" strokeWidth="1.6" />
        </>
      );
    case 'veg-asparagus':
      return (
        <>
          {[22, 32, 42].map((x, idx) => (
            <g key={x}>
              <rect x={x - 3} y={idx === 1 ? 14 : 18} width="6" height={idx === 1 ? 42 : 38} rx="3" fill={idx === 1 ? '#22C55E' : '#16A34A'} stroke="#14532D" strokeWidth="1.8" />
              <polygon points={`${x},${idx === 1 ? 7 : 11} ${x - 4.2},${idx === 1 ? 18 : 22} ${x + 4.2},${idx === 1 ? 18 : 22}`} fill="#15803D" stroke="#14532D" strokeWidth="1.6" />
              <path d={`M${x - 3} ${idx === 1 ? 26 : 30} L${x} ${idx === 1 ? 23 : 27} L${x + 3} ${idx === 1 ? 26 : 30}`} stroke="#86EFAC" strokeWidth="1.5" fill="none" />
            </g>
          ))}
          <rect x="17" y="40" width="30" height="5" rx="2.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        </>
      );
    case 'veg-artichoke':
      return (
        <>
          <rect x="28" y="44" width="8" height="13" rx="3" fill="#65A30D" stroke="#3F6212" strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="18" ry="19" fill="#84CC16" stroke="#3F6212" strokeWidth="2.2" />
          <path d="M18 38 L25 22 L32 36 L39 22 L46 38" fill="#4D7C0F" stroke="#365314" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M21 26 L32 12 L43 26" fill="#A3E635" stroke="#365314" strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 44 L32 30 L40 44 Z" fill="#65A30D" stroke="#365314" strokeWidth="1.8" />
        </>
      );
    case 'veg-leek':
      return (
        <>
          <path d="M26 30 L16 10 L26 20 L32 8 L38 20 L48 10 L38 30 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" strokeLinejoin="round" />
          <rect x="25" y="28" width="14" height="24" rx="5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.2" />
          <path d="M25 32 L39 32" stroke="#86EFAC" strokeWidth="4" />
          <path d="M28 52 L26 58 M32 52 L32 59 M36 52 L38 58" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'veg-yam':
      return (
        <>
          <path
            d="M12 36 C12 22, 24 15, 36 17 C47 19, 53 28, 50 40 C48 50, 36 54, 24 52 C14 50, 12 43, 12 36Z"
            fill="#78350F"
            stroke="#451A03"
            strokeWidth="2.5"
          />
          <circle cx="22" cy="28" r="2.2" fill="#451A03" opacity="0.6" />
          <circle cx="31" cy="24" r="2" fill="#451A03" opacity="0.6" />
          <circle cx="20" cy="40" r="2" fill="#451A03" opacity="0.6" />
          <ellipse cx="42" cy="42" rx="11" ry="9" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <ellipse cx="42" cy="42" rx="6.5" ry="5" fill="#FED7AA" />
        </>
      );
    case 'veg-lotus-stem':
      return (
        <>
          <ellipse cx="22" cy="28" rx="11" ry="15" transform="rotate(-24 22 28)" fill="#E7D3B7" stroke="#A16207" strokeWidth="2.2" />
          <circle cx="37" cy="36" r="17" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="37" cy="36" r="2.6" fill="#B45309" />
          {[0, 51, 102, 154, 205, 257, 308].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 37 + Math.cos(rad) * 9;
            const cy = 36 + Math.sin(rad) * 9;
            return <circle key={deg} cx={cx} cy={cy} r="2.9" fill="#92400E" />;
          })}
        </>
      );
    case 'veg-spiny-gourd':
      return (
        <>
          <path d="M32 10 L32 16" stroke="#14532D" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="32" cy="36" rx="17" ry="19" fill="#22C55E" stroke="#15803D" strokeWidth="2.4" />
          {[
            [18, 26], [46, 26], [15, 36], [49, 36], [18, 46], [46, 46],
            [26, 23], [38, 23], [24, 34], [32, 30], [40, 34], [26, 44], [38, 44], [32, 48],
          ].map(([x, y], i) => (
            <polygon key={i} points={`${x},${y - 3} ${x - 2.4},${y + 2} ${x + 2.4},${y + 2}`} fill="#86EFAC" stroke="#14532D" strokeWidth="1" />
          ))}
        </>
      );
    case 'veg-bamboo-shoot':
      return (
        <>
          <path d="M32 10 L49 52 Q32 56 15 52 Z" fill="#FEF08A" stroke="#A16207" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M18 46 Q32 34 48 48 L49 52 Q32 56 15 52 Z" fill="#A16207" stroke="#713F12" strokeWidth="1.8" />
          <path d="M21 37 Q32 27 45 39 L47 45 Q32 38 19 45 Z" fill="#84CC16" stroke="#4D7C0F" strokeWidth="1.8" />
          <path d="M25 27 Q32 20 41 29 L43 35 Q32 29 22 35 Z" fill="#D97706" stroke="#78350F" strokeWidth="1.6" />
        </>
      );
    case 'veg-brussels-sprouts':
      return (
        <>
          <rect x="29" y="10" width="6" height="46" rx="3" fill="#84CC16" stroke="#4D7C0F" strokeWidth="2" />
          {[
            [22, 20], [42, 22], [21, 34], [43, 36], [23, 47], [41, 48],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="7.5" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
              <path d={`M${x - 4} ${y} Q${x} ${y - 4} ${x + 4} ${y}`} stroke="#BBF7D0" strokeWidth="1.5" fill="none" />
            </g>
          ))}
        </>
      );
    case 'veg-broad-beans':
      return (
        <>
          <path
            d="M14 42 C18 22, 34 14, 52 16 C48 34, 34 46, 14 42Z"
            fill="#16A34A"
            stroke="#14532D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M18 49 C26 36, 40 31, 54 34 C50 47, 36 55, 18 49Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="2.2"
          />
          <circle cx="29" cy="44" r="3.6" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.4" />
          <circle cx="38" cy="41" r="3.6" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.4" />
          <circle cx="46" cy="39" r="3.2" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.4" />
        </>
      );
    case 'veg-bok-choy':
      return (
        <>
          <ellipse cx="21" cy="22" rx="9" ry="13" transform="rotate(-18 21 22)" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <ellipse cx="43" cy="22" rx="9" ry="13" transform="rotate(18 43 22)" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <ellipse cx="32" cy="18" rx="10" ry="13" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <path d="M20 30 Q24 44 26 54 L38 54 Q40 44 44 30 Q38 35 32 34 Q26 35 20 30Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.2" />
          <path d="M27 34 L29 53 M37 34 L35 53" stroke="#CBD5E1" strokeWidth="1.6" />
        </>
      );
    case 'veg-parsnip':
      return (
        <>
          <path d="M32 20 C24 10, 17 11, 20 19 Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
          <path d="M32 20 C40 10, 47 11, 44 19 Z" fill="#16A34A" stroke="#15803D" strokeWidth="1.6" />
          <path d="M32 20 L32 9" stroke="#15803D" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M21 22 Q32 18 43 22 L34 55 Q32 58 30 55 Z" fill="#FEFCE8" stroke="#CA8A04" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M25 30 L34 30 M27 38 L37 38 M29 45 L35 45" stroke="#D97706" strokeWidth="1.5" opacity="0.55" strokeLinecap="round" />
        </>
      );
    case 'veg-malabar-spinach':
      return (
        <>
          <path d="M16 54 Q30 38 46 14" stroke="#BE123C" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M25 40 C12 38, 10 24, 21 22 C27 22, 30 30, 25 40Z" fill="#15803D" stroke="#14532D" strokeWidth="2" />
          <path d="M35 30 C48 28, 52 16, 42 12 C34 12, 32 20, 35 30Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <path d="M33 42 C46 42, 50 52, 40 55 C33 55, 30 49, 33 42Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <circle cx="29" cy="24" r="2.6" fill="#6B21A8" />
          <circle cx="33" cy="20" r="2.4" fill="#6B21A8" />
        </>
      );

    /* ========================== INSECTS & SMALL CREATURES (42) ========================== */
    case 'insect-dragonfly':
      return (
        <>
          <ellipse cx="19" cy="24" rx="14" ry="4.5" transform="rotate(-15 19 24)" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.6" />
          <ellipse cx="45" cy="24" rx="14" ry="4.5" transform="rotate(15 45 24)" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.6" />
          <ellipse cx="20" cy="33" rx="12" ry="3.8" transform="rotate(12 20 33)" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <ellipse cx="44" cy="33" rx="12" ry="3.8" transform="rotate(-12 44 33)" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="29.5" y="18" width="5" height="36" rx="2.5" fill="#06B6D4" stroke="#0E7490" strokeWidth="1.8" />
          <circle cx="32" cy="15" r="5" fill="#0891B2" />
          <circle cx="29.5" cy="14" r="2" fill="#FEF08A" />
          <circle cx="34.5" cy="14" r="2" fill="#FEF08A" />
        </>
      );
    case 'insect-cricket':
      return (
        <>
          <path d="M18 26 Q10 14 6 12 M21 24 Q14 11 12 8" stroke="#78350F" strokeWidth="1.8" fill="none" />
          <ellipse cx="34" cy="36" rx="16" ry="9" fill="#92400E" stroke="#451A03" strokeWidth="2.2" />
          <circle cx="20" cy="33" r="6" fill="#78350F" />
          <path d="M36 38 L46 24 L54 46" stroke="#451A03" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 42 L22 50 M33 43 L32 51" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'insect-firefly':
      return (
        <>
          <circle cx="44" cy="42" r="14" fill="#FEF08A" opacity="0.65" />
          <ellipse cx="28" cy="24" rx="11" ry="5" transform="rotate(-28 28 24)" fill="#E2E8F0" stroke="#475569" strokeWidth="1.6" />
          <ellipse cx="38" cy="22" rx="11" ry="5" transform="rotate(-8 38 22)" fill="#F1F5F9" stroke="#475569" strokeWidth="1.6" />
          <ellipse cx="32" cy="36" rx="14" ry="8" transform="rotate(20 32 36)" fill="#334155" stroke="#0F172A" strokeWidth="2" />
          <circle cx="43" cy="41" r="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.6" />
          <circle cx="19" cy="30" r="5" fill="#1E293B" />
        </>
      );
    case 'insect-silkworm':
      return (
        <>
          <ellipse cx="47" cy="42" rx="10" ry="7" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="16" cy="34" r="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="24" cy="32" r="6.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="32" cy="34" r="6.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="39" cy="36" r="5.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="14" cy="33" r="1.4" fill="#1E293B" />
        </>
      );
    case 'insect-praying-mantis':
      return (
        <>
          <path d="M22 48 L36 30 L26 18" stroke="#15803D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M30 25 L20 26 L23 36" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <polygon points="22,12 31,15 25,21" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
          <path d="M32 36 L44 48 M28 42 L38 52" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'insect-bumblebee':
      return (
        <>
          <ellipse cx="26" cy="21" rx="8" ry="11" transform="rotate(-20 26 21)" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.8" />
          <ellipse cx="38" cy="21" rx="8" ry="11" transform="rotate(20 38 21)" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.8" />
          <ellipse cx="32" cy="39" rx="18" ry="14" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <line x1="25" y1="26" x2="25" y2="52" stroke="#1E293B" strokeWidth="5" />
          <line x1="36" y1="26" x2="36" y2="52" stroke="#1E293B" strokeWidth="5" />
          <circle cx="18" cy="37" r="2.2" fill="#1E293B" />
        </>
      );
    case 'insect-termite':
      return (
        <>
          <circle cx="20" cy="32" r="6" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
          <ellipse cx="31" cy="33" rx="6" ry="5" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
          <ellipse cx="44" cy="34" rx="10" ry="7" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.8" />
          <path d="M15 28 L10 22 M15 36 L10 42 M28 38 L24 46 M34 38 L34 47 M41 40 L44 48" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'insect-wasp':
      return (
        <>
          <ellipse cx="28" cy="20" rx="12" ry="4.5" transform="rotate(-24 28 20)" fill="#E0F2FE" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="17" cy="32" r="5" fill="#1E293B" />
          <ellipse cx="26" cy="33" rx="6" ry="5.5" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          <path d="M32 34 C38 29, 49 32, 54 39 C47 44, 37 43, 32 36 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          <line x1="39" y1="31" x2="38" y2="42" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="45" y1="33" x2="44" y2="42" stroke="#1E293B" strokeWidth="2.8" />
        </>
      );
    case 'insect-moth':
      return (
        <>
          <path d="M32 28 C16 14, 6 24, 14 38 C20 44, 28 40, 32 36Z" fill="#E7E5E4" stroke="#78716C" strokeWidth="2" />
          <path d="M32 28 C48 14, 58 24, 50 38 C44 44, 36 40, 32 36Z" fill="#E7E5E4" stroke="#78716C" strokeWidth="2" />
          <circle cx="19" cy="30" r="3.5" fill="#A8A29E" />
          <circle cx="45" cy="30" r="3.5" fill="#A8A29E" />
          <ellipse cx="32" cy="34" rx="4.5" ry="13" fill="#78350F" />
          <path d="M30 20 Q25 13 21 14 M34 20 Q39 13 43 14" stroke="#78350F" strokeWidth="2" fill="none" />
        </>
      );
    case 'insect-cicada':
      return (
        <>
          <ellipse cx="22" cy="38" rx="9" ry="18" transform="rotate(18 22 38)" fill="#E0F2FE" stroke="#64748B" strokeWidth="1.8" />
          <ellipse cx="42" cy="38" rx="9" ry="18" transform="rotate(-18 42 38)" fill="#E0F2FE" stroke="#64748B" strokeWidth="1.8" />
          <ellipse cx="32" cy="34" rx="8" ry="17" fill="#65A30D" stroke="#365314" strokeWidth="2.2" />
          <circle cx="26" cy="20" r="2.8" fill="#DC2626" />
          <circle cx="38" cy="20" r="2.8" fill="#DC2626" />
        </>
      );
    case 'insect-dung-beetle':
      return (
        <>
          <circle cx="46" cy="40" r="12" fill="#A16207" stroke="#713F12" strokeWidth="2.2" />
          <ellipse cx="23" cy="36" rx="12" ry="9" transform="rotate(20 23 36)" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2.2" />
          <path d="M32 39 L38 45 M28 43 L34 50 M16 42 L12 50" stroke="#1E3A8A" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'insect-aphid':
      return (
        <>
          <path d="M10 48 Q32 38 54 48" stroke="#15803D" strokeWidth="5" strokeLinecap="round" fill="none" />
          <ellipse cx="33" cy="32" rx="13" ry="10" fill="#84CC16" stroke="#3F6212" strokeWidth="2" />
          <circle cx="20" cy="33" r="4.5" fill="#65A30D" />
          <path d="M16 30 L10 23 M25 40 L23 47 M34 41 L35 47 M42 39 L45 45" stroke="#3F6212" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'insect-locust':
      return (
        <>
          <ellipse cx="34" cy="34" rx="18" ry="7.5" fill="#F59E0B" stroke="#B45309" strokeWidth="2.2" />
          <circle cx="17" cy="31" r="5.5" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <path d="M36 35 L47 20 L55 45" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 27 L8 22" stroke="#92400E" strokeWidth="2" />
        </>
      );
    case 'insect-weevil':
      return (
        <>
          <ellipse cx="36" cy="36" rx="14" ry="10" fill="#78350F" stroke="#451A03" strokeWidth="2.2" />
          <circle cx="22" cy="34" r="5.5" fill="#92400E" stroke="#451A03" strokeWidth="2" />
          <path d="M17 34 Q10 34 8 42" stroke="#451A03" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M28 44 L24 52 M36 45 L36 53 M44 44 L48 51" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'insect-stag-beetle':
      return (
        <>
          <path d="M25 22 C18 14, 19 8, 26 11 M39 22 C46 14, 45 8, 38 11" stroke="#7C2D12" strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <ellipse cx="32" cy="40" rx="12" ry="15" fill="#9A3412" stroke="#431407" strokeWidth="2.4" />
          <line x1="32" y1="26" x2="32" y2="55" stroke="#431407" strokeWidth="2" />
          <circle cx="32" cy="24" r="6" fill="#7C2D12" />
        </>
      );
    case 'insect-silverfish':
      return (
        <>
          <path d="M16 32 C18 22, 34 22, 48 32 C34 42, 18 42, 16 32Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2.2" />
          <path d="M48 32 L57 25 M48 32 L59 32 M48 32 L57 39" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 30 L8 23 M16 34 L8 41" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'insect-stick-insect':
      return (
        <>
          <line x1="12" y1="48" x2="52" y2="20" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="18" y1="34" x2="48" y2="22" stroke="#65A30D" strokeWidth="4" strokeLinecap="round" />
          <path d="M24 31 L20 42 M33 28 L33 40 M42 25 L48 36" stroke="#4D7C0F" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'insect-monarch-butterfly':
      return (
        <>
          <path d="M32 30 C16 10, 6 18, 12 34 C16 39, 25 36, 32 34Z" fill="#F97316" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M32 30 C48 10, 58 18, 52 34 C48 39, 39 36, 32 34Z" fill="#F97316" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M32 35 C18 35, 13 48, 22 52 C28 53, 31 44, 32 39Z" fill="#FB923C" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M32 35 C46 35, 51 48, 42 52 C36 53, 33 44, 32 39Z" fill="#FB923C" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M16 24 L29 31 M48 24 L35 31" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="12" cy="21" r="1.4" fill="#FFFFFF" />
          <circle cx="52" cy="21" r="1.4" fill="#FFFFFF" />
          <circle cx="15" cy="29" r="1.3" fill="#FFFFFF" />
          <circle cx="49" cy="29" r="1.3" fill="#FFFFFF" />
          <ellipse cx="32" cy="35" rx="3.2" ry="12" fill="#0F172A" />
          <path d="M30 23 Q26 15 23 16 M34 23 Q38 15 41 16" stroke="#0F172A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>
      );
    case 'insect-swallowtail-butterfly':
      return (
        <>
          <path d="M32 29 C16 10, 7 18, 13 33 C17 37, 25 35, 32 33Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M32 29 C48 10, 57 18, 51 33 C47 37, 39 35, 32 33Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M32 34 C19 35, 15 46, 21 51 L19 58 L25 51 C29 50, 31 44, 32 39Z" fill="#FDE047" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M32 34 C45 35, 49 46, 43 51 L45 58 L39 51 C35 50, 33 44, 32 39Z" fill="#FDE047" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M20 20 L27 29 M44 20 L37 29" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="24" cy="45" r="2.2" fill="#38BDF8" />
          <circle cx="40" cy="45" r="2.2" fill="#38BDF8" />
          <ellipse cx="32" cy="34" rx="3" ry="11" fill="#1E293B" />
          <path d="M30 23 Q26 16 24 17 M34 23 Q38 16 40 17" stroke="#1E293B" strokeWidth="1.8" fill="none" />
        </>
      );
    case 'insect-blue-morpho':
      return (
        <>
          <path d="M32 29 C14 9, 5 20, 12 35 C17 40, 25 36, 32 34Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2.6" />
          <path d="M32 29 C50 9, 59 20, 52 35 C47 40, 39 36, 32 34Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2.6" />
          <path d="M32 35 C17 35, 13 49, 23 53 C28 53, 31 45, 32 39Z" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.4" />
          <path d="M32 35 C47 35, 51 49, 41 53 C36 53, 33 45, 32 39Z" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.4" />
          <ellipse cx="21" cy="27" rx="5.5" ry="3.5" transform="rotate(-18 21 27)" fill="#93C5FD" opacity="0.7" />
          <ellipse cx="43" cy="27" rx="5.5" ry="3.5" transform="rotate(18 43 27)" fill="#93C5FD" opacity="0.7" />
          <ellipse cx="32" cy="35" rx="3" ry="12" fill="#0F172A" />
          <path d="M30 23 Q26 15 22 15 M34 23 Q38 15 42 15" stroke="#0F172A" strokeWidth="1.8" fill="none" />
        </>
      );
    case 'insect-atlas-moth':
      return (
        <>
          <path d="M32 26 C18 14, 7 15, 7 25 C10 34, 18 39, 32 36Z" fill="#C2410C" stroke="#7C2D12" strokeWidth="2.2" />
          <path d="M32 26 C46 14, 57 15, 57 25 C54 34, 46 39, 32 36Z" fill="#C2410C" stroke="#7C2D12" strokeWidth="2.2" />
          <path d="M32 36 C20 37, 15 49, 23 52 C28 53, 31 45, 32 40Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.2" />
          <path d="M32 36 C44 37, 49 49, 41 52 C36 53, 33 45, 32 40Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.2" />
          <polygon points="18,27 23,24 23,31" fill="#FEF3C7" stroke="#7C2D12" strokeWidth="1.3" />
          <polygon points="46,27 41,24 41,31" fill="#FEF3C7" stroke="#7C2D12" strokeWidth="1.3" />
          <ellipse cx="32" cy="35" rx="4.5" ry="12" fill="#78350F" />
          <path d="M29 22 L22 15 M35 22 L42 15" stroke="#D97706" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );
    case 'insect-luna-moth':
      return (
        <>
          <path d="M32 28 C16 12, 7 19, 13 33 C18 37, 26 35, 32 33Z" fill="#86EFAC" stroke="#15803D" strokeWidth="2.2" />
          <path d="M32 28 C48 12, 57 19, 51 33 C46 37, 38 35, 32 33Z" fill="#86EFAC" stroke="#15803D" strokeWidth="2.2" />
          <path d="M32 34 C20 35, 16 44, 21 49 C22 53, 18 57, 15 59 C22 58, 27 52, 29 45 C31 42, 31 39, 32 38Z" fill="#BBF7D0" stroke="#15803D" strokeWidth="2" />
          <path d="M32 34 C44 35, 48 44, 43 49 C42 53, 46 57, 49 59 C42 58, 37 52, 35 45 C33 42, 33 39, 32 38Z" fill="#BBF7D0" stroke="#15803D" strokeWidth="2" />
          <circle cx="20" cy="27" r="3" fill="#FEF08A" stroke="#9333EA" strokeWidth="1.4" />
          <circle cx="44" cy="27" r="3" fill="#FEF08A" stroke="#9333EA" strokeWidth="1.4" />
          <ellipse cx="32" cy="33" rx="3.8" ry="10.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" />
          <path d="M30 22 L24 15 M34 22 L40 15" stroke="#CA8A04" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'insect-carpenter-bee':
      return (
        <>
          <ellipse cx="25" cy="20" rx="9" ry="11" transform="rotate(-24 25 20)" fill="#E0E7FF" stroke="#6366F1" strokeWidth="1.8" />
          <ellipse cx="39" cy="20" rx="9" ry="11" transform="rotate(24 39 20)" fill="#E0E7FF" stroke="#6366F1" strokeWidth="1.8" />
          <ellipse cx="32" cy="39" rx="18" ry="13.5" fill="#1E1B4B" stroke="#0F172A" strokeWidth="2.4" />
          <ellipse cx="23" cy="37" rx="5" ry="9" fill="#FACC15" opacity="0.85" />
          <ellipse cx="37" cy="34" rx="7" ry="3.5" fill="#818CF8" opacity="0.45" />
          <circle cx="17" cy="37" r="2.2" fill="#E0E7FF" />
        </>
      );
    case 'insect-weaver-ant':
      return (
        <>
          <path d="M10 52 Q32 42 54 50 L50 56 Q32 50 12 56 Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
          <circle cx="19" cy="31" r="6" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <ellipse cx="31" cy="33" rx="6.5" ry="4.5" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
          <ellipse cx="45" cy="33" rx="9.5" ry="7" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <path d="M15 26 L9 18 M18 25 L15 16" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <path d="M27 37 L22 46 M32 37 L33 47 M37 37 L44 46" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'insect-leafcutter-ant':
      return (
        <>
          <path d="M14 26 C18 9, 44 9, 50 24 C38 28, 24 29, 14 26Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
          <path d="M18 23 Q32 17 46 21" stroke="#BBF7D0" strokeWidth="1.6" fill="none" />
          <circle cx="21" cy="38" r="5.5" fill="#9A3412" stroke="#431407" strokeWidth="2" />
          <ellipse cx="32" cy="40" rx="6" ry="4.5" fill="#B45309" stroke="#431407" strokeWidth="2" />
          <ellipse cx="45" cy="40" rx="8.5" ry="6.5" fill="#9A3412" stroke="#431407" strokeWidth="2" />
          <path d="M21 32 L24 25 M28 44 L24 53 M34 44 L35 53 M40 45 L46 53" stroke="#431407" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'insect-hornet':
      return (
        <>
          <ellipse cx="28" cy="19" rx="14" ry="5" transform="rotate(-22 28 19)" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.6" />
          <ellipse cx="36" cy="22" rx="12" ry="4.5" transform="rotate(-8 36 22)" fill="#FDE68A" stroke="#92400E" strokeWidth="1.6" />
          <circle cx="15" cy="33" r="6" fill="#92400E" stroke="#451A03" strokeWidth="2" />
          <ellipse cx="26" cy="34" rx="7" ry="6" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          <path d="M32 35 C39 27, 51 31, 56 39 C49 46, 38 45, 32 38 Z" fill="#F59E0B" stroke="#451A03" strokeWidth="2.2" />
          <line x1="39" y1="30" x2="38" y2="44" stroke="#451A03" strokeWidth="3.2" />
          <line x1="46" y1="32" x2="45" y2="44" stroke="#451A03" strokeWidth="3.2" />
        </>
      );
    case 'insect-damselfly':
      return (
        <>
          <ellipse cx="27" cy="21" rx="13" ry="4" transform="rotate(-55 27 21)" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <ellipse cx="35" cy="21" rx="12" ry="3.8" transform="rotate(-42 35 21)" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.6" />
          <line x1="16" y1="48" x2="46" y2="26" stroke="#06B6D4" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="48" cy="25" r="4.5" fill="#0891B2" stroke="#155E75" strokeWidth="1.6" />
          <circle cx="49" cy="22" r="2" fill="#FEF08A" />
          <circle cx="51" cy="26" r="2" fill="#FEF08A" />
        </>
      );
    case 'insect-crimson-dragonfly':
      return (
        <>
          <ellipse cx="19" cy="25" rx="14" ry="4.5" transform="rotate(-14 19 25)" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.6" />
          <ellipse cx="45" cy="25" rx="14" ry="4.5" transform="rotate(14 45 25)" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.6" />
          <ellipse cx="20" cy="34" rx="12" ry="3.8" transform="rotate(12 20 34)" fill="#FECDD3" stroke="#E11D48" strokeWidth="1.5" />
          <ellipse cx="44" cy="34" rx="12" ry="3.8" transform="rotate(-12 44 34)" fill="#FECDD3" stroke="#E11D48" strokeWidth="1.5" />
          <rect x="29.5" y="18" width="5" height="36" rx="2.5" fill="#E11D48" stroke="#9F1239" strokeWidth="1.8" />
          <circle cx="32" cy="15" r="5" fill="#BE123C" />
          <circle cx="29.5" cy="14" r="2" fill="#FDE047" />
          <circle cx="34.5" cy="14" r="2" fill="#FDE047" />
        </>
      );
    case 'insect-green-darner':
      return (
        <>
          <ellipse cx="19" cy="25" rx="14" ry="4.5" transform="rotate(-16 19 25)" fill="#DCFCE7" stroke="#059669" strokeWidth="1.6" />
          <ellipse cx="45" cy="25" rx="14" ry="4.5" transform="rotate(16 45 25)" fill="#DCFCE7" stroke="#059669" strokeWidth="1.6" />
          <ellipse cx="20" cy="34" rx="12" ry="3.8" transform="rotate(10 20 34)" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <ellipse cx="44" cy="34" rx="12" ry="3.8" transform="rotate(-10 44 34)" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="29.5" y="30" width="5" height="24" rx="2.5" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.6" />
          <rect x="29" y="18" width="6" height="14" rx="3" fill="#10B981" stroke="#047857" strokeWidth="1.8" />
          <circle cx="32" cy="15" r="5" fill="#059669" />
          <circle cx="29.5" cy="14" r="2" fill="#A7F3D0" />
          <circle cx="34.5" cy="14" r="2" fill="#A7F3D0" />
        </>
      );
    case 'insect-rhinoceros-beetle':
      return (
        <>
          <path d="M22 28 C14 24, 12 14, 19 10 C18 16, 20 20, 26 23 Z" fill="#451A03" stroke="#292524" strokeWidth="1.8" />
          <ellipse cx="38" cy="36" rx="16" ry="12" fill="#78350F" stroke="#292524" strokeWidth="2.4" />
          <circle cx="22" cy="35" r="7.5" fill="#57534E" stroke="#292524" strokeWidth="2.2" />
          <path d="M24 44 L20 53 M35 47 L35 55 M46 45 L51 53" stroke="#292524" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="40" cy="31" rx="7" ry="3" fill="#B45309" opacity="0.55" />
        </>
      );
    case 'insect-jewel-beetle':
      return (
        <>
          <path d="M29 14 L23 8 M35 14 L41 8" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
          <path d="M21 26 L13 22 M43 26 L51 22 M20 38 L12 40 M44 38 L52 40 M23 48 L16 54 M41 48 L48 54" stroke="#065F46" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="32" cy="35" rx="12" ry="20" fill="#10B981" stroke="#064E3B" strokeWidth="2.4" />
          <ellipse cx="32" cy="36" rx="8" ry="15" fill="#34D399" opacity="0.55" />
          <line x1="32" y1="22" x2="32" y2="54" stroke="#064E3B" strokeWidth="2" />
          <path d="M24 27 L40 27" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M23 39 L41 39" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'insect-yellow-ladybird':
      return (
        <>
          <path d="M27 16 L23 10 M37 16 L41 10" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="21" r="8" fill="#1E293B" />
          <circle cx="32" cy="38" r="18" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <line x1="32" y1="21" x2="32" y2="56" stroke="#1E293B" strokeWidth="2.2" />
          {[
            [23, 32], [41, 32], [21, 42], [43, 42], [26, 48], [38, 48],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.7" fill="#1E293B" />
          ))}
        </>
      );
    case 'insect-tortoise-beetle':
      return (
        <>
          <ellipse cx="32" cy="34" rx="22" ry="20" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2.2" opacity="0.9" />
          <ellipse cx="32" cy="34" rx="15" ry="14" fill="#F59E0B" stroke="#B45309" strokeWidth="2.2" />
          <line x1="32" y1="20" x2="32" y2="48" stroke="#92400E" strokeWidth="1.8" />
          <ellipse cx="26" cy="29" rx="3.5" ry="5" transform="rotate(-20 26 29)" fill="#FEF08A" opacity="0.7" />
          <path d="M29 14 L26 9 M35 14 L38 9" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'insect-katydid':
      return (
        <>
          <path d="M18 26 Q8 12 6 8 M20 24 Q13 10 14 6" stroke="#15803D" strokeWidth="1.8" fill="none" />
          <path d="M20 34 C24 20, 46 20, 54 34 C46 44, 26 44, 20 34Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.4" />
          <path d="M23 34 L51 34 M32 34 L38 26 M40 34 L45 28" stroke="#BBF7D0" strokeWidth="1.6" />
          <circle cx="17" cy="31" r="5" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <path d="M36 39 L47 26 L53 48" stroke="#14532D" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'insect-mole-cricket':
      return (
        <>
          <path d="M8 52 Q32 44 56 52 L56 56 L8 56 Z" fill="#A16207" opacity="0.45" />
          <ellipse cx="37" cy="35" rx="16" ry="9.5" fill="#92400E" stroke="#451A03" strokeWidth="2.3" />
          <ellipse cx="21" cy="34" rx="7.5" ry="7" fill="#78350F" stroke="#451A03" strokeWidth="2.2" />
          <path d="M17 39 L10 46 L16 49 L22 43 Z" fill="#D97706" stroke="#451A03" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M33 43 L31 51 M43 43 L48 51" stroke="#451A03" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="17" cy="32" r="1.6" fill="#FEF08A" />
        </>
      );
    case 'insect-leaf-insect':
      return (
        <>
          <path d="M32 14 C46 18, 52 34, 46 48 C41 55, 23 55, 18 48 C12 34, 18 18, 32 14Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.4" />
          <line x1="32" y1="16" x2="32" y2="52" stroke="#15803D" strokeWidth="2" />
          <path d="M32 25 L22 31 M32 25 L42 31 M32 36 L21 43 M32 36 L43 43" stroke="#15803D" strokeWidth="1.6" />
          <circle cx="32" cy="12" r="4.5" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
          <path d="M19 24 L10 20 M45 24 L54 20 M16 38 L8 42 M48 38 L56 42" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );
    case 'insect-woolly-bear':
      return (
        <>
          {[14, 21, 28, 35, 42, 49].map((x, idx) => {
            const isRust = idx >= 2 && idx <= 3;
            return (
              <g key={x}>
                <line x1={x} y1="22" x2={x} y2="44" stroke={isRust ? '#C2410C' : '#1E293B'} strokeWidth="2" strokeLinecap="round" />
                <circle cx={x} cy="34" r="7" fill={isRust ? '#EA580C' : '#334155'} stroke={isRust ? '#7C2D12' : '#0F172A'} strokeWidth="2" />
              </g>
            );
          })}
          <circle cx="12" cy="33" r="1.6" fill="#FEF08A" />
        </>
      );
    case 'arachnid-garden-spider':
      return (
        <>
          <circle cx="32" cy="32" r="24" fill="none" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
          <path d="M8 32 L56 32 M32 8 L32 56 M15 15 L49 49 M49 15 L15 49" stroke="#E2E8F0" strokeWidth="1.1" />
          {/* 8 legs (4 left, 4 right) — Arachnid! */}
          <path d="M26 26 L14 14 M25 30 L10 25 M25 35 L10 41 M26 40 L15 52" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M38 26 L50 14 M39 30 L54 25 M39 35 L54 41 M38 40 L49 52" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
          {/* 2 body segments */}
          <circle cx="32" cy="24" r="6" fill="#78350F" stroke="#292524" strokeWidth="2" />
          <ellipse cx="32" cy="38" rx="9" ry="10.5" fill="#F59E0B" stroke="#451A03" strokeWidth="2.2" />
          <path d="M27 35 L37 35 M28 41 L36 41" stroke="#451A03" strokeWidth="2" />
        </>
      );
    case 'arachnid-jumping-spider':
      return (
        <>
          {/* 8 agile legs — Arachnid! */}
          <path d="M23 26 L12 18 M21 31 L9 29 M22 36 L10 42 M24 41 L14 51" stroke="#44403C" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M41 26 L52 18 M43 31 L55 29 M42 36 L54 42 M40 41 L50 51" stroke="#44403C" strokeWidth="2.4" strokeLinecap="round" />
          {/* 2 compact fuzzy body segments */}
          <ellipse cx="32" cy="41" rx="10" ry="9" fill="#A8A29E" stroke="#44403C" strokeWidth="2.2" />
          <rect x="22" y="21" width="20" height="15" rx="7" fill="#78716C" stroke="#292524" strokeWidth="2.2" />
          {/* Iconic big sparkling forward eyes */}
          <circle cx="28" cy="27" r="3.4" fill="#0F172A" />
          <circle cx="36" cy="27" r="3.4" fill="#0F172A" />
          <circle cx="27" cy="26" r="1.2" fill="#FFFFFF" />
          <circle cx="35" cy="26" r="1.2" fill="#FFFFFF" />
          <circle cx="23.5" cy="26.5" r="1.4" fill="#0F172A" />
          <circle cx="40.5" cy="26.5" r="1.4" fill="#0F172A" />
        </>
      );
    case 'creature-garden-snail':
      return (
        <>
          <path d="M12 48 C14 42, 42 42, 48 38 C52 36, 54 44, 48 48 C40 52, 16 52, 12 48Z" fill="#FEF3C7" stroke="#A16207" strokeWidth="2.2" />
          <path d="M47 38 L52 28 M50 40 L57 31" stroke="#A16207" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="52" cy="27" r="2" fill="#1E293B" />
          <circle cx="57" cy="30" r="2" fill="#1E293B" />
          <circle cx="29" cy="32" r="15" fill="#D97706" stroke="#78350F" strokeWidth="2.4" />
          <path d="M29 32 C29 27, 35 27, 35 32 C35 39, 24 39, 23 32 C22 23, 35 20, 40 28" fill="none" stroke="#FEF3C7" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'creature-earthworm':
      return (
        <>
          <path d="M10 54 Q32 42 54 54 Z" fill="#92400E" opacity="0.6" />
          <path
            d="M16 46 C14 34, 24 22, 34 26 C42 29, 44 18, 52 22"
            stroke="#F472B6"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M16 46 C14 34, 24 22, 34 26 C42 29, 44 18, 52 22"
            stroke="#DB2777"
            strokeWidth="1.8"
            strokeDasharray="3 5"
            fill="none"
          />
          <circle cx="26" cy="26" r="5.8" fill="#FBCFE8" stroke="#BE185D" strokeWidth="1.6" />
          <circle cx="52" cy="21" r="1.5" fill="#1E293B" />
        </>
      );
    case 'creature-millipede':
      return (
        <>
          <path
            d="M46 42 A15 15 0 1 1 44 20"
            stroke="#78350F"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M46 42 A15 15 0 1 1 44 20"
            stroke="#F59E0B"
            strokeWidth="2.4"
            strokeDasharray="3 5"
            fill="none"
          />
          <path d="M46 19 L52 14 M47 22 L54 20" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
          {[0, 40, 80, 120, 160, 200, 240].map((deg) => {
            const rad = ((deg + 45) * Math.PI) / 180;
            const x1 = 33 + Math.cos(rad) * 10;
            const y1 = 31 + Math.sin(rad) * 10;
            const x2 = 33 + Math.cos(rad) * 6;
            const y2 = 31 + Math.sin(rad) * 6;
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#451A03" strokeWidth="1.8" strokeLinecap="round" />;
          })}
        </>
      );

    /* ========================== SEASONS (2) ========================== */
    case 'season-varsha':
      return (
        <>
          <path d="M16 24 A10 10 0 0 1 35 20 A9 9 0 0 1 48 27 L16 27 Z" fill="#64748B" />
          <path d="M20 38 A14 12 0 0 1 48 38 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="2" />
          <path d="M34 38 L34 52 Q34 56 30 55" stroke="#78350F" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="22" cy="31" r="2" fill="#38BDF8" />
          <circle cx="34" cy="30" r="2" fill="#38BDF8" />
          <circle cx="46" cy="31" r="2" fill="#38BDF8" />
        </>
      );
    case 'season-shishira':
      return (
        <>
          <path d="M8 52 L24 28 L36 42 L44 32 L56 52 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <path d="M18 37 L24 28 L29 34 Z M41 36 L44 32 L48 37 Z" fill="#FFFFFF" />
          <circle cx="44" cy="18" r="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <line x1="44" y1="10" x2="44" y2="26" stroke="#0284C7" strokeWidth="1.8" />
          <line x1="36" y1="18" x2="52" y2="18" stroke="#0284C7" strokeWidth="1.8" />
        </>
      );

    /* ========================== OPPOSITES (4) ========================== */
    case 'opp-clean-dirty':
      return (
        <>
          <rect x="16" y="20" width="32" height="32" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.4" />
          <circle cx="25" cy="32" r="5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.8" />
          <circle cx="39" cy="39" r="6" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M46 14 L48 19 L53 21 L48 23 L46 28 L44 23 L39 21 L44 19 Z" fill="#FACC15" />
        </>
      );
    case 'opp-start-stop':
      return (
        <>
          <circle cx="32" cy="32" r="21" fill="#22C55E" stroke="#15803D" strokeWidth="2.6" />
          <polygon points="27,21 45,32 27,43" fill="#FFFFFF" />
        </>
      );
    case 'opp-neat-messy':
      return (
        <>
          <rect x="14" y="18" width="36" height="34" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />
          <rect x="20" y="24" width="24" height="7" rx="2" fill="#38BDF8" />
          <rect x="20" y="34" width="24" height="7" rx="2" fill="#4ADE80" />
          <path d="M26 46 L30 49 L39 42" stroke="#15803D" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'opp-summer-winter':
      return (
        <>
          <circle cx="28" cy="32" r="14" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.4" />
          <rect x="44" y="16" width="8" height="28" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <circle cx="48" cy="46" r="6" fill="#EF4444" stroke="#B91C1C" strokeWidth="2" />
          <rect x="46.5" y="24" width="3" height="20" fill="#EF4444" />
        </>
      );
    default:
      return null;
  }
}

export function WorldItemPicture({
  itemId,
  emoji,
  secondaryEmoji,
  size = 'md',
  alt,
}: WorldItemPictureProps) {
  const styles = SIZE_CLASSES[size];
  const useCustom = hasCustomWorldArtwork(itemId);

  return (
    <span className="inline-flex items-center justify-center gap-1.5 leading-none select-none">
      {useCustom && itemId ? (
        <svg
          viewBox="0 0 64 64"
          className={`${styles.svg} shrink-0 drop-shadow-2xs`}
          role={alt ? 'img' : undefined}
          aria-label={alt}
          aria-hidden={alt ? undefined : true}
        >
          {renderCustomSvg(itemId)}
        </svg>
      ) : (
        <span className={styles.emoji} aria-hidden="true">
          {emoji}
        </span>
      )}
      {secondaryEmoji && (
        <span className={styles.sub} aria-hidden="true">
          {secondaryEmoji}
        </span>
      )}
    </span>
  );
}
