import React from 'react';
import { CategoryId } from '../types/learning';

export function BrandLogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="14" fill="#FFE8B6" stroke="#F59E0B" strokeWidth="2.5" />
      <circle cx="17" cy="29" r="6" fill="#FF785A" />
      <circle cx="31" cy="21" r="7" fill="#38BDF8" />
      <path
        d="M24 8l2.2 4.6 5.1.7-3.7 3.6.9 5.1-4.5-2.4-4.5 2.4.9-5.1-3.7-3.6 5.1-.7L24 8z"
        fill="#F59E0B"
      />
      <circle cx="17" cy="29" r="2.2" fill="#FFFDF8" />
      <circle cx="31" cy="21" r="2.5" fill="#FFFDF8" />
    </svg>
  );
}

/**
 * Rich picture-book meadow illustration featuring friendly cartoon animal pals
 * (baby elephant, orange fox, smiling bunny, and perched owl) playing with blocks and crayons.
 */
export function HeroMeadowIllustration({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 480"
      className={className}
      role="img"
      aria-label="Friendly baby elephant, fox, owl, and bunny playing with number blocks and crayons on a sunny pastel meadow"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="65%" stopColor="#FEF9E7" />
          <stop offset="100%" stopColor="#FDF2D6" />
        </linearGradient>
        <linearGradient id="meadowGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9F99D" />
          <stop offset="100%" stopColor="#A7E8B5" />
        </linearGradient>
      </defs>

      {/* Sky & Soft Sun */}
      <rect width="640" height="480" rx="28" fill="url(#skyGrad)" />
      <circle cx="520" cy="90" r="46" fill="#FDE68A" opacity="0.85" />
      <circle cx="520" cy="90" r="32" fill="#FCD34D" />

      {/* Fluffy Clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="130" cy="86" rx="46" ry="20" />
        <ellipse cx="162" cy="78" rx="32" ry="18" />
        <ellipse cx="102" cy="84" rx="28" ry="15" />

        <ellipse cx="340" cy="68" rx="42" ry="16" />
        <ellipse cx="368" cy="62" rx="28" ry="15" />
      </g>

      {/* Storybook Pastel Tree Canopies on Left & Right Edges */}
      <g>
        {/* Left Tree */}
        <rect x="24" y="130" width="22" height="175" rx="8" fill="#B08968" />
        <circle cx="34" cy="112" r="56" fill="#86EFAC" />
        <circle cx="76" cy="134" r="40" fill="#A7F3D0" />
        <circle cx="10" cy="144" r="36" fill="#6EE7B7" />
        <circle cx="52" cy="96" r="24" fill="#BBF7D0" />
        {/* Right Birch-style Tree */}
        <rect x="594" y="140" width="20" height="165" rx="8" fill="#C9A88A" />
        <circle cx="604" cy="120" r="50" fill="#A7F3D0" />
        <circle cx="568" cy="145" r="34" fill="#86EFAC" />
      </g>

      {/* Cheerful Pastel Butterflies */}
      <g transform="translate(230, 124)">
        <ellipse cx="-8" cy="-4" rx="8" ry="6" fill="#F472B6" />
        <ellipse cx="8" cy="-4" rx="8" ry="6" fill="#F472B6" />
        <ellipse cx="-6" cy="5" rx="6" ry="5" fill="#FBCFE8" />
        <ellipse cx="6" cy="5" rx="6" ry="5" fill="#FBCFE8" />
        <rect x="-1.5" y="-8" width="3" height="16" rx="1.5" fill="#475569" />
      </g>
      <g transform="translate(465, 118) scale(0.85)">
        <ellipse cx="-8" cy="-4" rx="8" ry="6" fill="#38BDF8" />
        <ellipse cx="8" cy="-4" rx="8" ry="6" fill="#38BDF8" />
        <ellipse cx="-6" cy="5" rx="6" ry="5" fill="#BAE6FD" />
        <ellipse cx="6" cy="5" rx="6" ry="5" fill="#BAE6FD" />
        <rect x="-1.5" y="-8" width="3" height="16" rx="1.5" fill="#475569" />
      </g>

      {/* Distant Pastel Hills */}
      <path d="M0 320 Q160 250 320 296 T640 280 L640 480 L0 480 Z" fill="#CBEFBF" />
      <path d="M0 345 Q220 295 440 330 T640 320 L640 480 L0 480 Z" fill="url(#meadowGrad)" />

      {/* Picnic Blanket */}
      <path
        d="M150 355 L490 345 L535 438 L108 446 Z"
        fill="#FFFBEB"
        stroke="#FDBA74"
        strokeWidth="3"
      />
      <path d="M180 354 L152 444 M255 352 L240 442 M335 349 L335 441 M415 347 L428 439" stroke="#FED7AA" strokeWidth="2.5" />
      <path d="M136 385 L506 376 M122 416 L520 407" stroke="#FED7AA" strokeWidth="2.5" />

      {/* Wooden Log for Owl */}
      <g transform="translate(360, 232)">
        <rect x="0" y="18" width="160" height="44" rx="20" fill="#B47B56" stroke="#784E32" strokeWidth="2.5" />
        <ellipse cx="144" cy="40" rx="16" ry="21" fill="#E6C39F" stroke="#784E32" strokeWidth="2.5" />
        <ellipse cx="144" cy="40" rx="8" ry="11" fill="none" stroke="#9C6644" strokeWidth="2" />
        <path d="M22 30 H112 M34 45 H104" stroke="#8B5A3C" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Friendly Owl on Log */}
      <g transform="translate(388, 134)">
        <ellipse cx="46" cy="70" rx="34" ry="38" fill="#A47551" stroke="#5C3D28" strokeWidth="2.5" />
        <ellipse cx="46" cy="76" rx="22" ry="25" fill="#FDEFD9" />
        {/* Ear tufts */}
        <path d="M20 40 L12 24 L30 33 Z" fill="#8C5E3C" stroke="#5C3D28" strokeWidth="2" />
        <path d="M72 40 L80 24 L62 33 Z" fill="#8C5E3C" stroke="#5C3D28" strokeWidth="2" />
        {/* Big friendly eyes */}
        <circle cx="34" cy="54" r="12" fill="#FFFFFF" stroke="#5C3D28" strokeWidth="2" />
        <circle cx="58" cy="54" r="12" fill="#FFFFFF" stroke="#5C3D28" strokeWidth="2" />
        <circle cx="36" cy="54" r="6" fill="#1E293B" />
        <circle cx="56" cy="54" r="6" fill="#1E293B" />
        <circle cx="38" cy="51" r="2" fill="#FFFFFF" />
        <circle cx="58" cy="51" r="2" fill="#FFFFFF" />
        {/* Beak & rosy cheeks */}
        <polygon points="46,58 41,66 51,66" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
        <circle cx="22" cy="64" r="5" fill="#FDA4AF" opacity="0.7" />
        <circle cx="70" cy="64" r="5" fill="#FDA4AF" opacity="0.7" />
        {/* Yellow Scarf */}
        <path d="M20 78 Q46 90 72 78 L70 88 Q46 98 22 88 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
        {/* Holding a golden star */}
        <path
          d="M6 68 l4 8 9 1-6.5 6 1.5 9-8-4.2-8 4.2 1.5-9-6.5-6 9-1z"
          fill="#FACC15"
          stroke="#A16207"
          strokeWidth="1.8"
        />
      </g>

      {/* Cheerful Baby Elephant (Left) */}
      <g transform="translate(56, 206)">
        {/* Back ear & Front ear */}
        <ellipse cx="122" cy="66" rx="28" ry="36" fill="#93C5FD" stroke="#3B5B8A" strokeWidth="2.5" />
        <ellipse cx="32" cy="66" rx="30" ry="38" fill="#93C5FD" stroke="#3B5B8A" strokeWidth="2.5" />
        <ellipse cx="34" cy="68" rx="18" ry="25" fill="#FBCFE8" />
        {/* Body */}
        <ellipse cx="78" cy="134" rx="48" ry="44" fill="#93C5FD" stroke="#3B5B8A" strokeWidth="2.5" />
        <ellipse cx="78" cy="142" rx="28" ry="26" fill="#DBEAFE" />
        {/* Feet */}
        <ellipse cx="46" cy="168" rx="18" ry="15" fill="#7FB5F9" stroke="#3B5B8A" strokeWidth="2.5" />
        <ellipse cx="110" cy="168" rx="18" ry="15" fill="#7FB5F9" stroke="#3B5B8A" strokeWidth="2.5" />
        {/* Head */}
        <circle cx="80" cy="64" r="42" fill="#93C5FD" stroke="#3B5B8A" strokeWidth="2.5" />
        {/* Smiling Trunk */}
        <path
          d="M106 72 Q138 72 138 52 Q138 42 128 45 Q122 58 102 62"
          fill="#93C5FD"
          stroke="#3B5B8A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Eyes & Smile */}
        <circle cx="68" cy="56" r="5" fill="#1E293B" />
        <circle cx="96" cy="56" r="5" fill="#1E293B" />
        <circle cx="70" cy="54" r="1.8" fill="#FFFFFF" />
        <circle cx="98" cy="54" r="1.8" fill="#FFFFFF" />
        <circle cx="58" cy="70" r="6" fill="#FDA4AF" opacity="0.65" />
        <path d="M72 78 Q84 88 96 78" fill="none" stroke="#3B5B8A" strokeWidth="2.5" strokeLinecap="round" />
        {/* Holding block "1" */}
        <g transform="translate(88, 114)">
          <rect width="36" height="36" rx="8" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" />
          <text x="18" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
            1
          </text>
        </g>
      </g>

      {/* Clever Orange Fox Cub (Center) */}
      <g transform="translate(226, 224)">
        {/* Fluffy Tail */}
        <path
          d="M28 118 Q-12 108 -6 66 Q10 46 28 74 Q36 92 40 112 Z"
          fill="#FB923C"
          stroke="#9A3412"
          strokeWidth="2.5"
        />
        <path d="M-5 74 Q4 54 18 66 Q6 80 -5 74 Z" fill="#FFF7ED" />
        {/* Body */}
        <ellipse cx="64" cy="116" rx="34" ry="38" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
        <ellipse cx="64" cy="122" rx="18" ry="26" fill="#FFF7ED" />
        {/* Ears */}
        <polygon points="34,42 26,8 56,28" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
        <polygon points="35,34 32,18 48,28" fill="#FFEDD5" />
        <polygon points="94,42 102,8 72,28" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
        <polygon points="93,34 96,18 80,28" fill="#FFEDD5" />
        {/* Head */}
        <ellipse cx="64" cy="56" rx="38" ry="32" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
        <path d="M28 60 Q48 84 64 84 Q80 84 100 60 Q82 64 64 56 Q46 64 28 60 Z" fill="#FFF7ED" />
        {/* Eyes & Nose */}
        <circle cx="50" cy="52" r="4.5" fill="#1E293B" />
        <circle cx="78" cy="52" r="4.5" fill="#1E293B" />
        <circle cx="51.5" cy="50.5" r="1.5" fill="#FFFFFF" />
        <circle cx="79.5" cy="50.5" r="1.5" fill="#FFFFFF" />
        <ellipse cx="64" cy="64" rx="5" ry="3.5" fill="#1E293B" />
        <path d="M56 71 Q64 78 72 71" fill="none" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Wooden Number & Shape Blocks Stack (Center-Right) */}
      <g transform="translate(292, 306)">
        {/* Green Triangle on top */}
        <polygon points="56,4 32,44 80,44" fill="#34D399" stroke="#065F46" strokeWidth="2.2" />
        {/* Row 1 Blocks */}
        <rect x="18" y="44" width="38" height="38" rx="8" fill="#F472B6" stroke="#9D174D" strokeWidth="2.2" />
        <text x="37" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">2</text>
        <rect x="58" y="44" width="38" height="38" rx="8" fill="#FBBF24" stroke="#92400E" strokeWidth="2.2" />
        <text x="77" y="70" textAnchor="middle" fill="#1E293B" fontSize="20" fontWeight="800">3</text>
        {/* Row 2 Blocks */}
        <rect x="0" y="84" width="38" height="38" rx="8" fill="#60A5FA" stroke="#1E40AF" strokeWidth="2.2" />
        <text x="19" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">A</text>
        <rect x="40" y="84" width="38" height="38" rx="8" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2.2" />
        <text x="59" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">अ</text>
        <rect x="80" y="84" width="38" height="38" rx="8" fill="#FB7185" stroke="#9F1239" strokeWidth="2.2" />
        <text x="99" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">অ</text>
      </g>

      {/* Joyful Cream Bunny (Right) */}
      <g transform="translate(454, 240)">
        {/* Long Bunny Ears */}
        <ellipse cx="44" cy="24" rx="13" ry="34" transform="rotate(-14 44 24)" fill="#FFF7ED" stroke="#785A40" strokeWidth="2.4" />
        <ellipse cx="44" cy="26" rx="6" ry="22" transform="rotate(-14 44 26)" fill="#FBCFE8" />
        <ellipse cx="78" cy="22" rx="13" ry="34" transform="rotate(14 78 22)" fill="#FFF7ED" stroke="#785A40" strokeWidth="2.4" />
        <ellipse cx="78" cy="24" rx="6" ry="22" transform="rotate(14 78 24)" fill="#FBCFE8" />
        {/* Fluffy Tail */}
        <circle cx="102" cy="134" r="14" fill="#FFFFFF" stroke="#785A40" strokeWidth="2" />
        {/* Body */}
        <ellipse cx="62" cy="120" rx="34" ry="38" fill="#FFF7ED" stroke="#785A40" strokeWidth="2.4" />
        {/* Head */}
        <circle cx="62" cy="68" r="32" fill="#FFF7ED" stroke="#785A40" strokeWidth="2.4" />
        {/* Happy curved eyes */}
        <path d="M46 64 Q51 58 56 64" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M68 64 Q73 58 78 64" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="62" cy="72" rx="4" ry="3" fill="#FB7185" />
        <path d="M55 78 Q62 84 69 78" fill="none" stroke="#785A40" strokeWidth="2" strokeLinecap="round" />
        <circle cx="42" cy="74" r="5" fill="#FDA4AF" opacity="0.7" />
        <circle cx="82" cy="74" r="5" fill="#FDA4AF" opacity="0.7" />
        {/* Pastel Crayon */}
        <g transform="translate(12, 92) rotate(-24)">
          <rect width="12" height="36" rx="4" fill="#A855F7" stroke="#581C87" strokeWidth="1.8" />
          <polygon points="0,0 12,0 6,-10" fill="#C084FC" stroke="#581C87" strokeWidth="1.8" />
        </g>
      </g>

      {/* Meadow Flowers */}
      <g>
        {[
          { x: 46, y: 424, c: '#F472B6' },
          { x: 96, y: 446, c: '#FBBF24' },
          { x: 560, y: 432, c: '#60A5FA' },
          { x: 600, y: 406, c: '#FB7185' },
        ].map((f, idx) => (
          <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
            <circle cx="0" cy="-7" r="6" fill={f.c} />
            <circle cx="7" cy="0" r="6" fill={f.c} />
            <circle cx="0" cy="7" r="6" fill={f.c} />
            <circle cx="-7" cy="0" r="6" fill={f.c} />
            <circle cx="0" cy="0" r="4" fill="#FEF08A" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/**
 * Cheerful little explorer owl mascot with marigold scarf and golden star.
 */
export function OwlMascotIllustration({ className = 'w-40 h-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      role="img"
      aria-label="Friendly explorer owl holding a golden star"
    >
      <circle cx="110" cy="110" r="102" fill="#EDE9FE" />
      <circle cx="48" cy="48" r="6" fill="#FDE68A" />
      <circle cx="176" cy="54" r="5" fill="#FDE68A" />
      <circle cx="168" cy="164" r="4" fill="#C4B5FD" />
      {/* Branch */}
      <path d="M36 176 Q110 162 184 176" stroke="#9C6644" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* Owl Body */}
      <ellipse cx="110" cy="114" rx="54" ry="60" fill="#A47551" stroke="#5C3D28" strokeWidth="3" />
      <ellipse cx="110" cy="126" rx="34" ry="38" fill="#FEF3DC" />
      {/* Ear Tufts */}
      <polygon points="72,66 56,42 90,56" fill="#8C5E3C" stroke="#5C3D28" strokeWidth="3" />
      <polygon points="148,66 164,42 130,56" fill="#8C5E3C" stroke="#5C3D28" strokeWidth="3" />
      {/* Big Eyes */}
      <circle cx="88" cy="94" r="19" fill="#FFFFFF" stroke="#5C3D28" strokeWidth="3" />
      <circle cx="132" cy="94" r="19" fill="#FFFFFF" stroke="#5C3D28" strokeWidth="3" />
      <circle cx="91" cy="94" r="9.5" fill="#1E293B" />
      <circle cx="129" cy="94" r="9.5" fill="#1E293B" />
      <circle cx="94" cy="90" r="3.5" fill="#FFFFFF" />
      <circle cx="132" cy="90" r="3.5" fill="#FFFFFF" />
      {/* Beak & Cheeks */}
      <polygon points="110,101 102,115 118,115" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
      <circle cx="68" cy="112" r="8" fill="#FDA4AF" opacity="0.7" />
      <circle cx="152" cy="112" r="8" fill="#FDA4AF" opacity="0.7" />
      {/* Marigold Scarf */}
      <path d="M62 128 Q110 146 158 128 L154 144 Q110 160 66 144 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
      <rect x="122" y="138" width="18" height="30" rx="5" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
      {/* Star held in left wing */}
      <path
        d="M44 106 l6 12 13 2-9.5 9 2.2 13-11.7-6.2-11.7 6.2 2.2-13-9.5-9 13-2z"
        fill="#FACC15"
        stroke="#A16207"
        strokeWidth="2.4"
      />
    </svg>
  );
}

/**
 * Warm cozy illustration of Mama Bear and Little Cub reading a picture book together.
 */
export function MamaBearIllustration({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 380"
      className={className}
      role="img"
      aria-label="Mama bear and little bear cub reading an illustrated storybook together at a sunlit table"
    >
      <rect width="520" height="380" rx="28" fill="#ECFDF5" />
      {/* Cozy sunlit window */}
      <rect x="34" y="28" width="136" height="148" rx="16" fill="#E0F2FE" stroke="#94A3B8" strokeWidth="3" />
      <line x1="102" y1="28" x2="102" y2="176" stroke="#FFFFFF" strokeWidth="6" />
      <line x1="34" y1="102" x2="170" y2="102" stroke="#FFFFFF" strokeWidth="6" />
      <circle cx="72" cy="64" r="18" fill="#FDE68A" />

      {/* Mama Bear */}
      <g transform="translate(110, 74)">
        <circle cx="48" cy="30" r="18" fill="#A47148" stroke="#5C3D28" strokeWidth="3" />
        <circle cx="132" cy="30" r="18" fill="#A47148" stroke="#5C3D28" strokeWidth="3" />
        <circle cx="48" cy="30" r="9" fill="#F3D5B5" />
        <circle cx="132" cy="30" r="9" fill="#F3D5B5" />
        {/* Torso */}
        <ellipse cx="90" cy="170" rx="64" ry="72" fill="#A47148" stroke="#5C3D28" strokeWidth="3" />
        {/* Pastel Apron */}
        <path d="M44 134 H136 L146 220 H34 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
        <circle cx="70" cy="166" r="6" fill="#FDA4AF" />
        <circle cx="110" cy="186" r="6" fill="#6EE7B7" />
        {/* Head */}
        <circle cx="90" cy="74" r="52" fill="#A47148" stroke="#5C3D28" strokeWidth="3" />
        <ellipse cx="90" cy="88" rx="24" ry="18" fill="#F3D5B5" />
        <ellipse cx="90" cy="80" rx="9" ry="6" fill="#1E293B" />
        <circle cx="70" cy="66" r="5" fill="#1E293B" />
        <circle cx="110" cy="66" r="5" fill="#1E293B" />
        <path d="M80 94 Q90 102 100 94" fill="none" stroke="#5C3D28" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Little Bear Cub */}
      <g transform="translate(306, 136)">
        <circle cx="30" cy="24" r="14" fill="#C68B59" stroke="#5C3D28" strokeWidth="2.8" />
        <circle cx="96" cy="24" r="14" fill="#C68B59" stroke="#5C3D28" strokeWidth="2.8" />
        <ellipse cx="63" cy="126" rx="44" ry="48" fill="#C68B59" stroke="#5C3D28" strokeWidth="2.8" />
        <circle cx="63" cy="56" r="38" fill="#C68B59" stroke="#5C3D28" strokeWidth="2.8" />
        <ellipse cx="63" cy="66" rx="18" ry="14" fill="#F8E1C8" />
        <ellipse cx="63" cy="60" rx="6.5" ry="4.5" fill="#1E293B" />
        <circle cx="48" cy="50" r="4" fill="#1E293B" />
        <circle cx="78" cy="50" r="4" fill="#1E293B" />
        <path d="M55 71 Q63 77 71 71" fill="none" stroke="#5C3D28" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Wooden Table */}
      <rect x="44" y="270" width="432" height="28" rx="12" fill="#D4A373" stroke="#7F5539" strokeWidth="3" />
      <rect x="78" y="298" width="22" height="62" rx="6" fill="#B08968" stroke="#7F5539" strokeWidth="2.5" />
      <rect x="420" y="298" width="22" height="62" rx="6" fill="#B08968" stroke="#7F5539" strokeWidth="2.5" />

      {/* Open Picture Book on Table */}
      <g transform="translate(178, 224)">
        <path d="M8 46 Q52 24 92 44 L92 10 Q52 -6 8 14 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.4" />
        <path d="M176 46 Q132 24 92 44 L92 10 Q132 -6 176 14 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.4" />
        <circle cx="48" cy="24" r="10" fill="#FDE047" />
        <polygon points="134,12 122,34 146,34" fill="#34D399" />
      </g>

      {/* Crayons Box */}
      <g transform="translate(384, 240)">
        <rect width="62" height="30" rx="6" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
        <rect x="8" y="-8" width="8" height="14" rx="2" fill="#EF4444" />
        <rect x="20" y="-10" width="8" height="16" rx="2" fill="#3B82F6" />
        <rect x="32" y="-7" width="8" height="13" rx="2" fill="#22C55E" />
        <rect x="44" y="-9" width="8" height="15" rx="2" fill="#A855F7" />
      </g>
    </svg>
  );
}

