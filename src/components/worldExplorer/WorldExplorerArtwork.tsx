import React from 'react';
import { WorldCategoryId } from '../../types/worldExplorer';

/** Friendly cartoon explorer bear cub guide with sunhat and magnifying glass */
export function ExplorerGuideMascot({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="90" cy="95" r="76" fill="#FEF3C7" />
      <circle cx="90" cy="95" r="66" fill="#FDE68A" opacity="0.55" />
      {/* Ears */}
      <circle cx="52" cy="60" r="18" fill="#D97706" />
      <circle cx="52" cy="60" r="10" fill="#FDE68A" />
      <circle cx="128" cy="60" r="18" fill="#D97706" />
      <circle cx="128" cy="60" r="10" fill="#FDE68A" />
      {/* Explorer Sunhat */}
      <ellipse cx="90" cy="48" rx="46" ry="11" fill="#F59E0B" />
      <path d="M58 48 C62 24, 118 24, 122 48 Z" fill="#FBBF24" />
      <rect x="60" y="42" width="60" height="6" rx="3" fill="#D94A2B" />
      {/* Head */}
      <circle cx="90" cy="96" r="44" fill="#E08E45" />
      {/* Snout */}
      <ellipse cx="90" cy="108" rx="22" ry="17" fill="#FEF3C7" />
      <ellipse cx="90" cy="101" rx="8" ry="6" fill="#451A03" />
      <path d="M82 112 Q90 120 98 112" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* Happy Eyes */}
      <circle cx="72" cy="88" r="5.5" fill="#1E293B" />
      <circle cx="70" cy="86" r="2" fill="#FFFFFF" />
      <circle cx="108" cy="88" r="5.5" fill="#1E293B" />
      <circle cx="106" cy="86" r="2" fill="#FFFFFF" />
      {/* Rosy Cheeks */}
      <ellipse cx="60" cy="103" rx="7" ry="4.5" fill="#FB7185" opacity="0.55" />
      <ellipse cx="120" cy="103" rx="7" ry="4.5" fill="#FB7185" opacity="0.55" />
      {/* Scarf & Body */}
      <path d="M52 138 C56 124, 124 124, 128 138 L134 162 C112 172, 68 172, 46 162 Z" fill="#0EA5E9" />
      <path d="M62 130 Q90 144 118 130" stroke="#D94A2B" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* Magnifying Glass */}
      <circle cx="144" cy="120" r="19" fill="#E0F2FE" stroke="#0284C7" strokeWidth="5" />
      <path d="M137 113 A9 9 0 0 1 149 113" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <line x1="130" y1="134" x2="117" y2="149" stroke="#78350F" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

