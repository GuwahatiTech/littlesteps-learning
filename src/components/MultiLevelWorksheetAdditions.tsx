import React from 'react';
import { Language, tText, WorksheetId, WorksheetLevel } from '../types/learning';
import {
  getLevelBonusTask,
  WORKSHEET_LEVEL_META,
  type WorksheetCatalogItem,
} from '../data/worksheetsCatalog';

export const NEW_MULTILEVEL_WORKSHEET_IDS: WorksheetId[] = [
  'multiplication-arrays-sheet',
  'fractions-money-sheet',
  'reading-grammar-sheet',
  'trilingual-sentences-sheet',
  'logic-coding-grid-sheet',
  'water-cycle-ecosystems-sheet',
];

export function isNewMultiLevelWorksheet(id: WorksheetId): boolean {
  return NEW_MULTILEVEL_WORKSHEET_IDS.includes(id);
}

export function MultiLevelWorksheetBody({
  id,
  language,
  level,
}: {
  id: WorksheetId;
  language: Language;
  level: WorksheetLevel;
}) {
  if (id === 'multiplication-arrays-sheet') {
    const arrays =
      level === 'starter'
        ? [
            { rows: 2, cols: 3, emoji: '🍎', label: '2 × 3 =' },
            { rows: 2, cols: 4, emoji: '⭐', label: '2 × 4 =' },
            { rows: 3, cols: 2, emoji: '🌼', label: '3 × 2 =' },
            { rows: 2, cols: 5, emoji: '🦋', label: '2 × 5 =' },
          ]
        : level === 'builder'
        ? [
            { rows: 3, cols: 4, emoji: '🍎', label: '3 × 4 =' },
            { rows: 4, cols: 3, emoji: '⭐', label: '4 × 3 =' },
            { rows: 3, cols: 5, emoji: '🌼', label: '3 × 5 =' },
            { rows: 4, cols: 4, emoji: '🦋', label: '4 × 4 =' },
          ]
        : [
            { rows: 4, cols: 6, emoji: '🍎', label: '4 × 6 =' },
            { rows: 5, cols: 5, emoji: '⭐', label: '5 × 5 =' },
            { rows: 3, cols: 7, emoji: '🌼', label: '3 × 7 =' },
            { rows: 6, cols: 4, emoji: '🦋', label: '6 × 4 =' },
          ];

    const tableRows =
      level === 'starter'
        ? ['2 × 1 = ___', '2 × 2 = ___', '2 × 3 = ___', '2 × 4 = ___', '2 × 5 = ___', '5 × 2 = ___']
        : level === 'builder'
        ? ['3 × 3 = ___', '4 × 5 = ___', '5 × 4 = ___', '2 × 8 = ___', '10 × 6 = ___', '3 × 6 = ___']
        : ['6 × 4 = ___', '7 × 5 = ___', '8 × 3 = ___', '9 × 4 = ___', '6 × 7 = ___', '12 × 3 = ___'];

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {arrays.map((arr) => (
            <div
              key={arr.label}
              className="rounded-xl border border-slate-300 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1">
                {Array.from({ length: arr.rows }).map((_, r) => (
                  <div key={r} className="flex items-center gap-1.5 text-lg">
                    {Array.from({ length: arr.cols }).map((__, c) => (
                      <span key={c}>{arr.emoji}</span>
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                <span className="font-display text-lg font-extrabold text-slate-900">
                  {arr.label}
                </span>
                <span className="w-16 h-10 rounded-lg border-2 border-slate-400 inline-block" />
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-slate-300 p-4">
          <p className="font-display font-bold text-slate-900 mb-3">
            {language === 'hi'
              ? 'पहाड़ा अभ्यास (खाली स्थान भरें)'
              : language === 'as'
              ? 'নেওতা অনুশীলন (খালী ঠাই পূৰণ কৰক)'
              : language === 'bn'
              ? 'নামতা অনুশীলন (শূন্যস্থান পূরণ করো)'
              : 'Quick Multiplication Tables (Fill the blanks)'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-base font-bold text-slate-800">
            {tableRows.map((row) => (
              <div key={row} className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
                {row}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (id === 'fractions-money-sheet') {
    const fractions = [
      { label: '1/2', parts: 2, prompt: { en: 'Shade 1 of 2 parts', hi: '2 में से 1 भाग रंगें', as: '২ ভাগৰ ১ ভাগ ৰং দিয়ক', bn: '২ ভাগের ১ ভাগ রঙ করো' } },
      { label: '1/4', parts: 4, prompt: { en: 'Shade 1 of 4 parts', hi: '4 में से 1 भाग रंगें', as: '৪ ভাগৰ ১ ভাগ ৰং দিয়ক', bn: '৪ ভাগের ১ ভাগ রঙ করো' } },
      { label: '3/4', parts: 4, prompt: { en: 'Shade 3 of 4 parts', hi: '4 में से 3 भाग रंगें', as: '৪ ভাগৰ ৩ ভাগ ৰং দিয়ক', bn: '৪ ভাগের ৩ ভাগ রঙ করো' } },
      { label: '2/3', parts: 3, prompt: { en: 'Shade 2 of 3 parts', hi: '3 में से 2 भाग रंगें', as: '৩ ভাগৰ ২ ভাগ ৰং দিয়ক', bn: '৩ ভাগের ২ ভাগ রঙ করো' } },
    ];

    const coinSums =
      level === 'starter'
        ? ['₹5 + ₹5 = ₹ ____', '₹10 + ₹2 = ₹ ____', '₹5 + ₹2 + ₹1 = ₹ ____']
        : level === 'builder'
        ? ['₹20 + ₹10 + ₹5 = ₹ ____', '₹50 − ₹20 = ₹ ____', '₹10 + ₹10 + ₹5 + ₹2 = ₹ ____']
        : ['₹100 − ₹35 = ₹ ____', '₹50 + ₹25 + ₹15 = ₹ ____', '3 books × ₹20 = ₹ ____'];

    return (
      <div className="space-y-6">
        <div>
          <p className="font-display font-bold text-slate-900 mb-3">
            {language === 'hi'
              ? 'भाग 1: भिन्न के अनुसार खाने में रंग भरें'
              : language === 'as'
              ? 'অংশ ১: ভগ্নাংশ অনুসৰি খণ্ডবোৰত ৰং দিয়ক'
              : language === 'bn'
              ? 'অংশ ১: ভগ্নাংশ অনুযায়ী ঘরে রঙ ভরো'
              : 'Part 1: Shade the Fraction Bars'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fractions.map((f) => (
              <div key={f.label} className="rounded-xl border border-slate-300 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display text-xl font-extrabold text-slate-900">{f.label}</span>
                  <span className="text-xs font-semibold text-slate-600">{tText(f.prompt, language)}</span>
                </div>
                <div
                  className="grid gap-1 h-12"
                  style={{ gridTemplateColumns: `repeat(${f.parts}, minmax(0, 1fr))` }}
                >
                  {Array.from({ length: f.parts }).map((_, idx) => (
                    <div key={idx} className="border-2 border-slate-500 rounded-md bg-white" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-300 p-4">
          <p className="font-display font-bold text-slate-900 mb-3">
            {language === 'hi'
              ? 'भाग 2: रुपये और सिक्के गिनें (₹)'
              : language === 'as'
              ? 'অংশ ২: টকা আৰু মুদ্ৰা গণনা কৰক (₹)'
              : language === 'bn'
              ? 'অংশ ২: টাকা ও পয়সা গোনো (₹)'
              : 'Part 2: Count Indian Rupees (₹)'}
          </p>
          <div className="space-y-3">
            {coinSums.map((sum) => (
              <div
                key={sum}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 font-mono text-base font-bold text-slate-800"
              >
                <span>🪙 {sum}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (id === 'reading-grammar-sheet') {
    const passage =
      language === 'hi'
        ? 'मीरा सुबह बगीचे में गई। उसने एक चमकदार पीली तितली को लाल फूल पर बैठे देखा। वह धीरे-धीरे पास गई और मुस्कुराकर उसे देखती रही।'
        : language === 'as'
        ? 'মীৰা পুৱা বাগিচালৈ গ’ল। তাই এটা উজ্জ্বল হালধীয়া পখিলা ৰঙা ফুলত বহি থকা দেখিলে। তাই লাহে লাহে ওচৰ চাপি হাঁহি হাঁহি পখিলাটোলৈ চাই থাকিল।'
        : language === 'bn'
        ? 'মীরা সকালে বাগানে গেল। সে একটি উজ্জ্বল হলুদ প্রজাপতিকে লাল জবা ফুলের ওপর বসে থাকতে দেখল। মীরা মিষ্টি হেসে খাতায় প্রজাপতিটির সুন্দর ছবি আঁকল।'
        : 'Mira walked into the sunny garden in the morning. She saw a bright yellow butterfly resting on a red hibiscus flower. Mira smiled softly and drew a neat picture of it in her notebook.';

    const questions =
      language === 'hi'
        ? [
            '1. मीरा सुबह कहाँ गई? ________________________________',
            '2. तितली किस रंग के फूल पर बैठी थी? __________________',
            '3. गद्यांश से 2 संज्ञा (नाम) और 2 क्रिया लिखें: _______________',
          ]
        : language === 'as'
        ? [
            '১. মীৰা পুৱা ক’লৈ গৈছিল? _____________________________',
            '২. পখিলাটো কি ৰঙৰ ফুলত বহি আছিল? ___________________',
            '৩. পাঠৰ পৰা ২টা বিশেষ্য আৰু ২টা ক্ৰিয়া লিখা: ____________',
          ]
        : language === 'bn'
        ? [
            '১. মীরা সকালে কোথায় গিয়েছিল? ___________________________',
            '২. প্রজাপতিটির রঙ কী ছিল? _______________________________',
            '৩. গল্প থেকে ২টি বিশেষ্য (Noun) ও ২টি ক্রিয়া (Verb) লেখো: ______',
          ]
        : [
            '1. Where did Mira walk in the morning? ___________________________',
            '2. What colour was the butterfly? ________________________________',
            '3. Write 2 Nouns and 2 Verbs from the story: _____________________',
          ];

    const grammarWords = ['Garden', 'Jump', 'Happy', 'Butterfly', 'Draw', 'Yellow', 'Notebook', 'Smile'];

    return (
      <div className="space-y-6">
        <div className="rounded-xl border-2 border-slate-300 bg-amber-50/40 p-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
            {language === 'hi' ? 'कहानी पढ़ें' : language === 'as' ? 'গল্পটো পঢ়ক' : language === 'bn' ? 'ছোট্ট গল্প পড়ো' : 'Short Story Passage'}
          </p>
          <p className="text-base leading-relaxed text-slate-900 font-medium">{passage}</p>
        </div>

        <div className="space-y-4">
          {questions.map((q) => (
            <p key={q} className="text-sm sm:text-base font-semibold text-slate-800 leading-8">
              {q}
            </p>
          ))}
        </div>

        <div className="rounded-xl border border-slate-300 p-4">
          <p className="font-display font-bold text-slate-900 mb-2">
            {language === 'hi'
              ? 'व्याकरण छाँटें: संज्ञा (Noun) · क्रिया (Verb) · विशेषण (Adjective)'
              : language === 'as'
              ? 'ব্যাকৰণ বাছনি: বিশেষ্য (Noun) · ক্ৰিয়া (Verb) · বিশেষণ (Adjective)'
              : language === 'bn'
              ? 'ব্যাকরণ বাছাই: বিশেষ্য (Noun) · ক্রিয়া (Verb) · বিশেষণ (Adjective)'
              : 'Grammar Sort: Place each word into the right box'}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {grammarWords.map((w) => (
              <span
                key={w}
                className="px-2.5 py-1 rounded-lg border border-slate-300 bg-slate-50 text-xs font-bold text-slate-800"
              >
                {w}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {['Nouns (Name)', 'Verbs (Action)', 'Adjectives (Describe)'].map((col) => (
              <div key={col} className="rounded-lg border border-slate-300 p-2.5 min-h-[84px]">
                <p className="text-xs font-extrabold text-slate-700 border-b border-slate-200 pb-1 mb-2">
                  {col}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (id === 'trilingual-sentences-sheet') {
    const rows = [
      {
        emoji: '☀️',
        en: 'The bright sun shines in the sky.',
        hi: 'चमकदार सूरज आसमान में चमकता है।',
        as: 'উজ্জ্বল বেলি আকাশত জিলিকি আছে।',
        bn: 'উজ্জ্বল সূর্য আকাশে আলো ছড়ায়।',
      },
      {
        emoji: '🐘',
        en: 'A gentle elephant drinks cool water.',
        hi: 'प्यारा हाथी ठंडा पानी पीता है।',
        as: 'মৰমলগা হাতীটোৱে ঠাণ্ডা পানী খায়।',
        bn: 'মিষ্টি হাতিটি ঠান্ডা জল খাচ্ছে।',
      },
      {
        emoji: '🌸',
        en: 'Red and pink flowers bloom in spring.',
        hi: 'वसंत में लाल और गुलाबी फूल खिलते हैं।',
        as: 'বসন্তত ৰঙা আৰু গুলপীয়া ফুল ফুলে।',
        bn: 'বসন্তে লাল ও গোলাপি ফুল ফোটে।',
      },
      {
        emoji: '📚',
        en: 'We read happy storybooks every day.',
        hi: 'हम हर दिन मज़ेदार कहानियाँ पढ़ते हैं।',
        as: 'আমি প্ৰতিদিনে ধুনীয়া সাধু কিতাপ পঢ়োঁ।',
        bn: 'আমরা প্রতিদিন মজার গল্পের বই পড়ি।',
      },
    ];

    return (
      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.en} className="rounded-xl border border-slate-300 p-3.5 space-y-2">
            <div className="flex items-start gap-2.5">
              <span className="text-2xl">{row.emoji}</span>
              <div className="text-sm space-y-0.5 text-slate-800">
                <p className="font-bold">EN: {row.en}</p>
                <p className="font-semibold text-slate-700">हिन्दी: {row.hi}</p>
                <p className="font-semibold text-slate-700">অসমীয়া: {row.as}</p>
                <p className="font-semibold text-slate-700">বাংলা: {row.bn}</p>
              </div>
            </div>
            <div className="pt-2 space-y-3">
              <div className="border-b border-dashed border-slate-400 h-5" />
              <div className="border-b border-dashed border-slate-400 h-5" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'logic-coding-grid-sheet') {
    const grid = [
      ['🦉', '', '', '🪨', ''],
      ['', '🪨', '', '', ''],
      ['', '', '🌸', '🪨', ''],
      ['🪨', '', '', '', ''],
      ['', '', '🪨', '', '🏡'],
    ];

    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-slate-300 p-4">
          <p className="font-display font-bold text-slate-900 mb-1">
            {language === 'hi'
              ? 'भाग 1: तीर कोडिंग ग्रिड (🦉 से 🏡 तक पहुँचें, 🪨 चट्टानों से बचें)'
              : language === 'as'
              ? 'অংশ ১: কাঁড় কোডিং গ্ৰিড (🦉-ৰ পৰা 🏡-লৈ বাট লিখক, 🪨 শিল এৰি চলক)'
              : language === 'bn'
              ? 'অংশ ১: তীর চিহ্ন কোডিং গ্রিড (🦉 থেকে 🏡-এ যাও, 🪨 পাথর এড়িয়ে চলো)'
              : 'Part 1: Arrow Coding Grid (Guide 🦉 to 🏡, avoid 🪨 rocks)'}
          </p>
          <p className="text-xs text-slate-600 mb-4">
            Use arrows: ↑ Up · ↓ Down · ← Left · → Right
          </p>
          <div className="grid grid-cols-5 gap-1.5 max-w-xs mx-auto mb-5">
            {grid.flat().map((cell, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-lg border-2 border-slate-400 flex items-center justify-center text-xl bg-white"
              >
                {cell}
              </div>
            ))}
          </div>
          <p className="text-xs font-bold text-slate-700 mb-2">
            Write your step-by-step arrow code in the boxes:
          </p>
          <div className="grid grid-cols-8 gap-1.5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-10 rounded-lg border-2 border-slate-400 text-[10px] text-slate-400 p-1">
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-300 p-4 space-y-2.5">
          <p className="font-display font-bold text-slate-900">
            {language === 'hi'
              ? 'भाग 2: तर्क पहेलियाँ'
              : language === 'as'
              ? 'অংশ ২: যুক্তি সাঁথৰ'
              : language === 'bn'
              ? 'অংশ ২: যুক্তির ধাঁধা'
              : 'Part 2: Mini Logic Riddles'}
          </p>
          <p className="text-sm text-slate-800">
            1. 2, 4, 8, 16, _____ (Rule: double each number)
          </p>
          <p className="text-sm text-slate-800">
            2. If 🍎 + 🍎 = 10 and 🍎 + 🍌 = 8, then 🍌 = _____
          </p>
          <p className="text-sm text-slate-800">
            3. A bus has 12 children. 4 get off and 3 climb on. Now there are _____ children.
          </p>
        </div>
      </div>
    );
  }

  // water-cycle-ecosystems-sheet
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-300 p-4">
        <p className="font-display font-bold text-slate-900 mb-2">
          {language === 'hi'
            ? 'भाग 1: जल चक्र (Water Cycle) के 4 चरण लिखें'
            : language === 'as'
            ? 'অংশ ১: জলচক্ৰৰ (Water Cycle) ৪টা স্তৰ পূৰণ কৰক'
            : language === 'bn'
            ? 'অংশ ১: জলচক্রের (Water Cycle) ৪টি ধাপ লেখো'
            : 'Part 1: Label the 4 Stages of the Water Cycle'}
        </p>
        <p className="text-xs font-semibold text-slate-600 mb-4">
          Word Bank: Evaporation · Condensation · Precipitation (Rain) · Collection
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {[
            { icon: '☀️💧⬆️', clue: '1. Sun warms river water' },
            { icon: '☁️💨', clue: '2. Vapour cools into clouds' },
            { icon: '🌧️⬇️', clue: '3. Rain falls to Earth' },
            { icon: '🌊🏞️', clue: '4. Water gathers in rivers' },
          ].map((stage) => (
            <div key={stage.clue} className="rounded-xl border border-slate-300 p-3 space-y-2">
              <div className="text-2xl">{stage.icon}</div>
              <p className="text-xs font-semibold text-slate-700">{stage.clue}</p>
              <div className="border-b-2 border-slate-400 h-6" />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-300 p-4 space-y-3">
        <p className="font-display font-bold text-slate-900">
          {language === 'hi'
            ? 'भाग 2: खाद्य श्रृंखला (Food Chain) पूरा करें'
            : language === 'as'
            ? 'অংশ ২: খাদ্য-শৃংখল (Food Chain) সম্পূৰ্ণ কৰক'
            : language === 'bn'
            ? 'অংশ ২: খাদ্যশৃঙ্খল (Food Chain) সম্পূর্ণ করো'
            : 'Part 2: Complete the Nature Food Chains'}
        </p>
        <p className="text-sm font-semibold text-slate-800">
          {language === 'hi'
            ? '1. ☀️ सूरज → 🌿 घास → 🐇 खरगोश → ____________ (लोमड़ी / पत्थर)'
            : language === 'as'
            ? '১. ☀️ বেলি → 🌿 ঘাঁহ → 🐇 খৰগোচ → ____________ (শিয়াল / শিল)'
            : language === 'bn'
            ? '১. ☀️ সূর্য → 🌿 ঘাস → 🐇 খরগোশ → ____________ (শিয়াল / পাথর)'
            : '1. ☀️ Sun → 🌿 Grass → 🐇 Rabbit → ____________ (Fox / Stone)'}
        </p>
        <p className="text-sm font-semibold text-slate-800">
          {language === 'hi'
            ? '2. 🌿 तालाब का पौधा → 🐛 कीट → 🐸 मेंढक → ____________ (उल्लू / नाव)'
            : language === 'as'
            ? '২. 🌿 পুখুৰীৰ গছ → 🐛 পোক → 🐸 ভেকুলী → ____________ (ফেঁচা / নাও)'
            : language === 'bn'
            ? '২. 🌿 পুকুরের উদ্ভিদ → 🐛 পোকা → 🐸 ব্যাঙ → ____________ (পেঁচা / নৌকা)'
            : '2. 🌿 Pond Plant → 🐛 Insect → 🐸 Frog → ____________ (Owl / Boat)'}
        </p>
        <p className="text-sm font-semibold text-slate-800">
          {language === 'hi'
            ? '3. आपका परिवार रोज़ साफ पानी बचाने के 2 तरीके लिखे:'
            : language === 'as'
            ? '৩. তোমাৰ পৰিয়ালে প্ৰতিদিনে চাফা পানী বচোৱাৰ ২টা উপায় লিখা:'
            : language === 'bn'
            ? '৩. তোমার পরিবার প্রতিদিন পরিষ্কার জল বাঁচানোর ২টি উপায় লেখো:'
            : '3. Name 2 ways your family can save clean water every day:'}
        </p>
        <div className="border-b border-dashed border-slate-400 h-6" />
        <div className="border-b border-dashed border-slate-400 h-6" />
      </div>
    </div>
  );
}

export function MultiLevelWorksheetExtras({
  sheet,
  level,
  language,
  showParentKey,
}: {
  sheet: WorksheetCatalogItem;
  level: WorksheetLevel;
  language: Language;
  showParentKey: boolean;
}) {
  const bonus = getLevelBonusTask(sheet, level, language);
  const levelMeta = WORKSHEET_LEVEL_META[level];

  return (
    <div className="mt-7 space-y-4">
      {/* Level-adapted bonus task */}
      <div className="rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <p className="font-display text-sm font-extrabold text-slate-900">
            ⭐ {bonus.heading}
          </p>
          <span
            className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold ${levelMeta.badgeClass}`}
          >
            {tText(levelMeta.label, language)}
          </span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{bonus.prompt}</p>
        <div className="mt-3 border-b border-dashed border-slate-400 h-6" />
      </div>

      {/* Optional Parent Skill Checklist & Answer Guide */}
      {showParentKey && (
        <div className="rounded-xl border border-slate-300 bg-slate-50 p-4 text-xs text-slate-700 space-y-2">
          <p className="font-extrabold text-slate-900 uppercase tracking-wide">
            {language === 'hi'
              ? 'अभिभावक मार्गदर्शिका और कौशल जांच'
              : language === 'as'
              ? 'অভিভাৱক সহায়িকা আৰু দক্ষতা তালিকা'
              : language === 'bn'
              ? 'অভিভাবক নির্দেশিকা ও দক্ষতা তালিকা'
              : 'Parent Guide & Skill Checklist'}
          </p>
          <p>
            <strong>
              {language === 'hi' ? 'मुख्य कौशल:' : language === 'as' ? 'মূল দক্ষতা:' : language === 'bn' ? 'মূল দক্ষতা:' : 'Target Skill:'}
            </strong>{' '}
            {bonus.skillGoal}
          </p>
          {sheet.answerHint && (
            <p>
              <strong>
                {language === 'hi' ? 'उत्तर संकेत:' : language === 'as' ? 'উত্তৰৰ ইংগিত:' : language === 'bn' ? 'উত্তরের সংকেত:' : 'Quick Answer Key:'}
              </strong>{' '}
              {tText(sheet.answerHint, language)}
            </p>
          )}
          <div className="flex flex-wrap gap-4 pt-1 font-semibold text-slate-800">
            <span>
              {language === 'hi'
                ? '☐ स्वयं प्रयास किया'
                : language === 'as'
                ? '☐ নিজে চেষ্টা কৰিলে'
                : language === 'bn'
                ? '☐ নিজে চেষ্টা করেছে'
                : '☐ Tried independently'}
            </span>
            <span>
              {language === 'hi'
                ? '☐ निर्देश ज़ोर से पढ़े'
                : language === 'as'
                ? '☐ নিৰ্দেশনা ডাঙৰকৈ পঢ়িলে'
                : language === 'bn'
                ? '☐ নির্দেশনা জোরে পড়েছে'
                : '☐ Read instructions aloud'}
            </span>
            <span>
              {language === 'hi'
                ? '☐ 3 प्रयास सितारे जीते ⭐⭐⭐'
                : language === 'as'
                ? '☐ ৩টা চেষ্টাৰ তৰা পালে ⭐⭐⭐'
                : language === 'bn'
                ? '☐ ৩টি প্রচেষ্টা তারা পেয়েছে ⭐⭐⭐'
                : '☐ Earned 3 effort stars ⭐⭐⭐'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