/**
 * Friendly geometric shape SVG used in Shape Explorer game & Shape Matching worksheet.
 */
export function GeometricShapeSvg({
  shape,
  color = '#3B82F6',
  size = 120,
}: {
  shape: 'circle' | 'square' | 'triangle' | 'star' | 'rectangle' | 'heart' | 'oval' | 'diamond';
  color?: string;
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      {shape === 'circle' && (
        <circle cx="60" cy="60" r="44" fill={color} stroke="#1E293B" strokeWidth="3.5" />
      )}
      {shape === 'square' && (
        <rect x="18" y="18" width="84" height="84" rx="10" fill={color} stroke="#1E293B" strokeWidth="3.5" />
      )}
      {shape === 'triangle' && (
        <polygon points="60,14 106,100 14,100" fill={color} stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />
      )}
      {shape === 'star' && (
        <polygon
          points="60,12 73,44 108,46 81,68 90,104 60,84 30,104 39,68 12,46 47,44"
          fill={color}
          stroke="#1E293B"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      )}
      {shape === 'rectangle' && (
        <rect x="10" y="30" width="100" height="60" rx="8" fill={color} stroke="#1E293B" strokeWidth="3.5" />
      )}
      {shape === 'heart' && (
        <path
          d="M60 100 C26 78 14 54 14 38 C14 22 26 12 40 12 C50 12 56 18 60 25 C64 18 70 12 80 12 C94 12 106 22 106 38 C106 54 94 78 60 100 Z"
          fill={color}
          stroke="#1E293B"
          strokeWidth="3.5"
        />
      )}
      {shape === 'oval' && (
        <ellipse cx="60" cy="60" rx="48" ry="32" fill={color} stroke="#1E293B" strokeWidth="3.5" />
      )}
      {shape === 'diamond' && (
        <polygon points="60,12 104,60 60,108 16,60" fill={color} stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />
      )}
    </svg>
  );
}