/** Seven large custom pastel storybook illustrations — one for each category */
export function WorldCategoryIllustration({
  categoryId,
  className = 'w-full h-36',
}: {
  categoryId: WorldCategoryId;
  className?: string;
}) {
  switch (categoryId) {
    case 'fruits-vegetables':
      return (
        <svg viewBox="0 0 280 140" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="140" rx="20" fill="#FEF3C7" />
          <circle cx="48" cy="36" r="22" fill="#FDE68A" />
          <ellipse cx="140" cy="116" rx="92" ry="16" fill="#F59E0B" opacity="0.25" />
          {/* Woven Basket */}
          <path d="M72 86 H208 L194 122 H86 Z" fill="#D97706" />
          <path d="M66 80 H214 A6 6 0 0 1 214 90 H66 A6 6 0 0 1 66 80 Z" fill="#B45309" />
          <line x1="95" y1="90" x2="103" y2="122" stroke="#F59E0B" strokeWidth="3" />
          <line x1="125" y1="90" x2="128" y2="122" stroke="#F59E0B" strokeWidth="3" />
          <line x1="155" y1="90" x2="152" y2="122" stroke="#F59E0B" strokeWidth="3" />
          <line x1="185" y1="90" x2="177" y2="122" stroke="#F59E0B" strokeWidth="3" />
          {/* Apple */}
          <circle cx="105" cy="66" r="20" fill="#EF4444" />
          <path d="M105 46 Q112 36 120 42" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="99" cy="60" r="4" fill="#FCA5A5" />
          {/* Mango */}
          <ellipse cx="145" cy="62" rx="22" ry="17" transform="rotate(-18 145 62)" fill="#FBBF24" />
          <path d="M142 42 Q150 32 160 36" stroke="#15803D" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Broccoli / Leafy green */}
          <circle cx="182" cy="64" r="14" fill="#22C55E" />
          <circle cx="195" cy="68" r="12" fill="#16A34A" />
          <circle cx="172" cy="70" r="12" fill="#15803D" />
          {/* Carrot */}
          <path d="M212 96 L248 76 L242 106 Z" fill="#F97316" />
          <path d="M248 76 L262 66 M248 76 L264 78" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          {/* Smiling grapes */}
          <circle cx="48" cy="90" r="9" fill="#8B5CF6" />
          <circle cx="62" cy="90" r="9" fill="#7C3AED" />
          <circle cx="55" cy="102" r="9" fill="#A855F7" />
        </svg>
      );

    case 'insects':
      return (
        <svg viewBox="0 0 280 140" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="140" rx="20" fill="#D1FAE5" />
          {/* Meadow Hill */}
          <path d="M0 112 Q140 82 280 112 L280 140 L0 140 Z" fill="#6EE7B7" />
          {/* Sunflowers */}
          <line x1="52" y1="82" x2="52" y2="128" stroke="#15803D" strokeWidth="5" />
          <circle cx="52" cy="76" r="16" fill="#FBBF24" />
          <circle cx="52" cy="76" r="8" fill="#78350F" />
          {/* Butterfly */}
          <ellipse cx="122" cy="52" rx="22" ry="15" transform="rotate(-20 122 52)" fill="#F472B6" />
          <ellipse cx="158" cy="52" rx="22" ry="15" transform="rotate(20 158 52)" fill="#EC4899" />
          <ellipse cx="126" cy="72" rx="15" ry="11" transform="rotate(15 126 72)" fill="#FBCFE8" />
          <ellipse cx="154" cy="72" rx="15" ry="11" transform="rotate(-15 154 72)" fill="#FBCFE8" />
          <rect x="136" y="42" width="8" height="40" rx="4" fill="#334155" />
          <path d="M138 42 Q130 28 124 30 M142 42 Q150 28 156 30" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          {/* Honeybee */}
          <ellipse cx="222" cy="48" rx="18" ry="13" fill="#FACC15" />
          <rect x="216" y="36" width="5" height="24" fill="#1E293B" />
          <rect x="226" y="37" width="5" height="22" fill="#1E293B" />
          <ellipse cx="218" cy="31" rx="9" ry="6" fill="#E0F2FE" opacity="0.9" />
          <ellipse cx="230" cy="31" rx="9" ry="6" fill="#E0F2FE" opacity="0.9" />
          {/* Ladybird on leaf */}
          <ellipse cx="204" cy="112" rx="28" ry="11" fill="#16A34A" />
          <circle cx="204" cy="105" r="13" fill="#EF4444" />
          <circle cx="199" cy="102" r="2.5" fill="#1E293B" />
          <circle cx="209" cy="102" r="2.5" fill="#1E293B" />
          <circle cx="204" cy="109" r="2.5" fill="#1E293B" />
        </svg>
      );

    case 'seasons-weather':
      return (
        <svg viewBox="0 0 280 140" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="140" rx="20" fill="#E0F2FE" />
          {/* Rainbow Arc */}
          <path d="M44 122 A96 96 0 0 1 236 122" stroke="#EF4444" strokeWidth="8" fill="none" />
          <path d="M52 122 A88 88 0 0 1 228 122" stroke="#F97316" strokeWidth="8" fill="none" />
          <path d="M60 122 A80 80 0 0 1 220 122" stroke="#FACC15" strokeWidth="8" fill="none" />
          <path d="M68 122 A72 72 0 0 1 212 122" stroke="#22C55E" strokeWidth="8" fill="none" />
          <path d="M76 122 A64 64 0 0 1 204 122" stroke="#3B82F6" strokeWidth="8" fill="none" />
          {/* Smiling Sun */}
          <circle cx="56" cy="40" r="20" fill="#FBBF24" />
          <circle cx="50" cy="37" r="2.2" fill="#78350F" />
          <circle cx="62" cy="37" r="2.2" fill="#78350F" />
          <path d="M51 44 Q56 49 61 44" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Rain Cloud */}
          <circle cx="212" cy="48" r="16" fill="#FFFFFF" />
          <circle cx="230" cy="42" r="20" fill="#FFFFFF" />
          <circle cx="246" cy="50" r="14" fill="#FFFFFF" />
          <rect x="206" y="50" width="46" height="14" rx="7" fill="#FFFFFF" />
          <line x1="216" y1="70" x2="212" y2="82" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="230" y1="70" x2="226" y2="82" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="244" y1="70" x2="240" y2="82" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          {/* Ground */}
          <rect y="116" width="280" height="24" fill="#86EFAC" />
        </svg>
      );

    case 'opposites':
      return (
        <svg viewBox="0 0 280 140" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="140" rx="20" fill="#EDE9FE" />
          {/* Day Half vs Night Half */}
          <rect x="16" y="16" width="118" height="108" rx="16" fill="#FEF3C7" />
          <rect x="146" y="16" width="118" height="108" rx="16" fill="#1E293B" />
          {/* Big Sun on Left */}
          <circle cx="75" cy="64" r="26" fill="#F59E0B" />
          <circle cx="67" cy="60" r="3" fill="#78350F" />
          <circle cx="83" cy="60" r="3" fill="#78350F" />
          <path d="M68 70 Q75 76 82 70" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Crescent Moon & Stars on Right */}
          <path d="M214 42 A22 22 0 1 0 226 82 A17 17 0 1 1 214 42 Z" fill="#FDE68A" />
          <circle cx="174" cy="40" r="3.5" fill="#FDE68A" />
          <circle cx="242" cy="44" r="2.8" fill="#FDE68A" />
          <circle cx="182" cy="94" r="3" fill="#FDE68A" />
          {/* Centre Balance Badge */}
          <circle cx="140" cy="70" r="18" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="4" />
          <path d="M131 66 H149 M145 62 L149 66 L145 70 M149 74 H131 M135 70 L131 74 L135 78" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'animals':
      return (
        <svg viewBox="0 0 280 140" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="140" rx="20" fill="#FFEDD5" />
          <path d="M0 106 Q140 84 280 106 L280 140 L0 140 Z" fill="#86EFAC" />
          {/* Cute Lion */}
          <circle cx="84" cy="74" r="32" fill="#D97706" />
          <circle cx="84" cy="74" r="23" fill="#FBBF24" />
          <circle cx="76" cy="70" r="3" fill="#1E293B" />
          <circle cx="92" cy="70" r="3" fill="#1E293B" />
          <polygon points="84,75 79,80 89,80" fill="#78350F" />
          {/* Cute Baby Elephant */}
          <circle cx="192" cy="76" r="24" fill="#94A3B8" />
          <ellipse cx="168" cy="74" rx="13" ry="18" fill="#64748B" />
          <ellipse cx="216" cy="74" rx="13" ry="18" fill="#64748B" />
          <path d="M192 84 Q192 104 206 102" stroke="#94A3B8" strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="184" cy="70" r="3" fill="#1E293B" />
          <circle cx="200" cy="70" r="3" fill="#1E293B" />
          {/* Pond with Duck */}
          <ellipse cx="140" cy="122" rx="46" ry="12" fill="#38BDF8" />
          <circle cx="140" cy="112" r="9" fill="#FACC15" />
          <polygon points="148,112 155,114 148,116" fill="#F97316" />
        </svg>
      );

    case 'things-at-home':
      return (
        <svg viewBox="0 0 280 140" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="140" rx="20" fill="#FFE4E6" />
          <rect y="114" width="280" height="26" fill="#BBF7D0" />
          {/* Cosy House */}
          <polygon points="62,62 140,16 218,62" fill="#E11D48" />
          <rect x="78" y="60" width="124" height="62" rx="6" fill="#FFFDF8" stroke="#FB7185" strokeWidth="3" />
          {/* Door */}
          <rect x="125" y="84" width="30" height="38" rx="4" fill="#F59E0B" />
          <circle cx="148" cy="104" r="2.5" fill="#78350F" />
          {/* Windows */}
          <rect x="90" y="74" width="24" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="166" y="74" width="24" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          {/* Garden Tree & Flower */}
          <rect x="34" y="88" width="8" height="30" fill="#78350F" />
          <circle cx="38" cy="78" r="18" fill="#22C55E" />
          <circle cx="238" cy="96" r="10" fill="#F472B6" />
          <circle cx="238" cy="96" r="4" fill="#FACC15" />
        </svg>
      );

    case 'transport':
      return (
        <svg viewBox="0 0 280 140" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="140" rx="20" fill="#CCFBF1" />
          {/* Sky & Aeroplane */}
          <path d="M58 34 L98 26 L88 42 L58 34 Z" fill="#3B82F6" />
          <rect x="44" y="30" width="46" height="10" rx="5" fill="#2563EB" />
          {/* Rocket */}
          <path d="M226 16 Q238 30 238 52 H214 Q214 30 226 16 Z" fill="#D94A2B" />
          <circle cx="226" cy="36" r="5" fill="#E0F2FE" />
          <polygon points="220,52 232,52 226,64" fill="#FACC15" />
          {/* Road & School Bus */}
          <rect y="74" width="280" height="30" fill="#64748B" />
          <line x1="20" y1="89" x2="260" y2="89" stroke="#F8FAFC" strokeWidth="3" strokeDasharray="14 10" />
          <rect x="64" y="54" width="84" height="36" rx="8" fill="#FACC15" />
          <rect x="74" y="61" width="16" height="13" rx="3" fill="#E0F2FE" />
          <rect x="96" y="61" width="16" height="13" rx="3" fill="#E0F2FE" />
          <rect x="118" y="61" width="18" height="13" rx="3" fill="#E0F2FE" />
          <circle cx="82" cy="90" r="8" fill="#1E293B" />
          <circle cx="130" cy="90" r="8" fill="#1E293B" />
          {/* Water & Boat */}
          <rect y="104" width="280" height="36" fill="#38BDF8" />
          <path d="M174 114 H234 L224 128 H184 Z" fill="#EF4444" />
          <polygon points="204,96 204,114 224,114" fill="#FFFFFF" />
        </svg>
      );
  }
}
