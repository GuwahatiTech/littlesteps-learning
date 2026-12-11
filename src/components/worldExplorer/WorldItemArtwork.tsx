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

    /* ========================== ANIMALS (30) ========================== */
    case 'animal-yak':
      return (
        <>
          <path d="M14 48 Q10 42 13 35" stroke="#57534E" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="34" cy="37" rx="18" ry="13" fill="#57534E" stroke="#292524" strokeWidth="2" />
          <path d="M17 44 Q22 52 27 46 Q32 52 37 46 Q42 52 47 45 L48 39 L17 39 Z" fill="#44403C" stroke="#292524" strokeWidth="1.6" />
          <rect x="21" y="48" width="5" height="9" rx="2" fill="#292524" />
          <rect x="39" y="48" width="5" height="9" rx="2" fill="#292524" />
          <circle cx="45" cy="29" r="10" fill="#57534E" stroke="#292524" strokeWidth="2" />
          <path d="M38 22 Q32 14 39 10" stroke="#FEF3C7" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M51 22 Q58 14 51 10" stroke="#FEF3C7" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <ellipse cx="47" cy="34" rx="6" ry="4.5" fill="#A8A29E" stroke="#292524" strokeWidth="1.5" />
          <circle cx="42" cy="27" r="1.7" fill="#FFFBEB" />
          <circle cx="49" cy="27" r="1.7" fill="#FFFBEB" />
          <circle cx="45" cy="34" r="1.1" fill="#292524" />
          <circle cx="49" cy="34" r="1.1" fill="#292524" />
        </>
      );
    case 'animal-mithun':
      return (
        <>
          <path d="M13 38 Q9 44 12 49" stroke="#292524" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="32" cy="35" rx="18" ry="12" fill="#292524" stroke="#0F172A" strokeWidth="2" />
          <rect x="19" y="43" width="5" height="8" rx="1.5" fill="#292524" />
          <rect x="27" y="43" width="5" height="8" rx="1.5" fill="#292524" />
          <rect x="37" y="43" width="5" height="8" rx="1.5" fill="#292524" />
          <rect x="43" y="43" width="5" height="8" rx="1.5" fill="#292524" />
          <rect x="19" y="49" width="5" height="8" rx="1.5" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
          <rect x="27" y="49" width="5" height="8" rx="1.5" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
          <rect x="37" y="49" width="5" height="8" rx="1.5" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
          <rect x="43" y="49" width="5" height="8" rx="1.5" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
          <circle cx="47" cy="27" r="9.5" fill="#334155" stroke="#0F172A" strokeWidth="2" />
          <path d="M40 20 Q34 11 43 10" stroke="#E2E8F0" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M52 20 Q60 12 52 10" stroke="#E2E8F0" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <ellipse cx="49" cy="32" rx="5.5" ry="3.8" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="44" cy="25" r="1.6" fill="#FFFFFF" />
          <circle cx="51" cy="25" r="1.6" fill="#FFFFFF" />
        </>
      );
    case 'animal-mule':
      return (
        <>
          <path d="M13 37 Q9 43 11 50" stroke="#451A03" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <ellipse cx="30" cy="38" rx="16" ry="10" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <path d="M38 33 L44 21 L50 24 L44 37 Z" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
          <path d="M38 30 L42 20" stroke="#451A03" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="18" y="45" width="4.5" height="12" rx="2" fill="#92400E" stroke="#78350F" strokeWidth="1.4" />
          <rect x="26" y="45" width="4.5" height="12" rx="2" fill="#92400E" stroke="#78350F" strokeWidth="1.4" />
          <rect x="36" y="45" width="4.5" height="12" rx="2" fill="#92400E" stroke="#78350F" strokeWidth="1.4" />
          <rect x="42" y="45" width="4.5" height="12" rx="2" fill="#92400E" stroke="#78350F" strokeWidth="1.4" />
          <ellipse cx="43" cy="12" rx="2.6" ry="8" transform="rotate(-15 43 12)" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
          <ellipse cx="50" cy="12" rx="2.6" ry="8" transform="rotate(14 50 12)" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
          <ellipse cx="49" cy="23" rx="8" ry="6" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
          <ellipse cx="55" cy="25" rx="4.2" ry="3.6" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.4" />
          <circle cx="48" cy="21" r="1.6" fill="#1E293B" />
        </>
      );
    case 'animal-pigeon':
      return (
        <>
          <path d="M12 43 L22 39 L19 47 Z" fill="#475569" stroke="#334155" strokeWidth="1.6" />
          <ellipse cx="33" cy="39" rx="15" ry="11" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <path d="M23 37 Q33 31 44 38 Q35 45 23 41 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1.6" />
          <line x1="27" y1="38" x2="39" y2="39" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <path d="M39 24 Q46 25 45 34 Q38 35 37 28 Z" fill="#34D399" opacity="0.85" />
          <circle cx="44" cy="22" r="7.5" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <polygon points="51,21 57,23 51,25" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
          <circle cx="46" cy="21" r="1.7" fill="#1E293B" />
          <path d="M30 49 L30 56 M27 56 L33 56 M38 49 L38 56 M35 56 L41 56" stroke="#F43F5E" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'animal-canary':
      return (
        <>
          <line x1="12" y1="52" x2="52" y2="52" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M13 42 L24 37 L20 46 Z" fill="#EAB308" stroke="#A16207" strokeWidth="1.8" />
          <ellipse cx="33" cy="36" rx="14" ry="12" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <ellipse cx="30" cy="37" rx="8.5" ry="5.5" transform="rotate(-12 30 37)" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.6" />
          <circle cx="43" cy="24" r="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="50,23 57,25 50,27" fill="#F97316" stroke="#C2410C" strokeWidth="1.2" />
          <circle cx="45" cy="22.5" r="1.8" fill="#1E293B" />
          <circle cx="47" cy="26" r="2" fill="#FDA4AF" opacity="0.65" />
          <path d="M30 47 L30 52 M37 47 L37 52" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M51 14 L51 18 M51 14 L56 12 L56 16" stroke="#0EA5E9" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="18" r="1.5" fill="#0EA5E9" />
          <circle cx="55" cy="16" r="1.5" fill="#0EA5E9" />
        </>
      );
    case 'animal-guinea-pig':
      return (
        <>
          <ellipse cx="33" cy="38" rx="20" ry="14" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.2" />
          <path d="M18 31 Q28 24 34 33 Q28 44 16 40 Z" fill="#F59E0B" />
          <path d="M36 25 Q48 25 51 35 Q43 39 36 33 Z" fill="#92400E" />
          <ellipse cx="42" cy="26" rx="4" ry="5.5" transform="rotate(20 42 26)" fill="#78350F" stroke="#451A03" strokeWidth="1.5" />
          <circle cx="47" cy="35" r="2.1" fill="#1E293B" />
          <circle cx="47.6" cy="34.3" r="0.7" fill="#FFFFFF" />
          <ellipse cx="52" cy="39" rx="2.4" ry="1.8" fill="#FB7185" />
          <ellipse cx="22" cy="51" rx="4" ry="2.5" fill="#FDA4AF" stroke="#92400E" strokeWidth="1.4" />
          <ellipse cx="42" cy="51" rx="4" ry="2.5" fill="#FDA4AF" stroke="#92400E" strokeWidth="1.4" />
        </>
      );
    case 'animal-goose':
      return (
        <>
          <ellipse cx="30" cy="43" rx="17" ry="10.5" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <path d="M21 41 Q31 36 40 42 Q32 48 21 45 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M42 40 C44 31 44 23 46 17" stroke="#FFFFFF" strokeWidth="8.5" fill="none" strokeLinecap="round" />
          <path d="M42 40 C44 31 44 23 46 17" stroke="#64748B" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="46" cy="16" r="6.5" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <path d="M51 15 L59 17 L51 19.5 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.3" />
          <circle cx="48" cy="15" r="1.5" fill="#1E293B" />
          <path d="M26 53 L26 58 M23 58 L30 58 M35 53 L35 58 M32 58 L39 58" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'animal-quail':
      return (
        <>
          <ellipse cx="32" cy="39" rx="15" ry="12" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="29" cy="40" rx="9" ry="6.5" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
          <circle cx="26" cy="38" r="1.5" fill="#FEF3C7" />
          <circle cx="32" cy="39" r="1.5" fill="#FEF3C7" />
          <circle cx="29" cy="43" r="1.5" fill="#FEF3C7" />
          <circle cx="36" cy="44" r="1.5" fill="#FEF3C7" />
          <circle cx="44" cy="27" r="7.5" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          <path d="M45 20 Q47 12 52 13" stroke="#451A03" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="52" cy="13" r="2.2" fill="#451A03" />
          <polygon points="51,26 57,28 51,30" fill="#F59E0B" stroke="#78350F" strokeWidth="1.2" />
          <circle cx="46" cy="25.5" r="1.6" fill="#FFFFFF" />
          <circle cx="46.4" cy="25.5" r="0.9" fill="#0F172A" />
          <path d="M29 50 L29 56 M36 50 L36 56" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'animal-guinea-fowl':
      return (
        <>
          <ellipse cx="30" cy="40" rx="17" ry="12.5" fill="#334155" stroke="#0F172A" strokeWidth="2" />
          <circle cx="22" cy="36" r="1.6" fill="#F8FAFC" />
          <circle cx="28" cy="34" r="1.6" fill="#F8FAFC" />
          <circle cx="35" cy="35" r="1.6" fill="#F8FAFC" />
          <circle cx="25" cy="41" r="1.6" fill="#F8FAFC" />
          <circle cx="32" cy="41" r="1.6" fill="#F8FAFC" />
          <circle cx="39" cy="41" r="1.6" fill="#F8FAFC" />
          <circle cx="28" cy="46" r="1.6" fill="#F8FAFC" />
          <circle cx="36" cy="46" r="1.6" fill="#F8FAFC" />
          <circle cx="46" cy="25" r="7" fill="#BAE6FD" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M43 18 L47 11 L50 18 Z" fill="#B45309" stroke="#78350F" strokeWidth="1.4" />
          <polygon points="52,24 58,26 52,28" fill="#F59E0B" stroke="#78350F" strokeWidth="1.2" />
          <ellipse cx="51" cy="30" rx="2.2" ry="3.2" fill="#EF4444" />
          <circle cx="48" cy="24" r="1.5" fill="#0F172A" />
          <path d="M27 52 L27 57 M35 52 L35 57" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'animal-alpaca':
      return (
        <>
          <rect x="20" y="45" width="4.5" height="12" rx="2" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
          <rect x="35" y="45" width="4.5" height="12" rx="2" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
          <path d="M16 40 C13 33 19 29 24 31 C28 27 36 28 39 32 C45 31 47 38 43 43 C42 48 34 49 29 47 C23 49 16 46 16 40 Z" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <rect x="36" y="18" width="9" height="18" rx="4.5" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <ellipse cx="38" cy="11" rx="2" ry="5" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
          <ellipse cx="44" cy="11" rx="2" ry="5" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
          <circle cx="43" cy="19" r="7" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <circle cx="41" cy="14" r="3.5" fill="#FFFBEB" />
          <circle cx="45" cy="18" r="1.6" fill="#1E293B" />
          <ellipse cx="48" cy="21" rx="3" ry="2.2" fill="#FDE68A" />
        </>
      );
    case 'animal-llama':
      return (
        <>
          <rect x="17" y="44" width="4.5" height="13" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
          <rect x="24" y="44" width="4.5" height="13" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
          <rect x="35" y="44" width="4.5" height="13" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
          <rect x="41" y="44" width="4.5" height="13" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
          <ellipse cx="30" cy="38" rx="16" ry="9.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <rect x="22" y="30" width="14" height="12" rx="2" fill="#0D9488" stroke="#115E59" strokeWidth="1.5" />
          <line x1="22" y1="35" x2="36" y2="35" stroke="#FB7185" strokeWidth="2.5" />
          <line x1="22" y1="39" x2="36" y2="39" stroke="#FDE047" strokeWidth="2" />
          <rect x="39" y="17" width="8" height="21" rx="4" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <path d="M40 16 Q37 8 42 7 Q43 12 43 16 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
          <path d="M46 16 Q49 8 45 7 Q44 12 44 16 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
          <ellipse cx="46" cy="19" rx="7" ry="5" fill="#FDE68A" stroke="#78350F" strokeWidth="1.8" />
          <circle cx="46" cy="18" r="1.5" fill="#1E293B" />
        </>
      );
    case 'animal-emu':
      return (
        <>
          <ellipse cx="27" cy="36" rx="14" ry="11" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          <path d="M16 37 Q24 44 36 39" stroke="#92400E" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M36 30 C39 24 39 18 41 13" stroke="#64748B" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <circle cx="42" cy="12" r="5" fill="#78350F" stroke="#451A03" strokeWidth="1.8" />
          <polygon points="46,11 53,13 46,15" fill="#334155" />
          <circle cx="43.5" cy="11.5" r="1.4" fill="#FDE047" />
          <path d="M25 46 L23 58 M20 58 L27 58 M31 46 L33 58 M30 58 L37 58" stroke="#451A03" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="48" cy="52" rx="5.5" ry="7" fill="#065F46" stroke="#064E3B" strokeWidth="1.8" />
          <circle cx="46" cy="50" r="1.2" fill="#6EE7B7" opacity="0.7" />
        </>
      );
    case 'animal-leopard':
      return (
        <>
          <path d="M12 40 Q6 32 13 26" stroke="#F59E0B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="30" cy="39" rx="16" ry="10" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
          <rect x="19" y="46" width="4.5" height="10" rx="2" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <rect x="37" y="46" width="4.5" height="10" rx="2" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="24" cy="37" r="2.6" fill="none" stroke="#451A03" strokeWidth="1.6" />
          <circle cx="32" cy="35" r="2.6" fill="none" stroke="#451A03" strokeWidth="1.6" />
          <circle cx="37" cy="41" r="2.4" fill="none" stroke="#451A03" strokeWidth="1.6" />
          <circle cx="28" cy="43" r="2.2" fill="none" stroke="#451A03" strokeWidth="1.6" />
          <circle cx="42" cy="21" r="3" fill="#FBBF24" stroke="#B45309" strokeWidth="1.6" />
          <circle cx="51" cy="21" r="3" fill="#FBBF24" stroke="#B45309" strokeWidth="1.6" />
          <circle cx="46.5" cy="28" r="8.5" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
          <ellipse cx="46.5" cy="32" rx="4.5" ry="3" fill="#FEF3C7" />
          <circle cx="43.5" cy="26.5" r="1.5" fill="#15803D" />
          <circle cx="49.5" cy="26.5" r="1.5" fill="#15803D" />
          <polygon points="45,30 48,30 46.5,32" fill="#78350F" />
        </>
      );
    case 'animal-cheetah':
      return (
        <>
          <path d="M10 38 Q16 42 20 38" stroke="#EAB308" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <ellipse cx="32" cy="36" rx="15" ry="7.5" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <path d="M21 41 L16 55 M26 42 L24 55 M38 41 L43 55 M42 40 L48 54" stroke="#CA8A04" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="24" cy="35" r="1.5" fill="#1E293B" />
          <circle cx="29" cy="33" r="1.5" fill="#1E293B" />
          <circle cx="34" cy="36" r="1.5" fill="#1E293B" />
          <circle cx="38" cy="33" r="1.5" fill="#1E293B" />
          <circle cx="28" cy="38" r="1.5" fill="#1E293B" />
          <circle cx="48" cy="25" r="7.5" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <circle cx="43" cy="19" r="2.6" fill="#FDE047" stroke="#A16207" strokeWidth="1.5" />
          <circle cx="52" cy="19" r="2.6" fill="#FDE047" stroke="#A16207" strokeWidth="1.5" />
          <circle cx="45.5" cy="24" r="1.4" fill="#0F172A" />
          <circle cx="50.5" cy="24" r="1.4" fill="#0F172A" />
          <path d="M45.5 25.5 L46.5 30 M50.5 25.5 L49.5 30" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
          <polygon points="46.8,27.5 49.2,27.5 48,29.2" fill="#0F172A" />
        </>
      );
    case 'animal-sloth-bear':
      return (
        <>
          <circle cx="21" cy="17" r="5" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="43" cy="17" r="5" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <ellipse cx="32" cy="44" rx="17" ry="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <path d="M24 38 L32 47 L40 38" stroke="#FEF3C7" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="25" r="12" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <ellipse cx="32" cy="29" rx="6.5" ry="5" fill="#E7E5E4" stroke="#57534E" strokeWidth="1.4" />
          <circle cx="27" cy="22" r="1.7" fill="#FFFFFF" />
          <circle cx="37" cy="22" r="1.7" fill="#FFFFFF" />
          <ellipse cx="32" cy="27.5" rx="2.6" ry="1.8" fill="#0F172A" />
        </>
      );
    case 'animal-red-panda':
      return (
        <>
          <path d="M12 46 Q6 36 16 32 Q22 30 24 37" stroke="#EA580C" strokeWidth="8" fill="none" strokeLinecap="round" />
          <line x1="11" y1="39" x2="17" y2="41" stroke="#FEF3C7" strokeWidth="2.4" />
          <line x1="14" y1="34" x2="19" y2="37" stroke="#FEF3C7" strokeWidth="2.4" />
          <ellipse cx="34" cy="42" rx="14" ry="10.5" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <ellipse cx="26" cy="52" rx="4" ry="2.6" fill="#451A03" />
          <ellipse cx="42" cy="52" rx="4" ry="2.6" fill="#451A03" />
          <polygon points="29,15 35,21 26,23" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.8" />
          <polygon points="49,15 43,21 52,23" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="39" cy="27" r="10.5" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <ellipse cx="33.5" cy="30" rx="3.5" ry="2.4" fill="#FFFFFF" />
          <ellipse cx="44.5" cy="30" rx="3.5" ry="2.4" fill="#FFFFFF" />
          <ellipse cx="39" cy="32" rx="4.2" ry="3" fill="#FFFBEB" />
          <circle cx="35.5" cy="26" r="1.6" fill="#0F172A" />
          <circle cx="42.5" cy="26" r="1.6" fill="#0F172A" />
          <circle cx="39" cy="30.5" r="1.8" fill="#0F172A" />
        </>
      );
    case 'animal-giant-panda':
      return (
        <>
          <line x1="53" y1="14" x2="53" y2="54" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="56" cy="22" rx="4" ry="2" transform="rotate(-25 56 22)" fill="#4ADE80" />
          <circle cx="20" cy="17" r="5" fill="#0F172A" />
          <circle cx="40" cy="17" r="5" fill="#0F172A" />
          <ellipse cx="30" cy="44" rx="15" ry="13" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <path d="M16 40 Q30 35 44 40 L44 47 Q30 43 16 47 Z" fill="#0F172A" />
          <circle cx="30" cy="26" r="11.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <ellipse cx="25" cy="26" rx="3.8" ry="4.6" transform="rotate(-18 25 26)" fill="#0F172A" />
          <ellipse cx="35" cy="26" rx="3.8" ry="4.6" transform="rotate(18 35 26)" fill="#0F172A" />
          <circle cx="25.4" cy="25.3" r="1.2" fill="#FFFFFF" />
          <circle cx="34.6" cy="25.3" r="1.2" fill="#FFFFFF" />
          <ellipse cx="30" cy="30" rx="2.4" ry="1.6" fill="#0F172A" />
          <ellipse cx="21" cy="54" rx="4.5" ry="3" fill="#0F172A" />
          <ellipse cx="39" cy="54" rx="4.5" ry="3" fill="#0F172A" />
        </>
      );
    case 'animal-kangaroo':
      return (
        <>
          <path d="M22 47 Q10 49 7 42" stroke="#C2410C" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="33" cy="40" rx="11" ry="14" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <path d="M27 38 Q35 36 42 42 Q37 51 28 49 Z" fill="#FEF3C7" stroke="#9A3412" strokeWidth="1.5" />
          <circle cx="36" cy="38" r="4" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.3" />
          <circle cx="37.2" cy="37.5" r="1" fill="#0F172A" />
          <ellipse cx="35" cy="14" rx="2.5" ry="7" transform="rotate(-14 35 14)" fill="#EA580C" stroke="#9A3412" strokeWidth="1.6" />
          <ellipse cx="42" cy="14" rx="2.5" ry="7" transform="rotate(14 42 14)" fill="#EA580C" stroke="#9A3412" strokeWidth="1.6" />
          <ellipse cx="40" cy="23" rx="7.5" ry="5.5" fill="#EA580C" stroke="#9A3412" strokeWidth="1.8" />
          <circle cx="42" cy="22" r="1.5" fill="#0F172A" />
          <path d="M29 53 L26 57 L36 57 M38 53 L39 57 L47 57" stroke="#9A3412" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'animal-koala':
      return (
        <>
          <line x1="10" y1="54" x2="54" y2="34" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="52" cy="28" rx="5.5" ry="2.8" transform="rotate(-35 52 28)" fill="#22C55E" stroke="#15803D" strokeWidth="1.4" />
          <circle cx="19" cy="24" r="7.5" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <circle cx="19" cy="24" r="4" fill="#F8FAFC" />
          <circle cx="45" cy="24" r="7.5" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <circle cx="45" cy="24" r="4" fill="#F8FAFC" />
          <ellipse cx="32" cy="43" rx="11" ry="10" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <ellipse cx="32" cy="44" rx="6" ry="6" fill="#F8FAFC" />
          <circle cx="32" cy="26" r="11" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <ellipse cx="32" cy="29" rx="3.4" ry="4.8" fill="#1E293B" />
          <circle cx="26" cy="25" r="1.6" fill="#0F172A" />
          <circle cx="38" cy="25" r="1.6" fill="#0F172A" />
        </>
      );
    case 'animal-fox':
      return (
        <>
          <path d="M14 48 C6 42 8 30 18 32 C22 33 23 41 20 47 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
          <path d="M9 36 Q13 31 18 34 Q13 39 9 36 Z" fill="#FFFFFF" />
          <ellipse cx="33" cy="43" rx="13" ry="10.5" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
          <ellipse cx="35" cy="46" rx="6" ry="6.5" fill="#FFFBEB" />
          <polygon points="27,12 34,21 24,24" fill="#F97316" stroke="#9A3412" strokeWidth="1.8" />
          <polygon points="49,12 42,21 52,24" fill="#F97316" stroke="#9A3412" strokeWidth="1.8" />
          <polygon points="27,12 31,17 26,18" fill="#1E293B" />
          <polygon points="49,12 45,17 50,18" fill="#1E293B" />
          <path d="M25 25 Q38 17 51 25 L38 38 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
          <path d="M26 27 L38 37 L50 27 Q44 31 38 31 Q32 31 26 27 Z" fill="#FFFFFF" />
          <circle cx="33.5" cy="26" r="1.7" fill="#0F172A" />
          <circle cx="42.5" cy="26" r="1.7" fill="#0F172A" />
          <circle cx="38" cy="35.5" r="2" fill="#0F172A" />
        </>
      );
    case 'animal-hippo':
      return (
        <>
          <path d="M10 53 Q21 49 32 53 Q43 57 54 53" stroke="#38BDF8" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <ellipse cx="32" cy="39" rx="19" ry="13" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2" />
          <circle cx="22" cy="18" r="3.6" fill="#A78BFA" stroke="#5B21B6" strokeWidth="1.8" />
          <circle cx="42" cy="18" r="3.6" fill="#A78BFA" stroke="#5B21B6" strokeWidth="1.8" />
          <circle cx="32" cy="26" r="11" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2" />
          <ellipse cx="32" cy="35" rx="13" ry="8.5" fill="#C4B5FD" stroke="#5B21B6" strokeWidth="2" />
          <circle cx="26.5" cy="24" r="1.8" fill="#0F172A" />
          <circle cx="37.5" cy="24" r="1.8" fill="#0F172A" />
          <ellipse cx="26.5" cy="33" rx="1.8" ry="2.2" fill="#4C1D95" />
          <ellipse cx="37.5" cy="33" rx="1.8" ry="2.2" fill="#4C1D95" />
          <rect x="25" y="41" width="3.5" height="3.8" rx="1" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="1.1" />
          <rect x="35.5" y="41" width="3.5" height="3.8" rx="1" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="1.1" />
        </>
      );
    case 'animal-gharial':
      return (
        <>
          <path d="M8 50 Q20 46 32 50 Q44 54 56 50" stroke="#38BDF8" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M8 38 Q18 32 32 34 L42 35 L42 43 L28 44 Q16 44 8 38 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <rect x="40" y="36" width="17" height="4.5" rx="2.2" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
          <circle cx="56" cy="37.8" r="2.6" fill="#22C55E" stroke="#15803D" strokeWidth="1.5" />
          <path d="M18 34 L21 30 L24 33 L28 30 L31 33 L35 30 L38 34" stroke="#15803D" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
          <circle cx="39" cy="34.5" r="2.2" fill="#FEF08A" stroke="#15803D" strokeWidth="1.3" />
          <circle cx="39.3" cy="34.5" r="1" fill="#0F172A" />
          <path d="M23 44 L21 48 M35 44 L37 48" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'animal-rohu-fish':
      return (
        <>
          <polygon points="10,23 20,34 10,45 15,34" fill="#FB7185" stroke="#BE123C" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M27 24 Q35 16 41 25" fill="#FDA4AF" stroke="#BE123C" strokeWidth="1.6" />
          <path d="M29 44 Q35 50 39 43" fill="#FDA4AF" stroke="#BE123C" strokeWidth="1.6" />
          <ellipse cx="36" cy="34" rx="19" ry="11.5" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <path d="M20 31 Q36 22 53 31" fill="#94A3B8" opacity="0.7" />
          <path d="M27 32 Q29 34 27 36 M33 31 Q35 34 33 37 M39 32 Q41 34 39 36" stroke="#64748B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M44 27 Q42 34 44 41" stroke="#475569" strokeWidth="1.8" fill="none" />
          <circle cx="48.5" cy="32" r="2.1" fill="#0F172A" />
          <circle cx="49" cy="31.3" r="0.7" fill="#FFFFFF" />
          <circle cx="56" cy="22" r="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
          <circle cx="58" cy="16" r="1.4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
        </>
      );
    case 'animal-clownfish':
      return (
        <>
          <ellipse cx="14" cy="34" rx="6" ry="9" fill="#F97316" stroke="#1E293B" strokeWidth="2" />
          <path d="M26 23 Q34 14 42 23" fill="#FB923C" stroke="#1E293B" strokeWidth="2" />
          <ellipse cx="36" cy="34" rx="18" ry="12" fill="#F97316" stroke="#1E293B" strokeWidth="2" />
          <path d="M24 25 Q27 34 24 43" stroke="#FFFFFF" strokeWidth="4.5" fill="none" />
          <path d="M22 25 Q25 34 22 43 M26 25 Q29 34 26 43" stroke="#1E293B" strokeWidth="1.3" fill="none" />
          <path d="M35 22 Q38 34 35 46" stroke="#FFFFFF" strokeWidth="5.2" fill="none" />
          <path d="M32.5 22 Q35.5 34 32.5 46 M37.5 22 Q40.5 34 37.5 46" stroke="#1E293B" strokeWidth="1.4" fill="none" />
          <path d="M45 25 Q47 34 45 43" stroke="#FFFFFF" strokeWidth="3.8" fill="none" />
          <circle cx="49" cy="32" r="2.2" fill="#0F172A" />
          <circle cx="49.6" cy="31.3" r="0.8" fill="#FFFFFF" />
        </>
      );
    case 'animal-seahorse':
      return (
        <>
          <path d="M25 27 L19 25 L20 33 L25 31 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="1.5" />
          <path d="M38 18 L48 21 L47 25 L38 25" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M34 13 C26 14 25 24 29 29 C23 36 27 45 34 47 C41 49 41 56 34 56 C29 56 29 51 33 51" stroke="#F59E0B" strokeWidth="7.5" fill="none" strokeLinecap="round" />
          <path d="M34 13 C26 14 25 24 29 29 C23 36 27 45 34 47 C41 49 41 56 34 56 C29 56 29 51 33 51" stroke="#B45309" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="34" cy="19" r="6.5" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
          <circle cx="36" cy="18" r="1.7" fill="#0F172A" />
          <circle cx="36.5" cy="17.4" r="0.6" fill="#FFFFFF" />
          <line x1="27" y1="35" x2="34" y2="35" stroke="#B45309" strokeWidth="1.5" />
          <line x1="28" y1="40" x2="35" y2="40" stroke="#B45309" strokeWidth="1.5" />
        </>
      );
    case 'animal-starfish':
      return (
        <>
          <path d="M32 9 L38.5 23 L54 25 L42.5 35.5 L45.5 51 L32 43.5 L18.5 51 L21.5 35.5 L10 25 L25.5 23 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="18" r="1.5" fill="#FFE4E6" />
          <circle cx="44" cy="27" r="1.5" fill="#FFE4E6" />
          <circle cx="20" cy="27" r="1.5" fill="#FFE4E6" />
          <circle cx="39" cy="43" r="1.5" fill="#FFE4E6" />
          <circle cx="25" cy="43" r="1.5" fill="#FFE4E6" />
          <circle cx="28.5" cy="31" r="1.8" fill="#0F172A" />
          <circle cx="35.5" cy="31" r="1.8" fill="#0F172A" />
          <path d="M29 35.5 Q32 38.5 35 35.5" stroke="#881337" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>
      );
    case 'animal-jellyfish':
      return (
        <>
          <path d="M20 35 Q18 45 22 55 M28 36 Q26 47 29 56 M36 36 Q38 47 35 56 M44 35 Q46 45 42 55" stroke="#C084FC" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M14 33 C14 16 22 11 32 11 C42 11 50 16 50 33 Q44 37 38 33 Q32 37 26 33 Q20 37 14 33 Z" fill="#E9D5FF" stroke="#9333EA" strokeWidth="2.2" />
          <ellipse cx="26" cy="20" rx="4" ry="2.2" transform="rotate(-20 26 20)" fill="#FFFFFF" opacity="0.8" />
          <circle cx="27" cy="27" r="1.7" fill="#581C87" />
          <circle cx="37" cy="27" r="1.7" fill="#581C87" />
          <path d="M29.5 30 Q32 32 34.5 30" stroke="#581C87" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </>
      );
    case 'animal-crab':
      return (
        <>
          <path d="M18 39 L9 36 M17 44 L8 45 M19 48 L11 53 M46 39 L55 36 M47 44 L56 45 M45 48 L53 53" stroke="#DC2626" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M21 33 L15 23 M43 33 L49 23" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 24 C8 19 11 12 17 15 L15 20 L20 18 C21 23 16 27 12 24 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <path d="M52 24 C56 19 53 12 47 15 L49 20 L44 18 C43 23 48 27 52 24 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <line x1="27" y1="30" x2="25" y2="23" stroke="#991B1B" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="37" y1="30" x2="39" y2="23" stroke="#991B1B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="25" cy="22" r="2.8" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.5" />
          <circle cx="39" cy="22" r="2.8" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.5" />
          <circle cx="25" cy="22" r="1.2" fill="#0F172A" />
          <circle cx="39" cy="22" r="1.2" fill="#0F172A" />
          <ellipse cx="32" cy="40" rx="16" ry="11.5" fill="#EF4444" stroke="#991B1B" strokeWidth="2.2" />
          <path d="M27 42 Q32 45.5 37 42" stroke="#7F1D1D" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>
      );
    case 'animal-seal':
      return (
        <>
          <path d="M10 53 Q21 49 32 53 Q43 57 54 53" stroke="#38BDF8" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M11 45 L18 41 L17 50 Z" fill="#64748B" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M17 44 C20 34 30 30 39 24 C45 20 51 24 51 31 C51 42 41 49 27 49 C21 49 17 47 17 44 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <ellipse cx="36" cy="46" rx="7" ry="3.5" transform="rotate(15 36 46)" fill="#64748B" stroke="#334155" strokeWidth="1.6" />
          <circle cx="28" cy="39" r="1.6" fill="#64748B" />
          <circle cx="33" cy="36" r="1.4" fill="#64748B" />
          <circle cx="44" cy="27" r="2" fill="#0F172A" />
          <circle cx="44.6" cy="26.3" r="0.7" fill="#FFFFFF" />
          <circle cx="50" cy="30" r="1.9" fill="#0F172A" />
          <path d="M47 32 L54 31 M47 34 L54 35" stroke="#334155" strokeWidth="1.3" strokeLinecap="round" />
        </>
      );
    case 'animal-penguin':
      return (
        <>
          <ellipse cx="26" cy="54" rx="5.5" ry="2.8" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
          <ellipse cx="38" cy="54" rx="5.5" ry="2.8" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
          <ellipse cx="16" cy="38" rx="4.5" ry="10" transform="rotate(24 16 38)" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
          <ellipse cx="48" cy="38" rx="4.5" ry="10" transform="rotate(-24 48 38)" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
          <ellipse cx="32" cy="37" rx="14" ry="17" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <ellipse cx="32" cy="40" rx="9.5" ry="12.5" fill="#FFFFFF" />
          <circle cx="32" cy="21" r="10.5" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <path d="M24 23 Q27 29 32 28 Q37 29 40 23" fill="#FDE047" opacity="0.85" />
          <circle cx="28" cy="20" r="2.6" fill="#FFFFFF" />
          <circle cx="36" cy="20" r="2.6" fill="#FFFFFF" />
          <circle cx="28.3" cy="20" r="1.3" fill="#0F172A" />
          <circle cx="35.7" cy="20" r="1.3" fill="#0F172A" />
          <polygon points="28.5,23.5 35.5,23.5 32,28" fill="#F97316" stroke="#C2410C" strokeWidth="1.2" strokeLinejoin="round" />
        </>
      );
    case 'tr-cycle-rickshaw':
      return (
        <>
          <line x1="8" y1="54" x2="56" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Folding colourful canopy */}
          <path d="M12 34 C12 18 22 14 33 16 L31 34 Z" fill="#16A34A" stroke="#166534" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16 34 C17 22 23 18 32 19 L31 34 Z" fill="#FACC15" opacity="0.9" />
          <path d="M12 34 C13 26 17 21 23 19 L22 34 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.4" />
          {/* Passenger seat & frame */}
          <path d="M13 34 L34 34 L36 42 L15 42 Z" fill="#FCA5A5" stroke="#991B1B" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M34 42 L46 42 L48 29 M46 42 L42 32" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Rider saddle & handlebars */}
          <line x1="39" y1="31" x2="45" y2="31" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M46 29 L52 27" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="51" cy="26.5" r="2" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
          {/* Spoked wheels */}
          <circle cx="21" cy="46" r="7.5" fill="#FEF9C3" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="21" cy="46" r="2.2" fill="#1E293B" />
          <path d="M21 39 V53 M14 46 H28" stroke="#64748B" strokeWidth="1.1" />
          <circle cx="49" cy="47" r="6.5" fill="#FEF9C3" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="49" cy="47" r="2" fill="#1E293B" />
          <path d="M49 41 V53 M43 47 H55" stroke="#64748B" strokeWidth="1.1" />
        </>
      );
    case 'tr-tonga':
      return (
        <>
          <line x1="7" y1="54" x2="57" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Festive red canopy roof */}
          <path d="M9 22 Q20 14 32 22 L30 26 L11 26 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M11 26 Q14 28.5 17 26 Q20 28.5 23 26 Q26 28.5 29 26" stroke="#FACC15" strokeWidth="1.8" fill="none" />
          {/* Canopy poles & wooden carriage */}
          <line x1="12" y1="26" x2="12" y2="39" stroke="#78350F" strokeWidth="1.8" />
          <line x1="29" y1="26" x2="29" y2="39" stroke="#78350F" strokeWidth="1.8" />
          <rect x="10" y="34" width="21" height="9" rx="2.5" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
          {/* Wooden shafts to horse */}
          <line x1="31" y1="39" x2="43" y2="37" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
          {/* Friendly horse */}
          <path d="M39 40 C39 34 45 33 50 33 L52 24 L57 27 L55 32 L52 38 L53 52 M49 41 L49 52 M42 41 L41 52 M44 41 L45 52" stroke="#78350F" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="46" cy="38" rx="6.5" ry="4.2" fill="#D97706" stroke="#78350F" strokeWidth="1.7" />
          <path d="M50 35 L52 24 L57 27 L54 33 Z" fill="#D97706" stroke="#78350F" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="53.5" cy="27.2" r="0.9" fill="#0F172A" />
          <path d="M39 37 Q35 39 36 44" stroke="#451A03" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Tall spoked wooden wheel */}
          <circle cx="20" cy="45" r="8.5" fill="#FEF3C7" stroke="#78350F" strokeWidth="2.4" />
          <circle cx="20" cy="45" r="2.2" fill="#78350F" />
          <path d="M20 37 V53 M12 45 H28 M14.5 39.5 L25.5 50.5 M25.5 39.5 L14.5 50.5" stroke="#B45309" strokeWidth="1.2" />
        </>
      );
    case 'tr-e-rickshaw':
      return (
        <>
          <line x1="8" y1="54" x2="56" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Sunny white roof */}
          <path d="M13 19 Q31 15 47 19 L49 23 L11 23 Z" fill="#F8FAFC" stroke="#0369A1" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Support pillars & open sides */}
          <line x1="15" y1="23" x2="15" y2="39" stroke="#0284C7" strokeWidth="2" />
          <line x1="33" y1="23" x2="33" y2="39" stroke="#0284C7" strokeWidth="2" />
          <line x1="46" y1="23" x2="50" y2="37" stroke="#0284C7" strokeWidth="2.2" />
          {/* Windshield */}
          <path d="M46 23 L50 35 L43 35 L42 23 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.4" />
          {/* Passenger seat */}
          <rect x="17" y="33" width="14" height="5" rx="2" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.4" />
          {/* Sky-blue lower body */}
          <path d="M11 38 L52 38 L54 46 L11 46 Z" fill="#0EA5E9" stroke="#075985" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Electric lightning badge & headlight */}
          <polygon points="39,39.5 36.5,43 38.8,43 37.5,45.5 41.5,41.8 39.2,41.8" fill="#FDE047" />
          <circle cx="53.5" cy="40.5" r="2.2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
          {/* Wheels */}
          <circle cx="19" cy="48" r="5.8" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="19" cy="48" r="2.3" fill="#E2E8F0" />
          <circle cx="48" cy="48" r="5.8" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="48" cy="48" r="2.3" fill="#E2E8F0" />
        </>
      );
    case 'tr-camper-van':
      return (
        <>
          <line x1="7" y1="54" x2="57" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Roof luggage rack */}
          <rect x="16" y="16" width="20" height="4" rx="1.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.4" />
          <line x1="14" y1="21" x2="40" y2="21" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
          {/* Rounded van body */}
          <path d="M10 46 L10 26 C10 22 13 21 17 21 L44 21 C49 21 53 26 55 34 L56 46 Z" fill="#14B8A6" stroke="#115E59" strokeWidth="2" strokeLinejoin="round" />
          {/* Warm cream centre band */}
          <path d="M10 35 L55 35 L56 41 L10 41 Z" fill="#FEF3C7" />
          {/* Windows & cosy curtain */}
          <rect x="14" y="25" width="12" height="8.5" rx="2" fill="#E0F2FE" stroke="#0F766E" strokeWidth="1.5" />
          <path d="M14 25 L18 25 L16 33.5 L14 33.5 Z" fill="#FDA4AF" />
          <rect x="29" y="25" width="10" height="8.5" rx="2" fill="#E0F2FE" stroke="#0F766E" strokeWidth="1.5" />
          <path d="M42 25 L49 25 L52 33.5 L42 33.5 Z" fill="#BAE6FD" stroke="#0F766E" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Headlight & bumper */}
          <circle cx="54.5" cy="40" r="2.2" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.2" />
          <rect x="8" y="45" width="49" height="3.2" rx="1.5" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
          {/* Wheels */}
          <circle cx="20" cy="48.5" r="5.6" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="20" cy="48.5" r="2.4" fill="#F8FAFC" />
          <circle cx="46" cy="48.5" r="5.6" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="46" cy="48.5" r="2.4" fill="#F8FAFC" />
        </>
      );
    case 'tr-milk-tanker':
      return (
        <>
          <line x1="7" y1="54" x2="57" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Shiny silver barrel milk tank */}
          <rect x="8" y="22" width="33" height="20" rx="9" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
          <line x1="15" y1="26" x2="34" y2="26" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          {/* Top fill hatch */}
          <rect x="21" y="18.5" width="7" height="3.5" rx="1.5" fill="#94A3B8" stroke="#475569" strokeWidth="1.4" />
          {/* Cute milk drop emblem */}
          <path d="M24.5 28.5 C24.5 28.5 29 33.5 29 36.2 A4.5 4.5 0 1 1 20 36.2 C20 33.5 24.5 28.5 24.5 28.5 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          {/* Blue cab */}
          <path d="M41 44 L41 26 L50 26 L55 34 L55 44 Z" fill="#0EA5E9" stroke="#075985" strokeWidth="2" strokeLinejoin="round" />
          <path d="M44 29 L49.5 29 L52.5 34.5 L44 34.5 Z" fill="#E0F2FE" stroke="#075985" strokeWidth="1.3" />
          {/* Chassis bar */}
          <rect x="9" y="42" width="46" height="4.2" rx="1.5" fill="#334155" />
          <circle cx="54.2" cy="40" r="1.8" fill="#FEF08A" />
          {/* Wheels */}
          <circle cx="16" cy="48.5" r="5.3" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="16" cy="48.5" r="2.2" fill="#E2E8F0" />
          <circle cx="29" cy="48.5" r="5.3" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="29" cy="48.5" r="2.2" fill="#E2E8F0" />
          <circle cx="48" cy="48.5" r="5.3" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="48" cy="48.5" r="2.2" fill="#E2E8F0" />
        </>
      );
    case 'tr-tram':
      return (
        <>
          {/* Overhead electric wire & pantograph */}
          <line x1="6" y1="11" x2="58" y2="11" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M26 22 L32 14 L38 22" stroke="#475569" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
          <line x1="27" y1="13" x2="37" y2="13" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
          {/* Heritage sky-blue & cream tram body */}
          <rect x="9" y="22" width="46" height="26" rx="6" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="10" y="24" width="44" height="12" rx="3" fill="#FEFCE8" />
          {/* Windows */}
          <rect x="13" y="26" width="7.5" height="8" rx="1.6" fill="#BAE6FD" stroke="#1E40AF" strokeWidth="1.3" />
          <rect x="23" y="26" width="7.5" height="8" rx="1.6" fill="#BAE6FD" stroke="#1E40AF" strokeWidth="1.3" />
          <rect x="33.5" y="26" width="7.5" height="8" rx="1.6" fill="#BAE6FD" stroke="#1E40AF" strokeWidth="1.3" />
          <rect x="43.5" y="26" width="7.5" height="8" rx="1.6" fill="#BAE6FD" stroke="#1E40AF" strokeWidth="1.3" />
          {/* Cream stripe & brass headlamp */}
          <line x1="10" y1="41" x2="54" y2="41" stroke="#FDE047" strokeWidth="2" />
          <circle cx="53.5" cy="44" r="2.2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
          {/* Steel street tracks & small rail wheels */}
          <circle cx="19" cy="49.5" r="3.6" fill="#1E293B" />
          <circle cx="45" cy="49.5" r="3.6" fill="#1E293B" />
          <line x1="6" y1="53.5" x2="58" y2="53.5" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'tr-toy-train':
      return (
        <>
          {/* Misty green hill backdrop */}
          <path d="M6 48 L22 20 L37 40 L48 24 L59 48 Z" fill="#BBF7D0" opacity="0.7" />
          {/* Puffing white steam clouds */}
          <circle cx="48" cy="17" r="3.2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="43" cy="14" r="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          {/* Cute cream hill coach */}
          <rect x="8" y="31" width="21" height="15" rx="3" fill="#FEF3C7" stroke="#0369A1" strokeWidth="1.8" />
          <rect x="8" y="29" width="21" height="3.2" rx="1.5" fill="#0284C7" />
          <rect x="11" y="34" width="6" height="5.5" rx="1" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.2" />
          <rect x="20" y="34" width="6" height="5.5" rx="1" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.2" />
          {/* Coupler */}
          <line x1="29" y1="42" x2="33" y2="42" stroke="#334155" strokeWidth="2.2" />
          {/* Cheerful Darjeeling blue mini engine */}
          <rect x="33" y="27" width="11" height="19" rx="2.2" fill="#0284C7" stroke="#0C4A6E" strokeWidth="1.8" />
          <rect x="35.5" y="30" width="6" height="5.5" rx="1" fill="#E0F2FE" />
          <rect x="44" y="33" width="10" height="13" rx="2" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="1.8" />
          <rect x="48" y="24" width="4.2" height="9" rx="1" fill="#0F172A" />
          <polygon points="54,40 58,46 54,46" fill="#EF4444" stroke="#991B1B" strokeWidth="1.2" />
          {/* Narrow-gauge wheels & track */}
          <circle cx="14" cy="48.5" r="3.6" fill="#1E293B" />
          <circle cx="24" cy="48.5" r="3.6" fill="#1E293B" />
          <circle cx="38" cy="48.5" r="4" fill="#DC2626" stroke="#1E293B" strokeWidth="1.6" />
          <circle cx="49" cy="48.5" r="4" fill="#DC2626" stroke="#1E293B" strokeWidth="1.6" />
          <line x1="6" y1="53" x2="58" y2="53" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'tr-bullet-train':
      return (
        <>
          {/* Speed lines */}
          <line x1="6" y1="24" x2="17" y2="24" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
          <line x1="9" y1="29" x2="18" y2="29" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          {/* Elevated high-speed viaduct rail */}
          <rect x="6" y="45" width="52" height="4.5" rx="1.5" fill="#94A3B8" stroke="#475569" strokeWidth="1.4" />
          <line x1="16" y1="49.5" x2="16" y2="56" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="48" y1="49.5" x2="48" y2="56" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Sleek aerodynamic kingfisher-nose body */}
          <path d="M8 44 L8 30 C8 27 11 26 15 26 L36 26 C44 26 52 33 58 40 C59 42 57 44 54 44 Z" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          {/* Bold cobalt blue stripe */}
          <path d="M8 38.5 L56.5 38.5 L55 41.5 L8 41.5 Z" fill="#0284C7" />
          {/* Cockpit glass & passenger windows */}
          <path d="M38 28.5 C43 28.5 47.5 31.5 50 35 L38 35 Z" fill="#1E293B" />
          <rect x="12" y="30" width="6.5" height="4.8" rx="1.6" fill="#38BDF8" />
          <rect x="21" y="30" width="6.5" height="4.8" rx="1.6" fill="#38BDF8" />
          <rect x="30" y="30" width="6" height="4.8" rx="1.6" fill="#38BDF8" />
        </>
      );
    case 'tr-monorail':
      return (
        <>
          {/* Single raised concrete beam & tall pillars */}
          <rect x="15" y="43" width="6" height="14" rx="1.5" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
          <rect x="43" y="43" width="6" height="14" rx="1.5" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
          <rect x="6" y="39" width="52" height="6" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
          {/* Straddling coral-pink, lime & white monorail car */}
          <path d="M10 38 L10 24 C10 20 14 19 18 19 L46 19 C51 19 54 22 55 27 L55 38 L49 42 L15 42 Z" fill="#F8FAFC" stroke="#9D174D" strokeWidth="2" strokeLinejoin="round" />
          {/* Coral pink top stripe & lime accent */}
          <path d="M12 22 L52 22 L53.5 25.5 L10.5 25.5 Z" fill="#EC4899" />
          <line x1="12" y1="36.5" x2="53" y2="36.5" stroke="#84CC16" strokeWidth="2.6" strokeLinecap="round" />
          {/* Sleek windows */}
          <rect x="14" y="27.5" width="9" height="6.5" rx="2" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.3" />
          <rect x="26" y="27.5" width="9" height="6.5" rx="2" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.3" />
          <rect x="38" y="27.5" width="12" height="6.5" rx="2" fill="#1E293B" />
        </>
      );
    case 'tr-steam-engine':
      return (
        <>
          {/* Fluffy white steam clouds */}
          <circle cx="47" cy="14" r="3.4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="41" cy="11.5" r="4.2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="34" cy="12" r="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          {/* Cab */}
          <rect x="11" y="21" width="15" height="23" rx="2" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="9" y="19" width="19" height="3.5" rx="1.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.3" />
          <rect x="14" y="25" width="8.5" height="7.5" rx="1.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
          {/* Round iron boiler & brass dome */}
          <rect x="26" y="28" width="25" height="16" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M32 28 C32 23 39 23 39 28 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.4" />
          {/* Tall chimney */}
          <path d="M44 28 L43 18 L50 18 L49 28 Z" fill="#0F172A" />
          {/* Red cowcatcher */}
          <polygon points="51,38 58,47 51,47" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Big spoked crimson wheels + connecting rod */}
          <circle cx="19" cy="46.5" r="6.5" fill="#DC2626" stroke="#0F172A" strokeWidth="2" />
          <circle cx="19" cy="46.5" r="2.2" fill="#FACC15" />
          <circle cx="34" cy="47.5" r="5.5" fill="#DC2626" stroke="#0F172A" strokeWidth="2" />
          <circle cx="34" cy="47.5" r="2" fill="#FACC15" />
          <circle cx="46" cy="48.5" r="4.5" fill="#DC2626" stroke="#0F172A" strokeWidth="2" />
          <line x1="19" y1="47" x2="46" y2="48.5" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="6" y1="54" x2="58" y2="54" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'tr-sailboat':
      return (
        <>
          {/* Mast & tiny red pennant */}
          <line x1="31" y1="10" x2="31" y2="43" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="31,10 39,12.5 31,15" fill="#F43F5E" />
          {/* Snowy white main triangle sail */}
          <polygon points="30,15 12,39 30,39" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Coral-striped front jib sail */}
          <polygon points="33,16 51,39 33,39" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="33" y1="24" x2="40" y2="24" stroke="#F43F5E" strokeWidth="2.4" />
          <line x1="33" y1="31" x2="45" y2="31" stroke="#F43F5E" strokeWidth="2.4" />
          {/* Curved wooden boat hull */}
          <path d="M11 41 L53 41 L46 50 L18 50 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
          <line x1="15" y1="45" x2="49" y2="45" stroke="#FDE68A" strokeWidth="1.6" />
          {/* Gentle blue waves */}
          <path d="M7 52 Q15 48 23 52 Q31 56 39 52 Q47 48 57 52" stroke="#0EA5E9" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case 'tr-houseboat':
      return (
        <>
          {/* Curved golden woven bamboo arched cabin */}
          <path d="M16 40 C17 22 25 19 35 19 C43 19 48 24 49 40 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          {/* Woven roof ribs */}
          <path d="M24 21 Q24 30 24 40 M33 19 Q33 30 33 40 M42 21 Q42 30 42 40" stroke="#B45309" strokeWidth="1.3" fill="none" />
          {/* Cosy arched windows */}
          <path d="M26 36 L26 30 A3 3 0 0 1 32 30 L32 36 Z" fill="#FEF9C3" stroke="#78350F" strokeWidth="1.4" />
          <path d="M36 36 L36 30 A3 3 0 0 1 42 30 L42 36 Z" fill="#FEF9C3" stroke="#78350F" strokeWidth="1.4" />
          {/* Long upturned Kerala teak boat hull */}
          <path d="M7 35 C11 42 15 41 18 41 L48 41 C51 41 55 40 58 34 C56 44 51 49 46 49 L18 49 C12 49 8 44 7 35 Z" fill="#78350F" stroke="#451A03" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Calm turquoise backwater waves */}
          <path d="M7 52 Q17 48.5 27 52 Q37 55.5 47 52 Q53 50 58 52" stroke="#06B6D4" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case 'tr-kayak':
      return (
        <>
          {/* Double-bladed orange paddle crossing behind/over */}
          <line x1="15" y1="22" x2="49" y2="40" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="13" cy="21" rx="5.5" ry="2.6" transform="rotate(28 13 21)" fill="#F97316" stroke="#C2410C" strokeWidth="1.4" />
          <ellipse cx="51" cy="41" rx="5.5" ry="2.6" transform="rotate(28 51 41)" fill="#F97316" stroke="#C2410C" strokeWidth="1.4" />
          {/* Slim double-ended yellow kayak */}
          <path d="M6 39 C16 32 48 32 58 39 C51 47 13 47 6 39 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" strokeLinejoin="round" />
          {/* Teal side stripe */}
          <path d="M12 40.5 Q32 44 52 40.5" stroke="#0D9488" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          {/* Cockpit opening */}
          <ellipse cx="32" cy="36.2" rx="8" ry="3" fill="#0F172A" stroke="#CA8A04" strokeWidth="1.4" />
          {/* Water ripples */}
          <path d="M8 50 Q20 47 32 50 Q44 53 56 50" stroke="#38BDF8" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );
    case 'tr-hovercraft':
      return (
        <>
          {/* Rear circular propeller fan duct */}
          <rect x="9" y="19" width="11" height="17" rx="3" fill="#0369A1" stroke="#0C4A6E" strokeWidth="1.8" />
          <ellipse cx="14.5" cy="27.5" rx="3" ry="6.5" fill="#E0F2FE" stroke="#0C4A6E" strokeWidth="1.2" />
          <line x1="14.5" y1="22" x2="14.5" y2="33" stroke="#0F172A" strokeWidth="1.8" />
          {/* Ocean blue cabin */}
          <path d="M19 37 L22 25 L43 25 L53 37 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M26 28 L41 28 L46 34 L25 34 Z" fill="#BAE6FD" stroke="#0C4A6E" strokeWidth="1.3" />
          {/* Bright orange stripe */}
          <rect x="11" y="36" width="43" height="4.5" rx="2" fill="#F97316" stroke="#C2410C" strokeWidth="1.3" />
          {/* Puffy black rubber air-cushion skirt */}
          <rect x="9" y="40.5" width="46" height="8" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M16 41 V48 M25 41 V48 M34 41 V48 M43 41 V48" stroke="#475569" strokeWidth="1.3" />
          {/* Air-cushion spray waves */}
          <path d="M6 52 Q19 49 32 52 Q45 55 58 52" stroke="#38BDF8" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );
    case 'tr-bamboo-raft':
      return (
        <>
          {/* Long punting bamboo pole */}
          <line x1="42" y1="14" x2="54" y2="52" stroke="#65A30D" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="44.5" y1="22" x2="46.5" y2="21.5" stroke="#3F6212" strokeWidth="1.6" />
          <line x1="48" y1="33" x2="50" y2="32.5" stroke="#3F6212" strokeWidth="1.6" />
          {/* Bundled bamboo poles forming floating platform */}
          <rect x="9" y="33" width="38" height="4.5" rx="2.2" fill="#A3E635" stroke="#3F6212" strokeWidth="1.5" />
          <rect x="8" y="37.5" width="40" height="4.8" rx="2.3" fill="#84CC16" stroke="#3F6212" strokeWidth="1.5" />
          <rect x="10" y="42.2" width="36" height="4.6" rx="2.2" fill="#65A30D" stroke="#3F6212" strokeWidth="1.5" />
          {/* Bamboo joint rings & warm rope ties */}
          <rect x="16" y="32.2" width="3.5" height="15.2" rx="1" fill="#D97706" stroke="#78350F" strokeWidth="1.2" />
          <rect x="36" y="32.2" width="3.5" height="15.2" rx="1" fill="#D97706" stroke="#78350F" strokeWidth="1.2" />
          {/* Small woven basket on raft */}
          <path d="M23 33 L24.5 26 L31.5 26 L33 33 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Stream ripples */}
          <path d="M6 51 Q18 47.5 30 51 Q42 54.5 56 51" stroke="#0EA5E9" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      );
    case 'tr-glider':
      return (
        <>
          {/* Soft wind current swirl */}
          <path d="M9 48 Q22 44 33 48 Q45 52 55 46" stroke="#BAE6FD" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Extra-long slender white wings with sky-blue tips */}
          <path d="M6 27 L58 21 L57 26 L7 32 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="6,27 13,26.2 13.5,31.2 7,32" fill="#0EA5E9" />
          <polygon points="51,21.8 58,21 57,26 50.5,26.8" fill="#0EA5E9" />
          {/* Ultra-slim fuselage & T-tail */}
          <path d="M19 36 C25 32 39 30 48 33 C51 34 51 36 47 37 C38 39 26 39 19 36 Z" fill="#F8FAFC" stroke="#0369A1" strokeWidth="1.8" />
          <path d="M18 36 L14 25 L19 25 L22 35 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="11" y1="25" x2="22" y2="24" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" />
          {/* Clear bubble canopy */}
          <ellipse cx="40" cy="33" rx="5.5" ry="2.6" fill="#7DD3FC" stroke="#0369A1" strokeWidth="1.3" />
        </>
      );
    case 'tr-blimp':
      return (
        <>
          {/* Fluffy sky clouds */}
          <ellipse cx="14" cy="50" rx="7" ry="3.2" fill="#E0F2FE" />
          <ellipse cx="51" cy="14" rx="6.5" ry="3" fill="#E0F2FE" />
          {/* Tail stabiliser fins */}
          <polygon points="10,20 19,23 13,28" fill="#4F46E5" stroke="#312E81" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="10,41 19,38 13,33" fill="#4F46E5" stroke="#312E81" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Giant floating oval envelope */}
          <ellipse cx="34" cy="30" rx="22" ry="13.5" fill="#6366F1" stroke="#312E81" strokeWidth="2" />
          {/* Sunny gold & white centre band */}
          <path d="M13 30 Q34 25 55 30 Q34 35 13 30 Z" fill="#FDE047" />
          <path d="M18 23 Q34 19 49 23" stroke="#E0E7FF" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Suspended passenger gondola */}
          <rect x="28" y="43" width="13" height="6.5" rx="2.5" fill="#F8FAFC" stroke="#312E81" strokeWidth="1.6" />
          <rect x="30.5" y="44.8" width="3.2" height="2.6" rx="0.8" fill="#38BDF8" />
          <rect x="35.2" y="44.8" width="3.2" height="2.6" rx="0.8" fill="#38BDF8" />
        </>
      );
    case 'tr-biplane':
      return (
        <>
          {/* Spinning front propeller */}
          <ellipse cx="54" cy="34" rx="2.4" ry="9" fill="#CBD5E1" stroke="#475569" strokeWidth="1.4" opacity="0.85" />
          {/* Tail fin */}
          <path d="M10 32 L14 23 L19 25 L19 35 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Vintage cherry-red fuselage */}
          <path d="M11 33 L49 30 C52 30 53 32 53 34 C53 36 52 38 49 38 L11 36 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Lower cream-yellow wing */}
          <rect x="26" y="36" width="19" height="4.5" rx="2" fill="#FEF08A" stroke="#B45309" strokeWidth="1.6" />
          {/* Upper stacked cream-yellow wing & wing struts */}
          <line x1="30" y1="24" x2="30" y2="36" stroke="#78350F" strokeWidth="1.8" />
          <line x1="41" y1="24" x2="41" y2="36" stroke="#78350F" strokeWidth="1.8" />
          <rect x="24" y="20" width="22" height="5" rx="2.2" fill="#FEF08A" stroke="#B45309" strokeWidth="1.6" />
          {/* Open cockpit windshield */}
          <path d="M23 31 L27 28 L29 31 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.2" />
          {/* Small landing gear wheel */}
          <line x1="38" y1="40" x2="41" y2="47" stroke="#475569" strokeWidth="1.8" />
          <circle cx="41" cy="48.5" r="3.4" fill="#1E293B" />
          <circle cx="41" cy="48.5" r="1.2" fill="#E2E8F0" />
        </>
      );
    case 'tr-delivery-drone':
      return (
        <>
          {/* 4 spinning rotor discs */}
          <ellipse cx="14" cy="18" rx="8.5" ry="2.4" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <ellipse cx="50" cy="18" rx="8.5" ry="2.4" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <ellipse cx="22" cy="13" rx="6" ry="1.8" fill="#E2E8F0" stroke="#0F766E" strokeWidth="1.2" />
          <ellipse cx="42" cy="13" rx="6" ry="1.8" fill="#E2E8F0" stroke="#0F766E" strokeWidth="1.2" />
          {/* Drone arms & central white/teal body */}
          <path d="M14 19 L24 27 M50 19 L40 27 M22 14 L27 24 M42 14 L37 24" stroke="#0F766E" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="22" y="23" width="20" height="9" rx="4.5" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2" />
          <circle cx="32" cy="27.5" r="2.6" fill="#14B8A6" />
          {/* Parcel straps & bright orange medical/parcel box */}
          <line x1="26" y1="32" x2="26" y2="37" stroke="#475569" strokeWidth="1.8" />
          <line x1="38" y1="32" x2="38" y2="37" stroke="#475569" strokeWidth="1.8" />
          <rect x="21" y="36.5" width="22" height="16" rx="3" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
          {/* Medical cross / parcel ribbon */}
          <rect x="30" y="40" width="4" height="9" rx="1" fill="#FFFFFF" />
          <rect x="27.5" y="42.5" width="9" height="4" rx="1" fill="#FFFFFF" />
        </>
      );
    case 'tr-ropeway':
      return (
        <>
          {/* Diagonal overhead steel cable */}
          <line x1="5" y1="18" x2="59" y2="10" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
          {/* Pulley wheels & hanger arm */}
          <circle cx="28" cy="14.5" r="2.6" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.3" />
          <circle cx="36" cy="13.4" r="2.6" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.3" />
          <line x1="32" y1="14" x2="32" y2="24" stroke="#475569" strokeWidth="2.4" />
          {/* Sunny yellow & red sky cabin */}
          <rect x="17" y="24" width="30" height="23" rx="6" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          <path d="M17 39 L47 39 L47 42 C47 45 44 47 41 47 L23 47 C20 47 17 45 17 42 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" />
          {/* Panoramic glass windows */}
          <rect x="20.5" y="27.5" width="10" height="9" rx="2" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.4" />
          <rect x="33.5" y="27.5" width="10" height="9" rx="2" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.4" />
          {/* River waves far below */}
          <path d="M9 54 Q20 51 32 54 Q44 57 55 54" stroke="#38BDF8" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>
      );
    case 'tr-garbage-truck':
      return (
        <>
          <line x1="7" y1="54" x2="57" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Enclosed white & green compactor body */}
          <path d="M9 44 L9 24 C9 22 11 21 13 21 L39 21 L39 44 Z" fill="#F8FAFC" stroke="#166534" strokeWidth="2" strokeLinejoin="round" />
          <rect x="9" y="34" width="30" height="10" fill="#22C55E" />
          {/* Green recycling leaf/emblem */}
          <circle cx="24" cy="28" r="5" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
          <path d="M22 29 Q24 24 27 26 Q26 30 22 29 Z" fill="#16A34A" />
          {/* Rear hopper slant */}
          <path d="M9 28 L5.5 34 L9 42 Z" fill="#16A34A" stroke="#166534" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Fresh green front cab */}
          <path d="M40 44 L40 26 L50 26 L55 34 L55 44 Z" fill="#16A34A" stroke="#166534" strokeWidth="2" strokeLinejoin="round" />
          <path d="M43 29 L49 29 L52.5 34.5 L43 34.5 Z" fill="#BAE6FD" stroke="#166534" strokeWidth="1.3" />
          {/* Flashing amber roof beacon */}
          <rect x="43.5" y="22.5" width="4" height="3.5" rx="1.2" fill="#FACC15" stroke="#B45309" strokeWidth="1.1" />
          {/* Wheels */}
          <circle cx="17" cy="48" r="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="17" cy="48" r="2.2" fill="#E2E8F0" />
          <circle cx="30" cy="48" r="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="30" cy="48" r="2.2" fill="#E2E8F0" />
          <circle cx="48" cy="48" r="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="48" cy="48" r="2.2" fill="#E2E8F0" />
        </>
      );
    case 'tr-excavator':
      return (
        <>
          <line x1="7" y1="54" x2="57" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Hinged yellow digging boom arm */}
          <path d="M27 36 L39 18 L51 28 L47 39" stroke="#EAB308" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M27 36 L39 18 L51 28 L47 39" stroke="#A16207" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Toothed steel digging bucket */}
          <path d="M46 37 L56 38 L55 47 C50 48 45 45 46 37 Z" fill="#64748B" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="55" y1="40" x2="58" y2="41" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="54.5" y1="44" x2="57.5" y2="45" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
          {/* Yellow rotating cab */}
          <rect x="11" y="25" width="20" height="17" rx="3" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
          <rect x="19" y="28" width="9.5" height="8" rx="1.6" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.3" />
          <rect x="11" y="34" width="6" height="8" rx="1" fill="#F59E0B" />
          {/* Rugged charcoal caterpillar tracks */}
          <rect x="9" y="43" width="27" height="9.5" rx="4.7" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="14.5" cy="47.8" r="2.6" fill="#94A3B8" />
          <circle cx="22.5" cy="47.8" r="2.6" fill="#94A3B8" />
          <circle cx="30.5" cy="47.8" r="2.6" fill="#94A3B8" />
        </>
      );
    case 'tr-crane-truck':
      return (
        <>
          <line x1="6" y1="54" x2="58" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Long extending striped lifting boom */}
          <line x1="25" y1="36" x2="51" y2="12" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
          <line x1="25" y1="36" x2="51" y2="12" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" />
          {/* Cable & hook */}
          <line x1="51" y1="13" x2="51" y2="27" stroke="#334155" strokeWidth="1.8" />
          <path d="M51 27 C54 27 54 32 50.5 32 C48.5 32 48 30.5 49 29.5" stroke="#1E293B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Crane turret base */}
          <rect x="15" y="29" width="14" height="11" rx="2" fill="#F59E0B" stroke="#B45309" strokeWidth="1.7" />
          {/* Heavy orange front cab */}
          <path d="M35 42 L35 28 L43 28 L47 34 L47 42 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M37.5 30.5 L42 30.5 L44.8 34.8 L37.5 34.8 Z" fill="#E0F2FE" stroke="#C2410C" strokeWidth="1.2" />
          {/* Flat chassis & outrigger stabiliser leg */}
          <rect x="9" y="40" width="40" height="5" rx="1.5" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
          <line x1="12" y1="45" x2="10" y2="53" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
          {/* Wheels */}
          <circle cx="19" cy="48.5" r="5" fill="#1E293B" />
          <circle cx="19" cy="48.5" r="2" fill="#E2E8F0" />
          <circle cx="31" cy="48.5" r="5" fill="#1E293B" />
          <circle cx="31" cy="48.5" r="2" fill="#E2E8F0" />
          <circle cx="43" cy="48.5" r="5" fill="#1E293B" />
          <circle cx="43" cy="48.5" r="2" fill="#E2E8F0" />
        </>
      );
    case 'tr-tow-truck':
      return (
        <>
          <line x1="7" y1="54" x2="57" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Angled rear towing boom & dangling hook */}
          <path d="M29 41 L14 21 L22 41" stroke="#DC2626" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <line x1="14" y1="22" x2="14" y2="34" stroke="#475569" strokeWidth="1.8" />
          <path d="M14 34 C17 34 17 39 13.5 39 C11.5 39 11 37.5 12 36.5" stroke="#1E293B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Flashing yellow roof beacon */}
          <rect x="38" y="21" width="5.5" height="4" rx="1.5" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.3" />
          <path d="M35 20 L33 18 M41 18 L41 16 M46.5 20 L48.5 18" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
          {/* Amber-orange cab & rear deck */}
          <rect x="11" y="38" width="23" height="8" rx="2" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
          <path d="M34 46 L34 25 L46 25 L54 34 L54 46 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" />
          <path d="M37.5 28.5 L45 28.5 L50.5 34.5 L37.5 34.5 Z" fill="#E0F2FE" stroke="#C2410C" strokeWidth="1.3" />
          <circle cx="53" cy="40.5" r="2" fill="#FEF08A" />
          {/* Wheels */}
          <circle cx="20" cy="48.2" r="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="20" cy="48.2" r="2.2" fill="#E2E8F0" />
          <circle cx="46" cy="48.2" r="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="46" cy="48.2" r="2.2" fill="#E2E8F0" />
        </>
      );
    case 'tr-snowplow':
      return (
        <>
          <line x1="6" y1="54" x2="58" y2="54" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          {/* Cute pushed white snow pile in front */}
          <path d="M48 53 C49 44 55 43 58 47 C60 50 59 53 56 53 Z" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.6" />
          {/* Curved icy-steel front snowplow scoop blade */}
          <path d="M46 31 C52 34 54 42 52 51 L46 49 C47 43 46 37 43 34 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
          <line x1="42" y1="42" x2="47" y2="42" stroke="#475569" strokeWidth="2.8" />
          {/* Rear salt/sand hopper */}
          <path d="M9 44 L9 27 L25 27 L25 44 Z" fill="#F8FAFC" stroke="#991B1B" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="9" y1="35" x2="25" y2="35" stroke="#EF4444" strokeWidth="3" />
          {/* Bright rescue-red truck cab */}
          <path d="M25 44 L25 23 L38 23 L43 32 L43 44 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" strokeLinejoin="round" />
          <path d="M28.5 26.5 L36.5 26.5 L40 32.5 L28.5 32.5 Z" fill="#BAE6FD" stroke="#7F1D1D" strokeWidth="1.3" />
          {/* Roof warning beacon */}
          <rect x="30" y="19.5" width="5" height="3.5" rx="1.3" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
          {/* Heavy chained winter tyres */}
          <circle cx="17" cy="48.2" r="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="17" cy="48.2" r="2.2" fill="#E2E8F0" />
          <circle cx="35" cy="48.2" r="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="35" cy="48.2" r="2.2" fill="#E2E8F0" />
        </>
      );
    // ------------------------------------------------------------------
    // Phase 2B Batch 5: Things at Home (10 bespoke SVGs)
    // ------------------------------------------------------------------
    case 'home-curtain':
      return (
        <>
          {/* Sunny window behind draped curtains */}
          <rect x="13" y="13" width="38" height="40" rx="3" fill="#E0F2FE" stroke="#94A3B8" strokeWidth="1.8" />
          <line x1="32" y1="13" x2="32" y2="53" stroke="#94A3B8" strokeWidth="1.6" />
          <line x1="13" y1="33" x2="51" y2="33" stroke="#94A3B8" strokeWidth="1.6" />
          <circle cx="38" cy="22" r="4.2" fill="#FDE047" />
          {/* Left draped rose-coral curtain */}
          <path d="M12 13 L26 13 C25 25 22 33 17 37 C21 43 23 48 24 54 L11 54 Z" fill="#FDA4AF" stroke="#BE123C" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16 14 C16 24 15 31 14 36" stroke="#E11D48" strokeWidth="1.2" fill="none" opacity="0.6" />
          <path d="M11 36.5 Q15 38.5 18.5 36.5" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          {/* Right draped rose-coral curtain */}
          <path d="M52 13 L38 13 C39 25 42 33 47 37 C43 43 41 48 40 54 L53 54 Z" fill="#FDA4AF" stroke="#BE123C" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M48 14 C48 24 49 31 50 36" stroke="#E11D48" strokeWidth="1.2" fill="none" opacity="0.6" />
          <path d="M53 36.5 Q49 38.5 45.5 36.5" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          {/* Wooden curtain rod with finial balls */}
          <line x1="8" y1="12" x2="56" y2="12" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="8" cy="12" r="2.8" fill="#B45309" stroke="#78350F" strokeWidth="1.2" />
          <circle cx="56" cy="12" r="2.8" fill="#B45309" stroke="#78350F" strokeWidth="1.2" />
        </>
      );
    case 'home-carpet':
      return (
        <>
          {/* Fringed tassels on left & right edges */}
          <path d="M7 22 H12 M7 27 H12 M7 32 H12 M7 37 H12 M7 42 H12" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M52 22 H57 M52 27 H57 M52 32 H57 M52 37 H57 M52 42 H57" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          {/* Warm woven rug base */}
          <rect x="11" y="17" width="42" height="30" rx="3" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          {/* Decorative teal inner border */}
          <rect x="15.5" y="21.5" width="33" height="21" rx="2" fill="#FFF7ED" stroke="#0D9488" strokeWidth="2" />
          {/* Woven coral & gold central medallion */}
          <polygon points="32,23.5 42,32 32,40.5 22,32" fill="#FB7185" stroke="#9F1239" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="32,27.5 37,32 32,36.5 27,32" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" />
          {/* Corner woven dots */}
          <circle cx="19.5" cy="25.5" r="1.5" fill="#0F766E" />
          <circle cx="44.5" cy="25.5" r="1.5" fill="#0F766E" />
          <circle cx="19.5" cy="38.5" r="1.5" fill="#0F766E" />
          <circle cx="44.5" cy="38.5" r="1.5" fill="#0F766E" />
        </>
      );
    case 'home-alarm-clock':
      return (
        <>
          {/* Ringing motion arcs */}
          <path d="M11 16 Q13 11 18 10" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M53 16 Q51 11 46 10" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          {/* Twin golden bells */}
          <path d="M14 21 C12 14 20 10 25 14 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M50 21 C52 14 44 10 39 14 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Top hammer */}
          <line x1="32" y1="12" x2="32" y2="18" stroke="#64748B" strokeWidth="2.2" />
          <circle cx="32" cy="12" r="2.2" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
          {/* Little standing feet */}
          <line x1="21" y1="50" x2="17" y2="56" stroke="#B45309" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="43" y1="50" x2="47" y2="56" stroke="#B45309" strokeWidth="3.2" strokeLinecap="round" />
          {/* Mint-sky clock casing */}
          <circle cx="32" cy="36" r="18" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" />
          <circle cx="32" cy="36" r="13.5" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
          {/* Clock tick marks & hands */}
          <line x1="32" y1="25" x2="32" y2="27.5" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="32" y1="44.5" x2="32" y2="47" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="21" y1="36" x2="23.5" y2="36" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="40.5" y1="36" x2="43" y2="36" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="32" y1="36" x2="32" y2="28" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="32" y1="36" x2="38.5" y2="39" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="36" r="2" fill="#0F172A" />
        </>
      );
    case 'home-mosquito-net':
      return (
        <>
          {/* Ceiling hook & crown ring */}
          <line x1="32" y1="6" x2="32" y2="12" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="32" cy="13" rx="8" ry="2.6" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
          {/* Wooden bed frame & cozy mattress below */}
          <rect x="11" y="45" width="42" height="7" rx="2.5" fill="#FCA5A5" stroke="#BE123C" strokeWidth="1.6" />
          <rect x="14" y="41" width="11" height="5" rx="2" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="1.3" />
          <rect x="10" y="51" width="44" height="4" rx="1.5" fill="#B45309" />
          <line x1="13" y1="54" x2="13" y2="58" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="51" y1="54" x2="51" y2="58" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          {/* Translucent airy canopy mosquito net draped over the bed */}
          <path d="M24 13 L10 47 L54 47 L40 13 Z" fill="#E0F2FE" fillOpacity="0.68" stroke="#0284C7" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Fine vertical & diagonal mesh lines */}
          <line x1="28" y1="14" x2="21" y2="47" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
          <line x1="36" y1="14" x2="43" y2="47" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
          <line x1="32" y1="15" x2="32" y2="47" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="2 2" />
          <path d="M18 28 H46 M14 38 H50" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="2 2" />
        </>
      );
    case 'home-kettle':
      return (
        <>
          {/* Gentle steam puffs */}
          <path d="M51 20 C50 16 54 15 53 11" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M56 22 C56 18 59 17 58 14" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          {/* Curved arching dark handle */}
          <path d="M18 32 C17 15 41 15 41 30" stroke="#334155" strokeWidth="3.8" strokeLinecap="round" fill="none" />
          {/* Curved spout with whistle cap */}
          <path d="M44 37 L54 26 L56 29 L47 44 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="55.5" cy="27" r="2.2" fill="#475569" />
          {/* Glossy round kettle body */}
          <path d="M12 46 C12 31 20 27 30 27 C40 27 48 31 48 46 C48 50 45 52 40 52 L20 52 C15 52 12 50 12 46 Z" fill="#F87171" stroke="#991B1B" strokeWidth="2" />
          {/* Steel lid & knob */}
          <ellipse cx="30" cy="27.5" rx="9" ry="2.8" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
          <circle cx="30" cy="24" r="2.2" fill="#334155" />
          {/* Shine highlight & steel bottom band */}
          <path d="M17 42 C18 35 22 32 26 32" stroke="#FECACA" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <rect x="14" y="48.5" width="32" height="3.5" rx="1.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" />
        </>
      );
    case 'home-pressure-cooker':
      return (
        <>
          {/* Little steam puff from whistle */}
          <path d="M31 15 C29 11 33 9 31 6" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M36 16 C36 12 39 11 38 8" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* Long sturdy heat-proof handle */}
          <path d="M44 26 L58 24 L58 31 L44 33 Z" fill="#334155" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="54.5" cy="27.5" r="1.4" fill="#94A3B8" />
          {/* Small opposite helper handle */}
          <path d="M13 29 L8 29 C7 29 7 34 8 34 L13 34 Z" fill="#334155" stroke="#0F172A" strokeWidth="1.4" />
          {/* Shiny stainless-steel cooker body */}
          <path d="M13 26 L45 26 L44 48 C44 52 40 54 29 54 C18 54 14 52 14 48 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
          {/* Vertical metallic gleam */}
          <line x1="20" y1="30" x2="20" y2="50" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          {/* Gasket rim & domed lid */}
          <rect x="12" y="24" width="34" height="3.5" rx="1.5" fill="#1E293B" />
          <path d="M14 24 C16 19 42 19 44 24 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1.6" />
          {/* Pressure weight whistle & safety valve */}
          <rect x="26.5" y="16" width="5.5" height="6" rx="1.5" fill="#F59E0B" stroke="#92400E" strokeWidth="1.4" />
          <circle cx="37" cy="21" r="1.6" fill="#EF4444" />
        </>
      );
    case 'home-rolling-pin':
      return (
        <>
          {/* Round wooden chakla (roti board) */}
          <circle cx="29" cy="36" r="18.5" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <circle cx="29" cy="36" r="15" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
          {/* Flat round dough roti in the centre */}
          <circle cx="29" cy="36" r="10.5" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.5" />
          {/* Diagonal wooden rolling pin (belan) across the board */}
          <g transform="rotate(-34 34 32)">
            {/* Left & right handles */}
            <rect x="7" y="29" width="9" height="5" rx="2.5" fill="#B45309" stroke="#78350F" strokeWidth="1.4" />
            <rect x="50" y="29" width="9" height="5" rx="2.5" fill="#B45309" stroke="#78350F" strokeWidth="1.4" />
            {/* Thick wooden roller cylinder */}
            <rect x="15" y="26.5" width="36" height="10" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
            <line x1="19" y1="29.5" x2="47" y2="29.5" stroke="#FDE68A" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          </g>
        </>
      );
    case 'home-mirror':
      return (
        <>
          {/* Hanging cord & wall nail */}
          <path d="M24 14 L32 7 L40 14" stroke="#B45309" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="7" r="2" fill="#78350F" />
          {/* Warm golden-peach oval frame */}
          <ellipse cx="32" cy="35" rx="18" ry="22" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.2" />
          {/* Sparkling sky-blue mirror glass */}
          <ellipse cx="32" cy="35" rx="13.5" ry="17.5" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.6" />
          {/* Diagonal glossy reflections */}
          <path d="M24 26 L34 19" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M22 35 L39 23" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
          <path d="M26 46 L39 37" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
          {/* Cute sparkle glint */}
          <path d="M41 25 L41 30 M38.5 27.5 L43.5 27.5" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case 'home-comb':
      return (
        <>
          {/* Angled pastel-violet rounded hair comb */}
          <g transform="rotate(-24 32 32)">
            {/* Smooth spine handle */}
            <rect x="9" y="20" width="46" height="9" rx="4.5" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2" />
            <line x1="15" y1="24.5" x2="49" y2="24.5" stroke="#EDE9FE" strokeWidth="2" strokeLinecap="round" />
            {/* Evenly spaced gentle comb teeth */}
            <line x1="14" y1="29" x2="14" y2="45" stroke="#6D28D9" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="19" y1="29" x2="19" y2="45" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="24" y1="29" x2="24" y2="45" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="29" y1="29" x2="29" y2="45" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="34" y1="29" x2="34" y2="45" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="39" y1="29" x2="39" y2="45" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="44" y1="29" x2="44" y2="45" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="49" y1="29" x2="49" y2="45" stroke="#6D28D9" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </>
      );
    case 'home-lunchbox':
      return (
        <>
          {/* Curved top carrying handle */}
          <path d="M23 15 C23 9 41 9 41 15" stroke="#0F766E" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          {/* Three stacked pastel Indian tiffin tiers */}
          <rect x="17" y="16" width="30" height="11" rx="3" fill="#5EEAD4" stroke="#0F766E" strokeWidth="1.8" />
          <rect x="17" y="27" width="30" height="12" rx="2.5" fill="#FDE68A" stroke="#0F766E" strokeWidth="1.8" />
          <rect x="17" y="39" width="30" height="13" rx="3" fill="#FDA4AF" stroke="#0F766E" strokeWidth="1.8" />
          {/* Vertical stainless side lock bars & clasp */}
          <path d="M17 17 L13.5 17 L13.5 50 L17 50" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
          <path d="M47 17 L50.5 17 L50.5 50 L47 50" stroke="#475569" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
          {/* Cute smile emblem on front tier */}
          <circle cx="28" cy="32.5" r="1.3" fill="#0F766E" />
          <circle cx="36" cy="32.5" r="1.3" fill="#0F766E" />
          <path d="M29 35.5 Q32 37.8 35 35.5" stroke="#0F766E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </>
      );

    // ------------------------------------------------------------------
    // Phase 2B Batch 5: Seasons, Weather & Natural Phenomena (10 bespoke SVGs)
    // ------------------------------------------------------------------
    case 'weather-drizzle':
      return (
        <>
          {/* Soft light-grey raincloud */}
          <path d="M16 32 C11 32 9 26 13 22 C13 15 21 12 27 15 C31 10 41 11 43 17 C50 17 54 23 51 29 C50 31 47 32 45 32 Z" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" strokeLinejoin="round" />
          {/* Fine gentle diagonal drizzle droplets */}
          <line x1="20" y1="37" x2="18" y2="42" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="38" x2="26" y2="43" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="37" x2="34" y2="42" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="44" y1="38" x2="42" y2="43" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="46" x2="22" y2="51" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="33" y1="47" x2="31" y2="52" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="41" y1="46" x2="39" y2="51" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
          {/* Little happy leaf refreshed by drizzle */}
          <path d="M11 56 Q32 53 53 56" stroke="#4ADE80" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </>
      );
    case 'weather-hail':
      return (
        <>
          {/* Dark slate hailstorm cloud */}
          <path d="M15 31 C10 31 8 25 12 21 C13 14 21 11 27 14 C31 9 42 10 44 16 C51 16 55 22 52 28 C50 30 48 31 45 31 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
          {/* Icy white & light-blue hailstone pellets falling & bouncing */}
          <circle cx="19" cy="39" r="3.4" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
          <circle cx="31" cy="38" r="3.8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.6" />
          <circle cx="44" cy="40" r="3.3" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
          <circle cx="24" cy="50" r="3.2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
          <circle cx="38" cy="51" r="3.5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.6" />
          {/* Bounce lines at bottom */}
          <path d="M16 55 Q20 52 24 55 M35 56 Q38 53 41 56" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </>
      );
    case 'weather-humid':
      return (
        <>
          {/* Warm hazy sun */}
          <circle cx="23" cy="21" r="9.5" fill="#FDE047" stroke="#EA580C" strokeWidth="1.8" />
          {/* Muggy soft warm cloud */}
          <path d="M18 39 C13 39 11 33 15 30 C16 24 23 22 28 24 C32 20 42 21 44 27 C50 27 53 33 50 37 C48 39 46 39 43 39 Z" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Floating heavy moisture droplets in humid air */}
          <path d="M19 45 C19 45 15.5 50 15.5 52.5 C15.5 54.5 17 56 19 56 C21 56 22.5 54.5 22.5 52.5 C22.5 50 19 45 19 45 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.4" />
          <path d="M32 43 C32 43 28.5 48 28.5 50.5 C28.5 52.5 30 54 32 54 C34 54 35.5 52.5 35.5 50.5 C35.5 48 32 43 32 43 Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="1.4" />
          <path d="M45 45 C45 45 41.5 50 41.5 52.5 C41.5 54.5 43 56 45 56 C47 56 48.5 54.5 48.5 52.5 C48.5 50 45 45 45 45 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.4" />
        </>
      );
    case 'weather-heatwave':
      return (
        <>
          {/* Blazing summer sun */}
          <circle cx="32" cy="23" r="10.5" fill="#F97316" stroke="#B91C1C" strokeWidth="2" />
          <circle cx="32" cy="23" r="6.5" fill="#FDE047" />
          {/* Sharp hot sun rays */}
          <path d="M32 7 V10 M32 36 V38 M16 23 H19 M45 23 H48 M20 12 L22.5 14.5 M44 12 L41.5 14.5 M20 34 L22.5 31.5 M44 34 L41.5 31.5" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
          {/* Rising shimmering wavy heat lines (Loo) */}
          <path d="M15 53 C18 49 12 45 15 41" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M32 54 C35 50 29 46 32 42" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M49 53 C52 49 46 45 49 41" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Warm golden dry earth */}
          <path d="M8 56 Q32 52 56 56" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      );
    case 'weather-kalboishakhi':
      return (
        <>
          {/* Dramatic dark-indigo Nor'wester (Bordoichila) squall cloud */}
          <path d="M13 28 C8 28 7 22 11 18 C12 11 20 8 27 11 C32 6 43 8 45 14 C52 14 56 20 53 26 C51 28 48 28 46 28 Z" fill="#475569" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
          {/* Fast swirling wind gusts */}
          <path d="M9 36 H34 C38 36 39 32 35 31" stroke="#0EA5E9" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M14 43 H39 C43 43 44 47 40 48" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Slanted crisp spring rain streaks */}
          <line x1="20" y1="30" x2="16" y2="34" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="30" y1="30" x2="26" y2="34" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
          {/* Bending green Assam/Bengal palm fronds in the wind */}
          <path d="M49 56 Q48 45 53 38" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M53 38 Q44 35 41 39 M53 38 Q46 41 44 45 M53 38 Q56 32 60 35" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </>
      );
    case 'phenom-morning-dew':
      return (
        <>
          {/* Fresh emerald morning leaf */}
          <path d="M11 46 C14 23 33 13 53 17 C50 38 37 51 15 51 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2" strokeLinejoin="round" />
          {/* Leaf central vein & stem */}
          <path d="M8 53 L15 47 C24 38 35 29 48 21" stroke="#166534" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Sparkling crystal-clear dew droplets */}
          <circle cx="29" cy="31" r="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.6" />
          <circle cx="27" cy="29" r="1.8" fill="#FFFFFF" />
          <circle cx="40" cy="36" r="4.2" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" />
          <circle cx="38.8" cy="34.8" r="1.2" fill="#FFFFFF" />
          <circle cx="22" cy="42" r="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.3" />
          {/* Morning sunlight sparkle */}
          <path d="M17 16 V22 M14 19 H20" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'phenom-frost':
      return (
        <>
          {/* Icy pastel sky backdrop */}
          <circle cx="32" cy="32" r="24" fill="#EFF6FF" />
          {/* Chilly winter grass blades coated with frost */}
          <path d="M16 54 Q20 34 15 22 M32 54 Q32 30 33 16 M48 54 Q44 35 49 23" stroke="#0D9488" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          {/* Delicate sparkling white-blue frost crystals on the blades */}
          <path d="M15 22 L11 19 M15 22 L19 19 M17 31 L12 29 M17 31 L22 30" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M33 16 L28 13 M33 16 L38 13 M32 25 L26 23 M32 25 L38 23 M32 35 L27 33 M32 35 L37 33" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <path d="M49 23 L45 20 M49 23 L53 20 M47 32 L42 30 M47 32 L52 31" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          {/* Crisp ice crystal star highlights */}
          <circle cx="33" cy="16" r="2.2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.2" />
          <circle cx="15" cy="22" r="1.8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.1" />
          <circle cx="49" cy="23" r="1.8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.1" />
        </>
      );
    case 'phenom-sunrise':
      return (
        <>
          {/* Soft morning dawn sky dome */}
          <path d="M8 44 A24 24 0 0 1 56 44 Z" fill="#FEF3C7" />
          {/* Rising golden morning sun */}
          <path d="M19 44 A13 13 0 0 1 45 44 Z" fill="#FDE047" stroke="#F59E0B" strokeWidth="2" />
          {/* Gentle spreading dawn rays */}
          <path d="M32 14 V22 M17 22 L22 27 M47 22 L42 27 M10 34 L16 36 M54 34 L48 36" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
          {/* Rolling green morning hills */}
          <path d="M6 48 Q20 38 35 46 Q47 39 58 47 L58 56 L6 56 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Tiny waking bird silhouette */}
          <path d="M44 18 Q46 16 48 18 Q50 16 52 18" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </>
      );
    case 'phenom-sunset':
      return (
        <>
          {/* Warm coral-violet evening sky */}
          <rect x="8" y="10" width="48" height="30" rx="6" fill="#FED7AA" />
          <path d="M8 22 H56 V40 H8 Z" fill="#FDA4AF" opacity="0.65" />
          {/* Setting orange-red sun dipping on the horizon */}
          <path d="M21 40 A11 11 0 0 1 43 40 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
          {/* Calm twilight water below */}
          <rect x="8" y="40" width="48" height="14" rx="4" fill="#6366F1" stroke="#3730A3" strokeWidth="1.6" />
          {/* Golden sunset ripples on the water */}
          <line x1="22" y1="44" x2="42" y2="44" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="48" x2="39" y2="48" stroke="#FDBA74" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="51.5" x2="36" y2="51.5" stroke="#FED7AA" strokeWidth="1.6" strokeLinecap="round" />
          {/* Distant indigo twilight hill */}
          <path d="M8 40 Q17 34 25 40 M39 40 Q48 35 56 40" stroke="#4338CA" strokeWidth="2" fill="#4338CA" />
        </>
      );
    case 'phenom-lightning-thunder':
      return (
        <>
          {/* Deep indigo storm cloud */}
          <path d="M14 31 C9 31 7 25 11 21 C12 14 20 11 26 14 C30 9 41 10 43 16 C50 16 54 22 51 28 C49 30 47 31 44 31 Z" fill="#64748B" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
          {/* Bright zigzag golden lightning bolt */}
          <polygon points="34,26 24,41 32,41 27,57 42,37 33,37" fill="#FDE047" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Thunder sound-wave arcs */}
          <path d="M16 40 C13 43 13 47 16 50" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M48 40 C51 43 51 47 48 50" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M12 42 C10 44 10 46 12 48" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M52 42 C54 44 54 46 52 48" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </>
      );

    // ------------------------------------------------------------------
    // Phase 2B Batch 5: Opposites (10 bespoke SVGs — Side A illustrated cleanly)
    // ------------------------------------------------------------------
    case 'opp-flat-bumpy':
      return (
        <>
          {/* Calm flat horizontal ground & smooth board (Side A: Flat) */}
          <rect x="8" y="34" width="48" height="10" rx="3" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
          <line x1="12" y1="39" x2="52" y2="39" stroke="#DCFCE7" strokeWidth="2.2" strokeLinecap="round" />
          {/* Level balance bar hovering straight & flat above */}
          <line x1="12" y1="24" x2="52" y2="24" stroke="#0284C7" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M16 20 L11 24 L16 28 M48 20 L53 24 L48 28" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );
    case 'opp-pointed-round':
      return (
        <>
          {/* Crisp pointed golden-coral pyramid/cone tip (Side A: Pointed) */}
          <polygon points="32,10 52,52 12,52" fill="#FB923C" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="32,10 38,24 26,24" fill="#FDE047" stroke="#9A3412" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Sparkle highlighting the sharp pointed tip */}
          <path d="M32 4 V8 M25 8 L28 10 M39 8 L36 10" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'opp-fresh-stale':
      return (
        <>
          {/* Crisp radiant fresh green apple with dewy leaf & sparkles (Side A: Fresh) */}
          <path d="M32 22 C22 18 14 26 15 38 C16 49 23 55 32 52 C41 55 48 49 49 38 C50 26 42 18 32 22 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <path d="M32 22 C32 16 35 12 38 10" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M34 16 C40 11 47 13 46 19 C41 21 36 19 34 16 Z" fill="#22C55E" stroke="#166534" strokeWidth="1.5" />
          {/* Freshness gleam & sparkles */}
          <path d="M21 31 C21 27 24 25 27 25" stroke="#DCFCE7" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M13 18 V24 M10 21 H16 M52 24 V29 M49.5 26.5 H54.5" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'opp-melt-freeze':
      return (
        <>
          {/* Warm sun ray causing a cute ice-cream scoop to melt (Side A: Melt) */}
          <circle cx="51" cy="14" r="5.5" fill="#FDE047" stroke="#EA580C" strokeWidth="1.5" />
          {/* Melting puddle at the bottom */}
          <ellipse cx="32" cy="53" rx="20" ry="5" fill="#FDA4AF" stroke="#BE123C" strokeWidth="1.6" />
          {/* Soft drooping melting ice-cream mound */}
          <path d="M17 44 C17 28 23 20 32 20 C41 20 47 28 47 44 C47 48 43 48 41 44 C39 48 35 51 33 45 C30 50 25 49 24 44 C22 48 17 48 17 44 Z" fill="#FECDD3" stroke="#BE123C" strokeWidth="2" strokeLinejoin="round" />
          {/* Dripping droplet */}
          <path d="M40 46 C40 46 38 49 38 50.5 C38 51.6 39 52.5 40 52.5 C41 52.5 42 51.6 42 50.5 C42 49 40 46 40 46 Z" fill="#FB7185" />
          {/* Cute eyes */}
          <circle cx="27" cy="33" r="1.8" fill="#1E293B" />
          <circle cx="37" cy="33" r="1.8" fill="#1E293B" />
          <path d="M29 38 Q32 36 35 38" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </>
      );
    case 'opp-bloom-wilt':
      return (
        <>
          {/* Upright leafy stem */}
          <path d="M32 34 V56" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 48 C24 46 19 41 19 36 C25 36 30 41 32 48 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.6" />
          <path d="M32 46 C40 44 45 39 45 34 C39 34 34 39 32 46 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.6" />
          {/* Full open radiant blooming pink petals (Side A: Bloom) */}
          <circle cx="32" cy="16" r="7" fill="#F472B6" stroke="#BE185D" strokeWidth="1.6" />
          <circle cx="42" cy="22" r="7" fill="#F472B6" stroke="#BE185D" strokeWidth="1.6" />
          <circle cx="39" cy="32" r="7" fill="#F472B6" stroke="#BE185D" strokeWidth="1.6" />
          <circle cx="25" cy="32" r="7" fill="#F472B6" stroke="#BE185D" strokeWidth="1.6" />
          <circle cx="22" cy="22" r="7" fill="#F472B6" stroke="#BE185D" strokeWidth="1.6" />
          {/* Bright sunny flower centre */}
          <circle cx="32" cy="25" r="6.5" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.6" />
        </>
      );
    case 'opp-throw-catch':
      return (
        <>
          {/* Curved motion arc showing a ball being thrown forward (Side A: Throw) */}
          <path d="M13 45 Q28 16 46 21" stroke="#38BDF8" strokeWidth="2.4" strokeDasharray="4 3" strokeLinecap="round" fill="none" />
          <path d="M41 16 L47 21 L41 25" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Open throwing hand at bottom-left */}
          <path d="M8 52 L14 45 C16 43 19 45 18 48 L15 54 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Cheerful red-and-yellow soaring play ball */}
          <circle cx="49" cy="23" r="9" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <path d="M43 17 Q49 23 43 29 M55 17 Q49 23 55 29" stroke="#FEF08A" strokeWidth="2" fill="none" />
        </>
      );
    case 'opp-whisper-shout':
      return (
        <>
          {/* Cute friendly character profile softly whispering (Side A: Whisper) */}
          <circle cx="23" cy="32" r="13" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <circle cx="27" cy="29" r="1.8" fill="#1E293B" />
          <circle cx="31" cy="36" r="2.2" fill="#FB7185" />
          {/* Cupped hand gently beside mouth */}
          <path d="M31 44 C34 40 36 37 36 33 C39 34 39 40 36 45 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          {/* Tiny soft pastel whisper waves & dots */}
          <path d="M42 33 Q44 36 42 39" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <circle cx="48" cy="34" r="1.6" fill="#818CF8" />
          <circle cx="53" cy="36" r="1.3" fill="#A5B4FC" />
          <circle cx="49" cy="39" r="1.2" fill="#A5B4FC" />
        </>
      );
    case 'opp-brave-scared':
      return (
        <>
          {/* Flowing red hero cape behind shield (Side A: Brave) */}
          <path d="M16 18 L9 48 L22 44 M48 18 L55 48 L42 44" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Proud bright sky-and-gold courage shield */}
          <path d="M32 10 L50 18 V32 C50 44 41 51 32 55 C23 51 14 44 14 32 V18 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 15 L45 21 V32 C45 41 38 46.5 32 50 C26 46.5 19 41 19 32 V21 Z" fill="#BAE6FD" />
          {/* Shining golden star of bravery */}
          <polygon points="32,20 35,28 43,28 36.5,33 39,41 32,36 25,41 27.5,33 21,28 29,28" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round" />
        </>
      );
    case 'opp-sharp-blunt':
      return (
        <>
          {/* Freshly sharpened golden pencil with crisp pointed tip (Side A: Sharp) */}
          <g transform="rotate(-40 32 32)">
            {/* Pink eraser & silver ferrule */}
            <rect x="6" y="25" width="7" height="14" rx="2.5" fill="#FDA4AF" stroke="#BE123C" strokeWidth="1.6" />
            <rect x="13" y="25" width="5" height="14" fill="#CBD5E1" stroke="#475569" strokeWidth="1.6" />
            {/* Yellow wooden barrel */}
            <rect x="18" y="25" width="26" height="14" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
            <line x1="18" y1="30" x2="44" y2="30" stroke="#FEF08A" strokeWidth="2" />
            {/* Freshly shaved wooden cone & needle-sharp graphite tip */}
            <polygon points="44,25 58,32 44,39" fill="#FED7AA" stroke="#9A3412" strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="52,29 58,32 52,35" fill="#1E293B" />
          </g>
          {/* Crisp sharpness sparkle at tip */}
          <path d="M53 11 V16 M50.5 13.5 H55.5" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'opp-enter-exit':
      return (
        <>
          {/* Welcoming open wooden doorway (Side A: Enter) */}
          <rect x="24" y="10" width="28" height="44" rx="3" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          {/* Swung-open inner door panel */}
          <polygon points="24,10 38,15 38,49 24,54" fill="#D97706" stroke="#78350F" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="34" cy="33" r="1.8" fill="#FDE047" />
          {/* Bright emerald directional arrow stepping inward */}
          <path d="M10 32 H30" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <path d="M23 25 L31 32 L23 39" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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