/**
 * Crisp countable storybook icons for Number Recognition & Counting Worksheets.
 */
export function CountableObjectIcon({
  type,
  size = 44,
}: {
  type: 'apple' | 'star' | 'duck' | 'leaf' | 'sun' | 'butterfly';
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      {type === 'apple' && (
        <g>
          <path d="M24 13 C15 11 8 18 9 28 C10 38 18 43 24 41 C30 43 38 38 39 28 C40 18 33 11 24 13 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <path d="M24 13 Q25 6 29 5" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <ellipse cx="29" cy="10" rx="5" ry="3" transform="rotate(-20 29 10)" fill="#22C55E" />
        </g>
      )}
      {type === 'star' && (
        <polygon
          points="24,5 29.5,17.5 43,19 32.5,28 35.5,41.5 24,34.5 12.5,41.5 15.5,28 5,19 18.5,17.5"
          fill="#FACC15"
          stroke="#A16207"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {type === 'duck' && (
        <g>
          <ellipse cx="22" cy="31" rx="14" ry="10" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <circle cx="31" cy="18" r="9" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <polygon points="39,17 46,20 39,23" fill="#F97316" />
          <circle cx="33" cy="16" r="1.8" fill="#1E293B" />
        </g>
      )}
      {type === 'leaf' && (
        <g>
          <path d="M10 36 C10 16 24 8 38 10 C38 26 28 38 10 36 Z" fill="#22C55E" stroke="#166534" strokeWidth="2" />
          <path d="M10 36 L32 16" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {type === 'sun' && (
        <g>
          <circle cx="24" cy="24" r="11" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="24"
              y1="5"
              x2="24"
              y2="10"
              stroke="#F59E0B"
              strokeWidth="2.8"
              strokeLinecap="round"
              transform={`rotate(${deg} 24 24)`}
            />
          ))}
        </g>
      )}
      {type === 'butterfly' && (
        <g>
          <ellipse cx="14" cy="19" rx="9" ry="8" fill="#C084FC" stroke="#6B21A8" strokeWidth="1.8" />
          <ellipse cx="34" cy="19" rx="9" ry="8" fill="#C084FC" stroke="#6B21A8" strokeWidth="1.8" />
          <ellipse cx="16" cy="31" rx="7" ry="6" fill="#F472B6" stroke="#9D174D" strokeWidth="1.8" />
          <ellipse cx="32" cy="31" rx="7" ry="6" fill="#F472B6" stroke="#9D174D" strokeWidth="1.8" />
          <rect x="22" y="13" width="4" height="23" rx="2" fill="#334155" />
        </g>
      )}
    </svg>
  );
}

/**
 * Distinct friendly icon badges for the 8 Learning Categories.
 */
export function CategoryArtwork({ category }: { category: CategoryId }) {
  switch (category) {
    case 'mathematics':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="6" y="6" width="24" height="24" rx="8" fill="#FBBF24" />
          <rect x="34" y="6" width="24" height="24" rx="8" fill="#38BDF8" />
          <rect x="6" y="34" width="24" height="24" rx="8" fill="#34D399" />
          <rect x="34" y="34" width="24" height="24" rx="8" fill="#FB7185" />
          <text x="18" y="23" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="800">1</text>
          <text x="46" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">+</text>
          <text x="18" y="51" textAnchor="middle" fill="#064E3B" fontSize="15" fontWeight="800">2</text>
          <text x="46" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">3</text>
        </svg>
      );
    case 'english':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="8" y="10" width="48" height="44" rx="12" fill="#38BDF8" />
          <text x="32" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800">ABC</text>
        </svg>
      );
    case 'hindi':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="8" y="10" width="48" height="44" rx="12" fill="#FB923C" />
          <text x="32" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="700">अ आ</text>
        </svg>
      );
    case 'assamese':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="8" y="10" width="48" height="44" rx="12" fill="#34D399" />
          <text x="32" y="41" textAnchor="middle" fill="#064E3B" fontSize="26" fontWeight="700">অ আ</text>
        </svg>
      );
    case 'bengali':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="8" y="10" width="48" height="44" rx="12" fill="#F59E0B" />
          <text x="32" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800">অ আ</text>
        </svg>
      );
    case 'brain-games':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <circle cx="22" cy="24" r="14" fill="#A78BFA" />
          <polygon points="44,12 58,36 30,36" fill="#FBBF24" />
          <rect x="18" y="38" width="28" height="16" rx="6" fill="#60A5FA" />
        </svg>
      );
    case 'general-knowledge':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#60A5FA" />
          <path d="M18 24 Q28 16 36 26 T50 28 Q46 44 34 44 T18 36 Z" fill="#4ADE80" />
          <circle cx="44" cy="18" r="5" fill="#FDE047" />
        </svg>
      );
    case 'science':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#CCFBF1" />
          <path d="M32 48 V24" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 34 C18 34 16 20 28 20 C31 20 32 26 32 34 Z" fill="#34D399" />
          <path d="M32 28 C46 28 48 14 36 14 C33 14 32 20 32 28 Z" fill="#10B981" />
          <circle cx="22" cy="14" r="5" fill="#FBBF24" />
        </svg>
      );
    case 'drawing':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <path d="M12 42 C10 24 24 12 42 14 C54 16 56 32 46 38 C40 42 42 50 32 52 C20 54 14 48 12 42 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="24" cy="26" r="4.5" fill="#EF4444" />
          <circle cx="36" cy="22" r="4.5" fill="#3B82F6" />
          <circle cx="44" cy="32" r="4.5" fill="#22C55E" />
          <circle cx="26" cy="38" r="4.5" fill="#A855F7" />
        </svg>
      );
    case 'shapes-patterns':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <circle cx="20" cy="22" r="12" fill="#FB7185" />
          <rect x="34" y="10" width="22" height="22" rx="5" fill="#38BDF8" />
          <polygon points="32,34 54,56 10,56" fill="#FACC15" />
        </svg>
      );
    case 'puzzles':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
          <rect x="10" y="10" width="20" height="20" rx="5" fill="#34D399" />
          <rect x="34" y="10" width="20" height="20" rx="5" fill="#FBBF24" />
          <rect x="10" y="34" width="20" height="20" rx="5" fill="#60A5FA" />
          <rect x="34" y="34" width="20" height="20" rx="5" fill="#F472B6" />
          <circle cx="32" cy="20" r="5" fill="#34D399" />
          <circle cx="20" cy="32" r="5" fill="#60A5FA" />
        </svg>
      );
  }
}
