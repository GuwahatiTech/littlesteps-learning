import {
  CategoryId,
  ExistingGameId,
  ExistingWorksheetId,
  Language,
} from '../types/learning';

export interface TranslationContent {
  brandName: string;
  tagline: string;
  languageName: string;
  languageShort: string;
  nav: {
    home: string;
    games: string;
    worksheets: string;
    parents: string;
    about: string;
    startLearning: string;
    openMenu: string;
    closeMenu: string;
    selectLanguage: string;
  };
  hero: {
    kicker: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    metaAges: string;
    metaLanguages: string;
    metaSafety: string;
  };
  sections: {
    subjectsTitle: string;
    subjectsSubtitle: string;
    popularGamesTitle: string;
    popularGamesSubtitle: string;
    viewAllGames: string;
    worksheetsTitle: string;
    worksheetsSubtitle: string;
    viewAllWorksheets: string;
    dailyChallengeTitle: string;
    dailyChallengeSubtitle: string;
    whyParentsTitle: string;
    whyParentsSubtitle: string;
    parentZonePreviewTitle: string;
    parentZonePreviewSubtitle: string;
    visitParentZone: string;
    newsletterTitle: string;
    newsletterSubtitle: string;
  };
  categories: Record<
    CategoryId,
    {
      title: string;
      description: string;
      ageRange: string;
      actionLabel: string;
    }
  >;
  games: Record<
    ExistingGameId,
    {
      title: string;
      shortDesc: string;
      instruction: string;
      ageRange: string;
      categoryLabel: string;
    }
  >;
  gameUi: {
    allSubjects: string;
    playNow: string;
    backToGames: string;
    scoreLabel: string;
    questionLabel: string;
    bestScoreLabel: string;
    playAgain: string;
    chooseAnother: string;
    correctFeedback: string;
    tryAgainFeedback: string;
    wellDoneTitle: string;
    wellDoneSubtitle: string;
    movesLabel: string;
    matchesLabel: string;
    difficultyEasy: string;
    difficultyChallenge: string;
    scriptEnglish: string;
    scriptHindi: string;
    scriptAssamese: string;
    clearCanvas: string;
    brushSmall: string;
    brushMedium: string;
    brushBig: string;
    stampStar: string;
    stampHeart: string;
    stampSun: string;
    pickPicturePrompt: string;
    pickWordPrompt: string;
    matchedAllLabel: string;
    nextQuestion: string;
    freeLabel: string;
  };
  worksheets: Record<
    ExistingWorksheetId,
    {
      title: string;
      description: string;
      ageRange: string;
      subject: string;
      sheetInstruction: string;
    }
  >;
  worksheetUi: {
    previewAndPrint: string;
    printWorksheet: string;
    backToLibrary: string;
    filterAll: string;
    filterMath: string;
    filterLanguage: string;
    filterShapes: string;
    freeLibraryHeading: string;
    futurePacksHeading: string;
    futurePacksDesc: string;
    comingSoonNote: string;
    dateLine: string;
    printHint: string;
    futurePacks: { title: string; detail: string; age: string }[];
  };
  dailyChallenge: {
    questionProgress: string;
    completedTitle: string;
    completedBody: string;
    replayChallenge: string;
    nextStep: string;
    correctBadge: string;
    gentleRetry: string;
  };
  whyParents: {
    title: string;
    description: string;
  }[];
  parentZone: {
    heroTitle: string;
    heroDesc: string;
    ageGuidanceTitle: string;
    ageTabs: {
      id: '4-5' | '5-6' | '6-8';
      label: string;
      focusTitle: string;
      skills: string[];
      homeTip: string;
    }[];
    activitiesTitle: string;
    activities: { title: string; detail: string }[];
    worksheetsInfoTitle: string;
    worksheetsInfoBody: string;
    screenTimeTitle: string;
    screenTimePoints: string[];
    safetyTitle: string;
    safetyPoints: string[];
    plansTitle: string;
    plansSubtitle: string;
    freePlanTitle: string;
    freePlanBadge: string;
    freePlanItems: string[];
    premiumPlanTitle: string;
    premiumPlanBadge: string;
    premiumPlanItems: string[];
    premiumNotice: string;
  };
  newsletter: {
    emailLabel: string;
    emailPlaceholder: string;
    submitButton: string;
    privacyNote: string;
    invalidError: string;
    successTitle: string;
    successBody: string;
    resetButton: string;
  };
  footer: {
    summary: string;
    exploreHeading: string;
    infoHeading: string;
    languagesHeading: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
    safetyStatement: string;
    copyright: string;
  };
  infoPages: {
    aboutTitle: string;
    aboutLead: string;
    aboutSections: { heading: string; body: string }[];
    contactTitle: string;
    contactLead: string;
    contactNote: string;
    contactForm: {
      roleLabel: string;
      roleParent: string;
      roleTeacher: string;
      roleOther: string;
      emailLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      sendButton: string;
      validationError: string;
      sentTitle: string;
      sentBody: string;
      sendAnother: string;
    };
    privacyTitle: string;
    privacyLead: string;
    privacySections: { heading: string; body: string }[];
    termsTitle: string;
    termsLead: string;
    termsSections: { heading: string; body: string }[];
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    brandName: 'LittleSteps Learning',
    tagline: 'Learn. Play. Grow.',
    languageName: 'English',
    languageShort: 'EN',
    nav: {
      home: 'Home',
      games: 'Games',
      worksheets: 'Worksheets',
      parents: 'Parent Zone',
      about: 'About',
      startLearning: 'Start Learning',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      selectLanguage: 'Select language',
    },
    hero: {
      kicker: 'Ages 4–8 · English, Hindi & Assamese',
      headline: 'Learn. Play. Grow.',
      description:
        'A calm, colourful learning playground with interactive starter games and printable worksheets built for young minds and trusted by parents.',
      primaryCta: 'Start Learning',
      secondaryCta: 'Explore Worksheets',
      metaAges: 'Ages 4 to 8',
      metaLanguages: '3 Languages',
      metaSafety: 'Ad-Free & Private',
    },
    sections: {
      subjectsTitle: 'Explore Subjects',
      subjectsSubtitle: 'Pick a subject to jump straight into playful practice.',
      popularGamesTitle: 'Popular Learning Games',
      popularGamesSubtitle: 'Tap, count, match, and discover with instant friendly feedback.',
      viewAllGames: 'See All Games',
      worksheetsTitle: 'Featured Worksheets',
      worksheetsSubtitle: 'Print crisp, pencil-ready activity sheets for hands-on learning away from screens.',
      viewAllWorksheets: 'Open Worksheet Library',
      dailyChallengeTitle: 'Daily Learning Challenge',
      dailyChallengeSubtitle: 'Three quick, joyful questions refreshed every day.',
      whyParentsTitle: 'Why Parents Choose LittleSteps',
      whyParentsSubtitle: 'Designed with simplicity, child privacy, and joyful curiosity at the centre.',
      parentZonePreviewTitle: 'Parent Zone',
      parentZonePreviewSubtitle:
        'Age-wise guidance, gentle screen-time ideas, and offline activity tips to support your child at home.',
      visitParentZone: 'Visit Parent Zone',
      newsletterTitle: 'Parent Activity Notes',
      newsletterSubtitle:
        'Get occasional ideas for printable worksheets and playful home learning. For parents and guardians only.',
    },
    categories: {
      mathematics: {
        title: 'Mathematics',
        description: 'Count cheerful objects, recognise numbers, and practise gentle addition and subtraction.',
        ageRange: 'Ages 4–8',
        actionLabel: 'Play Math',
      },
      english: {
        title: 'English',
        description: 'Discover letters from A to Z, match everyday pictures, and build early vocabulary.',
        ageRange: 'Ages 4–7',
        actionLabel: 'Play English',
      },
      hindi: {
        title: 'Hindi',
        description: 'Recognise Hindi vowels and consonants and pair friendly picture words.',
        ageRange: 'Ages 4–8',
        actionLabel: 'Play Hindi',
      },
      assamese: {
        title: 'Assamese',
        description: 'Explore Assamese letters and familiar words with playful visual cards.',
        ageRange: 'Ages 4–8',
        actionLabel: 'Play Assamese',
      },
      'brain-games': {
        title: 'Brain Games',
        description: 'Strengthen focus and visual recall with animal memory flips and shape puzzles.',
        ageRange: 'Ages 4–8',
        actionLabel: 'Play Brain Games',
      },
      'general-knowledge': {
        title: 'General Knowledge',
        description: 'Explore animals, seasons, helpers, and everyday wonders in simple quizzes.',
        ageRange: 'Ages 5–8',
        actionLabel: 'Play GK Quiz',
      },
      science: {
        title: 'Science for Kids',
        description: 'Learn how plants grow, what animals eat, and how our five senses work.',
        ageRange: 'Ages 5–8',
        actionLabel: 'Explore Science',
      },
      drawing: {
        title: 'Drawing & Creativity',
        description: 'Colour freely on a pastel sketch pad with big crayons and cheerful stamps.',
        ageRange: 'Ages 4–8',
        actionLabel: 'Open Sketch Pad',
      },
      'shapes-patterns': {
        title: 'Shapes, Colours & Patterns',
        description: 'Explore shapes, rainbow colours, sizes, directions, and pattern trains.',
        ageRange: 'Ages 4–7',
        actionLabel: 'Explore Visuals',
      },
      puzzles: {
        title: 'Puzzles & Problem-Solving',
        description: 'Solve 4–25 piece jigsaws, garden mazes, picture Sudoku, and gentle logic clues.',
        ageRange: 'Ages 4–8',
        actionLabel: 'Open Puzzles',
      },
    },
    games: {
      'number-recognition': {
        title: 'Number Recognition',
        shortDesc: 'Count the friendly objects and tap the matching number.',
        instruction: 'Count each picture carefully, then tap the matching number below.',
        ageRange: 'Ages 4–6',
        categoryLabel: 'Mathematics',
      },
      'math-quiz': {
        title: 'Addition & Subtraction',
        shortDesc: 'Solve picture-assisted sums with gentle or challenge levels.',
        instruction: 'Look at the helper dots and choose the right answer.',
        ageRange: 'Ages 5–8',
        categoryLabel: 'Mathematics',
      },
      'alphabet-recognition': {
        title: 'Alphabet Recognition',
        shortDesc: 'Spot letters in English, Hindi, or Assamese with picture clues.',
        instruction: 'Find the matching letter for the picture and word shown.',
        ageRange: 'Ages 4–7',
        categoryLabel: 'Languages',
      },
      'word-matching': {
        title: 'Word Matching',
        shortDesc: 'Pair everyday illustrations with their matching words.',
        instruction: 'Tap a picture card first, then tap its matching word card.',
        ageRange: 'Ages 5–8',
        categoryLabel: 'Languages',
      },
      'memory-cards': {
        title: 'Animal Memory Flip',
        shortDesc: 'Flip two cards at a time to match adorable animal pairs.',
        instruction: 'Turn over two cards to find matching animal friends.',
        ageRange: 'Ages 4–8',
        categoryLabel: 'Brain Games',
      },
      'shape-identification': {
        title: 'Shape Explorer',
        shortDesc: 'Identify circles, triangles, stars, squares, and more.',
        instruction: 'Look closely at the shape and tap its correct name.',
        ageRange: 'Ages 4–6',
        categoryLabel: 'Brain Games',
      },
      'colour-recognition': {
        title: 'Colour Rainbow',
        shortDesc: 'Match vibrant colours with everyday fruits and nature clues.',
        instruction: 'Look at the colour card and clue, then pick the matching colour name.',
        ageRange: 'Ages 4–6',
        categoryLabel: 'Creativity',
      },
      'general-knowledge': {
        title: 'Nature & World Quiz',
        shortDesc: 'Answer fun general knowledge and kids science questions.',
        instruction: 'Read or listen with a grown-up, then choose the best answer.',
        ageRange: 'Ages 5–8',
        categoryLabel: 'GK & Science',
      },
      'drawing-studio': {
        title: 'Pastel Sketch Pad',
        shortDesc: 'Draw freely with bright crayons and playful shape stamps.',
        instruction: 'Pick a crayon colour or stamp and draw anything you imagine.',
        ageRange: 'Ages 4–8',
        categoryLabel: 'Drawing & Creativity',
      },
    },
    gameUi: {
      allSubjects: 'All Activities',
      playNow: 'Play Now',
      backToGames: 'Back to Games',
      scoreLabel: 'Score',
      questionLabel: 'Question',
      bestScoreLabel: 'Best',
      playAgain: 'Play Again',
      chooseAnother: 'Choose Another Game',
      correctFeedback: 'Wonderful job! That is right.',
      tryAgainFeedback: 'Nice try! Let us look closely and try another choice.',
      wellDoneTitle: 'Hooray! You finished!',
      wellDoneSubtitle: 'Great focus and curiosity today. Want to play one more round?',
      movesLabel: 'Moves',
      matchesLabel: 'Matches',
      difficultyEasy: 'Gentle (Ages 4–6)',
      difficultyChallenge: 'Explorer (Ages 6–8)',
      scriptEnglish: 'English (A–Z)',
      scriptHindi: 'हिन्दी (अ–ज्ञ)',
      scriptAssamese: 'অসমীয়া (অ–হ)',
      clearCanvas: 'Clear Board',
      brushSmall: 'Fine',
      brushMedium: 'Medium',
      brushBig: 'Jumbo',
      stampStar: 'Star Stamp',
      stampHeart: 'Heart Stamp',
      stampSun: 'Sun Stamp',
      pickPicturePrompt: 'Step 1: Tap a picture on the left.',
      pickWordPrompt: 'Step 2: Now tap the matching word on the right.',
      matchedAllLabel: 'Every pair matched!',
      nextQuestion: 'Next Question',
      freeLabel: 'Free',
    },
    worksheets: {
      'number-tracing': {
        title: 'Number Tracing (1 to 10)',
        description: 'Large dotted numbers with guiding rows for confident pencil control.',
        ageRange: 'Ages 4–5',
        subject: 'Mathematics',
        sheetInstruction: 'Trace each dotted number slowly with a pencil, then write one beside it.',
      },
      'alphabet-tracing': {
        title: 'Alphabet Tracing (A to H)',
        description: 'Uppercase and lowercase starter letter guides with friendly picture prompts.',
        ageRange: 'Ages 4–6',
        subject: 'Language',
        sheetInstruction: 'Follow the dotted lines to trace each big and small letter.',
      },
      'counting-objects': {
        title: 'Count & Circle Objects',
        description: 'Count apples, stars, ducks, and leaves and write the total in the box.',
        ageRange: 'Ages 4–6',
        subject: 'Mathematics',
        sheetInstruction: 'Count the pictures in each row and write the number in the empty square.',
      },
      'basic-addition': {
        title: 'Picture Addition Practice',
        description: 'Gentle single-digit sums paired with countable visual groups.',
        ageRange: 'Ages 5–7',
        subject: 'Mathematics',
        sheetInstruction: 'Count both groups together and write the total sum in each box.',
      },
      'shape-matching': {
        title: 'Shape Matching Sheet',
        description: 'Draw a line connecting each geometric shape to its name.',
        ageRange: 'Ages 4–6',
        subject: 'Shapes & Logic',
        sheetInstruction: 'Use a crayon to draw a neat line from each shape on the left to its name on the right.',
      },
      'vocabulary-practice': {
        title: 'Multilingual Word Practice',
        description: 'Match everyday objects with words in English, Hindi, and Assamese.',
        ageRange: 'Ages 5–8',
        subject: 'Language',
        sheetInstruction: 'Read each picture word aloud and trace or copy the word on the line.',
      },
    },
    worksheetUi: {
      previewAndPrint: 'Preview & Print',
      printWorksheet: 'Print Worksheet',
      backToLibrary: 'Back to Worksheets',
      filterAll: 'All Worksheets',
      filterMath: 'Mathematics',
      filterLanguage: 'Languages',
      filterShapes: 'Shapes & Logic',
      freeLibraryHeading: 'Free Starter Worksheets',
      futurePacksHeading: 'Planned Future Activity Packs',
      futurePacksDesc:
        'As LittleSteps Learning grows, we plan to offer optional expanded printable packs alongside our free library.',
      comingSoonNote: 'Preview only — no payment or sign-up required today.',
      dateLine: 'Date: ________________',
      printHint: 'Tip: Select A4 or Letter size and turn off browser headers for the cleanest page.',
      futurePacks: [
        {
          title: 'Complete Hindi & Assamese Tracing Bundle',
          detail: 'Full vowel and consonant stroke-order workbooks for guided handwriting practice.',
          age: 'Ages 4–7',
        },
        {
          title: 'Seasonal Nature & Science Journal',
          detail: 'Weather charts, leaf rubbing prompts, and simple observation pages.',
          age: 'Ages 5–8',
        },
        {
          title: 'Age-Wise Weekly Learning Plans',
          detail: 'Structured 15-minute daily schedules balancing games and paper sheets.',
          age: 'Ages 4–8',
        },
      ],
    },
    dailyChallenge: {
      questionProgress: 'Question',
      completedTitle: 'Today’s Challenge Complete!',
      completedBody: 'Your little explorer solved all three questions today. Come back tomorrow for a fresh set!',
      replayChallenge: 'Try Again',
      nextStep: 'Next',
      correctBadge: 'Correct!',
      gentleRetry: 'Good try — pick another answer!',
    },
    whyParents: [
      {
        title: 'Zero Ads & Zero Child Tracking',
        description:
          'No banner ads, no behavioural tracking, and no request for your child’s name, photo, or location.',
      },
      {
        title: 'English, Hindi & Assamese Together',
        description:
          'Switch languages with one tap so children build comfort in both school and home languages.',
      },
      {
        title: 'Balanced Screen & Paper Play',
        description:
          'Pair short interactive games with crisp printable worksheets for pencils, crayons, and table time.',
      },
      {
        title: 'Crafted for Small Hands',
        description:
          'Large tap targets, calm pastel colours, and clear feedback that encourages trying again without stress.',
      },
    ],
    parentZone: {
      heroTitle: 'Parent Zone',
      heroDesc:
        'Practical guidance for parents and caregivers supporting early learners aged 4 to 8 — combining gentle screen play with hands-on home discovery.',
      ageGuidanceTitle: 'Age-Wise Learning Guidance',
      ageTabs: [
        {
          id: '4-5',
          label: 'Ages 4–5',
          focusTitle: 'Playful Foundations & Recognition',
          skills: [
            'Recognising numbers 1–10 and counting everyday objects like spoons or blocks.',
            'Identifying basic shapes (circle, square, triangle) and primary colours around the home.',
            'Practising large crayon strokes using Number Tracing and Shape Matching sheets.',
          ],
          homeTip: 'Keep sessions short (10–15 minutes) and celebrate effort rather than speed.',
        },
        {
          id: '5-6',
          label: 'Ages 5–6',
          focusTitle: 'Early Letters, Words & Simple Sums',
          skills: [
            'Matching letters to familiar picture sounds across English, Hindi, or Assamese.',
            'Combining two small groups of objects to understand gentle addition.',
            'Building concentration through 6-pair animal memory matching games.',
          ],
          homeTip: 'Ask your child to say the word aloud in two languages after every match.',
        },
        {
          id: '6-8',
          label: 'Ages 6–8',
          focusTitle: 'Curious Thinkers & Confident Readers',
          skills: [
            'Solving Explorer-level addition and subtraction up to 20.',
            'Exploring general knowledge and early science topics like plants, animals, and seasons.',
            'Writing short vocabulary words independently on printed practice sheets.',
          ],
          homeTip: 'Connect quiz questions to real life — check the sky, plants, or kitchen fruits together.',
        },
      ],
      activitiesTitle: 'Simple Offline Learning Ideas',
      activities: [
        {
          title: 'Kitchen Counting Basket',
          detail: 'Ask your child to count 4 lemons or 6 spoons while setting the table.',
        },
        {
          title: 'Shape Walk Around the Room',
          detail: 'Spot rectangles on doors, circles on plates, and triangles on folded napkins.',
        },
        {
          title: 'Three-Language Story Pointing',
          detail: 'Point to pictures in any storybook and name the object in English, Hindi, and Assamese.',
        },
        {
          title: 'Colour Sorting Tray',
          detail: 'Group safe household toys or blocks by colour and count which group has the most.',
        },
      ],
      worksheetsInfoTitle: 'Using Printable Worksheets at Home',
      worksheetsInfoBody:
        'Every worksheet in our library formats automatically for clean A4 or Letter printing with minimal background ink. Slip printed tracing sheets inside a clear plastic folder with a whiteboard marker if you want to wipe and reuse them.',
      screenTimeTitle: 'Healthy Screen-Time Guidance',
      screenTimePoints: [
        'Aim for short, purposeful sessions of 15 to 20 minutes rather than long passive watching.',
        'Co-play whenever possible — reading prompts aloud together deepens language learning.',
        'Transition smoothly off-screen by following a digital game with a printed worksheet or drawing.',
        'Keep devices away during meals and at least one hour before bedtime.',
      ],
      safetyTitle: 'Child Safety & Privacy Promise',
      safetyPoints: [
        'No user accounts, logins, or profiles are required to play or print.',
        'We never ask for children’s names, photographs, school details, or precise location.',
        'Game high scores are stored only inside your own browser’s local storage and can be cleared anytime.',
        'No third-party behavioural advertising or external pop-ups appear anywhere on LittleSteps Learning.',
      ],
      plansTitle: 'Free Today & Future Plans',
      plansSubtitle:
        'Everything on LittleSteps Learning is completely free to explore right now. Here is how we plan to structure optional future packs.',
      freePlanTitle: 'Free Forever Core',
      freePlanBadge: 'Available Now',
      freePlanItems: [
        'All starter interactive games across 8 subjects',
        'Selected printable worksheets in English, Hindi & Assamese',
        'Daily 3-question learning challenge',
        'Parent guidance and child-safe ad-free experience',
      ],
      premiumPlanTitle: 'Future Premium Packs',
      premiumPlanBadge: 'Planned Later',
      premiumPlanItems: [
        'Complete multi-level printable worksheet library',
        'Advanced adaptive learning games for ages 6–8',
        'Downloadable themed seasonal activity bundles',
        'Structured age-wise weekly home learning plans',
      ],
      premiumNotice: 'No payments, subscriptions, or accounts are active in this version.',
    },
    newsletter: {
      emailLabel: 'Parent or guardian email address',
      emailPlaceholder: 'parent@example.com',
      submitButton: 'Join Parent Notes',
      privacyNote: 'For adults only. Stored locally in this preview — no external data is transmitted.',
      invalidError: 'Please enter a valid email address (for example, name@example.com).',
      successTitle: 'You are on the preview list!',
      successBody:
        'Thank you for subscribing to LittleSteps Parent Notes. In this static edition, your preference is saved only in your browser.',
      resetButton: 'Use a different email',
    },
    footer: {
      summary:
        'A joyful, ad-free learning space for children aged 4 to 8 in English, Hindi, and Assamese.',
      exploreHeading: 'Explore',
      infoHeading: 'Information',
      languagesHeading: 'Languages',
      about: 'About Us',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      safetyStatement: 'Child-safe by design: no behavioural ads, no child personal data collected.',
      copyright: '© LittleSteps Learning. Learn. Play. Grow.',
    },
    infoPages: {
      aboutTitle: 'About LittleSteps Learning',
      aboutLead:
        'LittleSteps Learning was created to make early childhood practice calm, colourful, and welcoming across English, Hindi, and Assamese.',
      aboutSections: [
        {
          heading: 'Our Purpose',
          body: 'Young learners aged 4 to 8 thrive when curiosity feels like play. We combine interactive starter games with printable pencil-and-paper worksheets so families can balance screen time with tactile learning.',
        },
        {
          heading: 'Three Languages, One Friendly Space',
          body: 'Children growing up in multilingual homes benefit greatly when early concepts appear in familiar languages. Switching between English, Hindi, and Assamese helps children connect numbers, letters, colours, and everyday vocabulary naturally.',
        },
        {
          heading: 'Built With Respect for Families',
          body: 'LittleSteps Learning runs entirely in the browser with no cluttered pop-ups, no behavioural advertising, and no accounts required. Our goal is a peaceful corner of the web parents can trust.',
        },
      ],
      contactTitle: 'Contact LittleSteps Learning',
      contactLead:
        'Questions, language suggestions, or worksheet ideas from parents and teachers are always welcome.',
      contactNote:
        'Please do not include children’s names, photographs, or personal details in your message. This static version validates and records your note locally in your browser.',
      contactForm: {
        roleLabel: 'I am a',
        roleParent: 'Parent / Guardian',
        roleTeacher: 'Teacher / Educator',
        roleOther: 'Family Member / Other',
        emailLabel: 'Your email address',
        messageLabel: 'Your message',
        messagePlaceholder: 'Share feedback, worksheet requests, or translation suggestions...',
        sendButton: 'Send Note',
        validationError: 'Please provide a valid email address and a message of at least 10 characters.',
        sentTitle: 'Message noted locally!',
        sentBody:
          'Thank you for writing to LittleSteps Learning. Because this edition runs without an external backend server, your note has been confirmed in this browser session.',
        sendAnother: 'Write Another Note',
      },
      privacyTitle: 'Privacy Policy',
      privacyLead:
        'Protecting children’s privacy is a core principle of LittleSteps Learning, not an afterthought.',
      privacySections: [
        {
          heading: 'No Collection of Children’s Personal Data',
          body: 'LittleSteps Learning does not collect, request, or store children’s names, ages, photographs, voice recordings, precise locations, or contact details.',
        },
        {
          heading: 'Local Browser Storage Only',
          body: 'Your selected language, game best scores, and daily challenge completion are saved strictly in your device’s local browser storage (localStorage). Clearing your browser data removes this information immediately.',
        },
        {
          heading: 'No Behavioural Advertising or Third-Party Trackers',
          body: 'We do not display targeted advertisements, tracking pixels, or social media trackers. Pages are designed to load quickly without external API dependencies.',
        },
      ],
      termsTitle: 'Terms of Use',
      termsLead:
        'Simple, plain-language guidelines for using LittleSteps Learning at home or in early classrooms.',
      termsSections: [
        {
          heading: 'Educational & Non-Commercial Use',
          body: 'Parents, guardians, and educators may freely use all starter games and print worksheets for personal home learning or classroom practice.',
        },
        {
          heading: 'Adult Supervision',
          body: 'LittleSteps Learning is designed for children aged 4 to 8 alongside parent or teacher guidance. Any newsletter or contact form is intended strictly for adults.',
        },
        {
          heading: 'Content & Availability',
          body: 'All original learning activities and illustrations are provided for joyful educational practice. Future optional packs described in the Parent Zone are informational previews only and do not involve payment today.',
        },
      ],
    },
  },

  hi: {
    brandName: 'लिटिलस्टेप्स लर्निंग',
    tagline: 'सीखें। खेलें। बढ़ें।',
    languageName: 'हिन्दी',
    languageShort: 'हिं',
    nav: {
      home: 'होम',
      games: 'खेल',
      worksheets: 'वर्कशीट',
      parents: 'पेरेंट ज़ोन',
      about: 'हमारे बारे में',
      startLearning: 'सीखना शुरू करें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      selectLanguage: 'भाषा चुनें',
    },
    hero: {
      kicker: 'आयु 4–8 वर्ष · अंग्रेज़ी, हिन्दी और असमिया',
      headline: 'सीखें। खेलें। बढ़ें।',
      description:
        '4 से 8 वर्ष के बच्चों के लिए रंगीन, सुरक्षित और मज़ेदार सीखने के खेल तथा प्रिंट करने योग्य वर्कशीट — माता-पिता के भरोसे के साथ।',
      primaryCta: 'सीखना शुरू करें',
      secondaryCta: 'वर्कशीट देखें',
      metaAges: 'आयु 4 से 8 वर्ष',
      metaLanguages: '3 भाषाएँ',
      metaSafety: 'विज्ञापन-मुक्त और सुरक्षित',
    },
    sections: {
      subjectsTitle: 'विषय चुनें',
      subjectsSubtitle: 'अपना पसंदीदा विषय चुनें और खेल-खेल में सीखना शुरू करें।',
      popularGamesTitle: 'लोकप्रिय सीखने के खेल',
      popularGamesSubtitle: 'गिनें, मिलाएँ और तुरंत प्यारे प्रोत्साहन के साथ सीखें।',
      viewAllGames: 'सभी खेल देखें',
      worksheetsTitle: 'प्रमुख वर्कशीट',
      worksheetsSubtitle: 'स्क्रीन से दूर पेंसिल और रंगों के साथ अभ्यास के लिए साफ-सुथरी प्रिंट शीट।',
      viewAllWorksheets: 'वर्कशीट लाइब्रेरी खोलें',
      dailyChallengeTitle: 'दैनिक सीखने की चुनौती',
      dailyChallengeSubtitle: 'हर दिन तीन आसान और मज़ेदार सवाल।',
      whyParentsTitle: 'माता-पिता लिटिलस्टेप्स क्यों चुनते हैं',
      whyParentsSubtitle: 'सरलता, बच्चों की गोपनीयता और आनंददायक जिज्ञासा को ध्यान में रखकर बनाया गया।',
      parentZonePreviewTitle: 'पेरेंट ज़ोन',
      parentZonePreviewSubtitle:
        'आयु के अनुसार मार्गदर्शन, स्क्रीन-टाइम सुझाव और घर पर सीखने की आसान गतिविधियाँ।',
      visitParentZone: 'पेरेंट ज़ोन देखें',
      newsletterTitle: 'अभिभावक गतिविधि नोट्स',
      newsletterSubtitle:
        'नई प्रिंट करने योग्य वर्कशीट और घरेलू खेल विचारों की जानकारी पाएँ। केवल माता-पिता के लिए।',
    },
    categories: {
      mathematics: {
        title: 'गणित',
        description: 'मज़ेदार चित्र गिनें, संख्याएँ पहचानें और सरल जोड़-घटाव का अभ्यास करें।',
        ageRange: 'आयु 4–8',
        actionLabel: 'गणित खेलें',
      },
      english: {
        title: 'अंग्रेज़ी',
        description: 'A से Z तक अक्षर पहचानें और रोज़मर्रा के शब्दों का मिलान करें।',
        ageRange: 'आयु 4–7',
        actionLabel: 'अंग्रेज़ी खेलें',
      },
      hindi: {
        title: 'हिन्दी',
        description: 'हिन्दी के स्वर और व्यंजन पहचानें तथा चित्रों के साथ शब्द सीखें।',
        ageRange: 'आयु 4–8',
        actionLabel: 'हिन्दी खेलें',
      },
      assamese: {
        title: 'असमिया',
        description: 'खेल-खेल में असमिया अक्षर और परिचित शब्दों को पहचानें।',
        ageRange: 'आयु 4–8',
        actionLabel: 'असमिया खेलें',
      },
      'brain-games': {
        title: 'दिमागी खेल',
        description: 'जानवरों के मेमोरी कार्ड और आकृति पहेलियों से एकाग्रता बढ़ाएँ।',
        ageRange: 'आयु 4–8',
        actionLabel: 'दिमागी खेल खेलें',
      },
      'general-knowledge': {
        title: 'सामान्य ज्ञान',
        description: 'जानवर, मौसम और हमारे आसपास की दुनिया के आसान सवाल हल करें।',
        ageRange: 'आयु 5–8',
        actionLabel: 'क्विज़ खेलें',
      },
      science: {
        title: 'बच्चों का विज्ञान',
        description: 'पौधे कैसे बढ़ते हैं और हमारी पाँच इंद्रियाँ कैसे काम करती हैं, जानें।',
        ageRange: 'आयु 5–8',
        actionLabel: 'विज्ञान जानें',
      },
      drawing: {
        title: 'ड्राइंग और रचनात्मकता',
        description: 'रंगीन क्रेयॉन और प्यारे स्टैम्प के साथ अपनी कल्पना का चित्र बनाएँ।',
        ageRange: 'आयु 4–8',
        actionLabel: 'ड्राइंग बोर्ड खोलें',
      },
      'shapes-patterns': {
        title: 'आकार, रंग और पैटर्न',
        description: 'आकार, इंद्रधनुषी रंग, दिशाएँ और मज़ेदार पैटर्न ट्रेन सीखें।',
        ageRange: 'आयु 4–7',
        actionLabel: 'दृश्य खेलें',
      },
      puzzles: {
        title: 'पहेलियाँ और तर्क',
        description: '4–25 टुकड़ों के जिग्सॉ, भूलभुलैया, चित्र सुडोकू और तर्क पहेलियाँ हल करें।',
        ageRange: 'आयु 4–8',
        actionLabel: 'पहेलियाँ खोलें',
      },
    },
    games: {
      'number-recognition': {
        title: 'संख्या पहचान',
        shortDesc: 'चित्र गिनें और सही संख्या चुनें।',
        instruction: 'हर चित्र को ध्यान से गिनें और नीचे सही संख्या पर टैप करें।',
        ageRange: 'आयु 4–6',
        categoryLabel: 'गणित',
      },
      'math-quiz': {
        title: 'जोड़ और घटाव क्विज़',
        shortDesc: 'सहायक बिंदुओं की मदद से सरल जोड़ और घटाव हल करें।',
        instruction: 'सहायक बिंदुओं को देखें और सही उत्तर चुनें।',
        ageRange: 'आयु 5–8',
        categoryLabel: 'गणित',
      },
      'alphabet-recognition': {
        title: 'अक्षर पहचान',
        shortDesc: 'चित्र के संकेत से हिन्दी, अंग्रेज़ी या असमिया अक्षर पहचानें।',
        instruction: 'दिखाए गए चित्र और शब्द के लिए सही अक्षर चुनें।',
        ageRange: 'आयु 4–7',
        categoryLabel: 'भाषा',
      },
      'word-matching': {
        title: 'शब्द मिलान',
        shortDesc: 'प्यारे चित्रों को उनके सही शब्दों से मिलाएँ।',
        instruction: 'पहले बाईं ओर का चित्र चुनें, फिर दाईं ओर का सही शब्द चुनें।',
        ageRange: 'आयु 5–8',
        categoryLabel: 'भाषा',
      },
      'memory-cards': {
        title: 'मेमोरी कार्ड खेल',
        shortDesc: 'एक जैसे जानवरों के जोड़े खोजने के लिए कार्ड पलटें।',
        instruction: 'दो कार्ड पलटें और एक जैसे जानवर मित्रों की जोड़ी बनाएँ।',
        ageRange: 'आयु 4–8',
        categoryLabel: 'दिमागी खेल',
      },
      'shape-identification': {
        title: 'आकृति पहचान',
        shortDesc: 'गोला, वर्ग, त्रिभुज, तारा और अन्य आकृतियाँ पहचानें।',
        instruction: 'आकृति को ध्यान से देखें और उसका सही नाम चुनें।',
        ageRange: 'आयु 4–6',
        categoryLabel: 'दिमागी खेल',
      },
      'colour-recognition': {
        title: 'रंग पहचान',
        shortDesc: 'फलों और प्रकृति के संकेतों के साथ रंग पहचानें।',
        instruction: 'रंग कार्ड और संकेत देखें, फिर सही रंग का नाम चुनें।',
        ageRange: 'आयु 4–6',
        categoryLabel: 'रचनात्मकता',
      },
      'general-knowledge': {
        title: 'सामान्य ज्ञान और विज्ञान',
        shortDesc: 'प्रकृति, जानवरों और हमारे संसार पर सरल सवाल।',
        instruction: 'सवाल पढ़ें और सबसे सही उत्तर चुनें।',
        ageRange: 'आयु 5–8',
        categoryLabel: 'सामान्य ज्ञान',
      },
      'drawing-studio': {
        title: 'रंगीन ड्राइंग बोर्ड',
        shortDesc: 'बड़े क्रेयॉन और स्टैम्प के साथ मज़ेदार चित्र बनाएँ।',
        instruction: 'कोई भी रंग या स्टैम्प चुनें और अपनी पसंद का चित्र बनाएँ।',
        ageRange: 'आयु 4–8',
        categoryLabel: 'ड्राइंग',
      },
    },
    gameUi: {
      allSubjects: 'सभी गतिविधियाँ',
      playNow: 'अभी खेलें',
      backToGames: 'खेल सूची पर लौटें',
      scoreLabel: 'अंक',
      questionLabel: 'सवाल',
      bestScoreLabel: 'सर्वश्रेष्ठ',
      playAgain: 'फिर से खेलें',
      chooseAnother: 'दूसरा खेल चुनें',
      correctFeedback: 'शाबाश! बिल्कुल सही उत्तर।',
      tryAgainFeedback: 'अच्छी कोशिश! ध्यान से देखकर फिर कोशिश करें।',
      wellDoneTitle: 'वाह! आपने पूरा कर लिया!',
      wellDoneSubtitle: 'आज आपने बहुत बढ़िया ध्यान लगाया। क्या एक और बार खेलना चाहेंगे?',
      movesLabel: 'चालें',
      matchesLabel: 'जोड़े',
      difficultyEasy: 'सरल (आयु 4–6)',
      difficultyChallenge: 'चुनौती (आयु 6–8)',
      scriptEnglish: 'English (A–Z)',
      scriptHindi: 'हिन्दी (अ–घ)',
      scriptAssamese: 'অসমীয়া (অ–ঘ)',
      clearCanvas: 'बोर्ड साफ़ करें',
      brushSmall: 'पतला',
      brushMedium: 'मध्यम',
      brushBig: 'मोटा',
      stampStar: 'तारा स्टैम्प',
      stampHeart: 'दिल स्टैम्प',
      stampSun: 'सूरज स्टैम्प',
      pickPicturePrompt: 'कदम 1: बाईं ओर एक चित्र चुनें।',
      pickWordPrompt: 'कदम 2: अब दाईं ओर उसका सही शब्द चुनें।',
      matchedAllLabel: 'सभी जोड़े मिल गए!',
      nextQuestion: 'अगला सवाल',
      freeLabel: 'निःशुल्क',
    },
    worksheets: {
      'number-tracing': {
        title: 'संख्या ट्रेसिंग (1 से 10)',
        description: 'पेंसिल अभ्यास के लिए बड़े बिंदुदार अंक और लिखने की पंक्तियाँ।',
        ageRange: 'आयु 4–5',
        subject: 'गणित',
        sheetInstruction: 'पेंसिल से हर बिंदुदार संख्या पर धीरे-धीरे चलाएँ और पास में लिखें।',
      },
      'alphabet-tracing': {
        title: 'अक्षर ट्रेसिंग (A से H)',
        description: 'बड़े और छोटे अक्षरों के अभ्यास के लिए चित्र सहित गाइड।',
        ageRange: 'आयु 4–6',
        subject: 'भाषा',
        sheetInstruction: 'बिंदुदार रेखाओं पर चलकर प्रत्येक अक्षर लिखने का अभ्यास करें।',
      },
      'counting-objects': {
        title: 'चित्र गिनें और लिखें',
        description: 'सेब, तारे, बत्तख और पत्तियाँ गिनें और बॉक्स में संख्या लिखें।',
        ageRange: 'आयु 4–6',
        subject: 'गणित',
        sheetInstruction: 'हर पंक्ति के चित्र गिनें और खाली बॉक्स में सही संख्या लिखें।',
      },
      'basic-addition': {
        title: 'सरल जोड़ अभ्यास',
        description: 'चित्रों की सहायता से एक अंक वाले आसान जोड़ के सवाल।',
        ageRange: 'आयु 5–7',
        subject: 'गणित',
        sheetInstruction: 'दोनों समूहों के चित्र गिनें और कुल जोड़ बॉक्स में लिखें।',
      },
      'shape-matching': {
        title: 'आकृति मिलान शीट',
        description: 'हर आकृति को उसके सही नाम से रेखा खींचकर मिलाएँ।',
        ageRange: 'आयु 4–6',
        subject: 'आकृतियाँ',
        sheetInstruction: 'बाईं ओर की आकृति से दाईं ओर के सही नाम तक रेखा खींचें।',
      },
      'vocabulary-practice': {
        title: 'त्रिभाषी शब्द अभ्यास',
        description: 'अंग्रेज़ी, हिन्दी और असमिया में रोज़मर्रा के शब्दों का अभ्यास।',
        ageRange: 'आयु 5–8',
        subject: 'भाषा',
        sheetInstruction: 'प्रत्येक चित्र का नाम बोलकर पढ़ें और रेखा पर लिखें।',
      },
    },
    worksheetUi: {
      previewAndPrint: 'देखें और प्रिंट करें',
      printWorksheet: 'वर्कशीट प्रिंट करें',
      backToLibrary: 'सभी वर्कशीट पर लौटें',
      filterAll: 'सभी वर्कशीट',
      filterMath: 'गणित',
      filterLanguage: 'भाषा',
      filterShapes: 'आकृतियाँ',
      freeLibraryHeading: 'निःशुल्क शुरुआती वर्कशीट',
      futurePacksHeading: 'आगामी गतिविधि पैक (योजना)',
      futurePacksDesc:
        'भविष्य में निःशुल्क लाइब्रेरी के साथ अतिरिक्त प्रिंट करने योग्य अभ्यास पैक जोड़े जाएँगे।',
      comingSoonNote: 'केवल जानकारी — अभी कोई भुगतान या खाता आवश्यक नहीं है।',
      dateLine: 'दिनांक: ________________',
      printHint: 'सुझाव: सबसे साफ़ प्रिंट के लिए A4 आकार चुनें।',
      futurePacks: [
        {
          title: 'संपूर्ण हिन्दी और असमिया लेखन बंडल',
          detail: 'स्वर और व्यंजन लिखने के लिए चरणबद्ध अभ्यास शीट।',
          age: 'आयु 4–7',
        },
        {
          title: 'मौसम और प्रकृति विज्ञान डायरी',
          detail: 'मौसम चार्ट, पत्तियों की पहचान और अवलोकन अभ्यास।',
          age: 'आयु 5–8',
        },
        {
          title: 'आयु-अनुसार साप्ताहिक योजना',
          detail: 'खेल और कागज़ अभ्यास के संतुलन हेतु 15 मिनट की दैनिक योजना।',
          age: 'आयु 4–8',
        },
      ],
    },
    dailyChallenge: {
      questionProgress: 'सवाल',
      completedTitle: 'आज की चुनौती पूरी हुई!',
      completedBody: 'शाबाश! आपने आज के तीनों सवाल हल कर लिए। कल नए सवालों के लिए फिर आएँ!',
      replayChallenge: 'फिर से खेलें',
      nextStep: 'आगे',
      correctBadge: 'सही उत्तर!',
      gentleRetry: 'अच्छी कोशिश — दूसरा विकल्प चुनें!',
    },
    whyParents: [
      {
        title: 'कोई विज्ञापन या ट्रैकिंग नहीं',
        description: 'न कोई विज्ञापन, न कोई ट्रैकिंग — और न ही बच्चे का नाम, फ़ोटो या स्थान माँगा जाता है।',
      },
      {
        title: 'अंग्रेज़ी, हिन्दी और असमिया एक साथ',
        description: 'एक टैप में भाषा बदलें ताकि बच्चे घर और स्कूल दोनों भाषाओं में सहज बनें।',
      },
      {
        title: 'स्क्रीन और कागज़ का संतुलन',
        description: 'छोटे डिजिटल खेलों के साथ पेंसिल-पेपर वर्कशीट का आनंददायक मेल।',
      },
      {
        title: 'नन्हे हाथों के लिए सरल डिज़ाइन',
        description: 'बड़े बटन, सुकून भरे पेस्टल रंग और बिना तनाव के सीखने का माहौल।',
      },
    ],
    parentZone: {
      heroTitle: 'पेरेंट ज़ोन',
      heroDesc:
        '4 से 8 वर्ष के बच्चों के माता-पिता और अभिभावकों के लिए सरल मार्गदर्शन, गतिविधि विचार और सुरक्षित उपयोग की जानकारी।',
      ageGuidanceTitle: 'आयु के अनुसार सीखने का मार्गदर्शन',
      ageTabs: [
        {
          id: '4-5',
          label: 'आयु 4–5 वर्ष',
          focusTitle: 'पहचान और बुनियादी अभ्यास',
          skills: [
            '1 से 10 तक संख्या पहचानना और घर की चीज़ें गिनना।',
            'गोला, वर्ग, त्रिभुज और मुख्य रंगों को पहचानना।',
            'बड़ी संख्या ट्रेसिंग शीट पर क्रेयॉन या पेंसिल चलाना।',
          ],
          homeTip: 'सत्र को 10–15 मिनट का रखें और गति से ज़्यादा प्रयास की सराहना करें।',
        },
        {
          id: '5-6',
          label: 'आयु 5–6 वर्ष',
          focusTitle: 'अक्षर, शब्द और सरल जोड़',
          skills: [
            'हिन्दी, अंग्रेज़ी या असमिया अक्षरों को परिचित चित्रों से जोड़ना।',
            'दो छोटे समूहों को मिलाकर सरल जोड़ समझना।',
            'मेमोरी कार्ड खेल से ध्यान और स्मरण शक्ति बढ़ाना।',
          ],
          homeTip: 'हर सही मिलान पर शब्द को दो भाषाओं में ज़ोर से बोलने के लिए प्रोत्साहित करें।',
        },
        {
          id: '6-8',
          label: 'आयु 6–8 वर्ष',
          focusTitle: 'जिज्ञासा और आत्मविश्वास',
          skills: [
            '20 तक जोड़ और घटाव के चुनौती स्तर के सवाल हल करना।',
            'पौधों, जानवरों, मौसम और इंद्रियों से जुड़े सामान्य ज्ञान के प्रश्न समझना।',
            'प्रिंट शीट पर छोटे शब्द स्वतंत्र रूप से लिखना।',
          ],
          homeTip: 'क्विज़ के सवालों को रोज़मर्रा के अनुभवों से जोड़ें — जैसे बगीचे के पौधे देखना।',
        },
      ],
      activitiesTitle: 'घर पर बिना स्क्रीन की गतिविधियाँ',
      activities: [
        {
          title: 'रसोई गिनती खेल',
          detail: 'मेज़ लगाते समय बच्चे से 4 चम्मच या 5 कटोरी गिनने को कहें।',
        },
        {
          title: 'कमरे में आकृति खोज',
          detail: 'दरवाज़े में आयत, थाली में गोला और तिकोने रुमाल में त्रिभुज खोजें।',
        },
        {
          title: 'तीन भाषाओं में कहानी',
          detail: 'किसी भी चित्र पुस्तक की वस्तुओं के नाम अंग्रेज़ी, हिन्दी और असमिया में बोलें।',
        },
        {
          title: 'रंग छँटाई खेल',
          detail: 'खिलौनों या ब्लॉक्स को रंगों के अनुसार अलग करें और हर समूह गिनें।',
        },
      ],
      worksheetsInfoTitle: 'घर पर वर्कशीट का उपयोग',
      worksheetsInfoBody:
        'हमारी हर वर्कशीट A4 पेपर पर कम स्याही के साथ साफ़ प्रिंट होती है। आप शीट को पारदर्शी प्लास्टिक फ़ोल्डर में रखकर व्हाइटबोर्ड मार्कर से बार-बार अभ्यास भी करा सकते हैं।',
      screenTimeTitle: 'संतुलित स्क्रीन-टाइम मार्गदर्शन',
      screenTimePoints: [
        '15 से 20 मिनट के छोटे और सक्रिय सीखने के सत्र रखें।',
        'जहाँ संभव हो, साथ बैठकर सवाल पढ़कर सुनाएँ और बातचीत करें।',
        'खेल के बाद प्रिंट वर्कशीट या ड्राइंग के साथ ऑफ़लाइन समय जोड़ें।',
        'भोजन के समय और सोने से एक घंटे पहले स्क्रीन से दूरी रखें।',
      ],
      safetyTitle: 'बाल सुरक्षा और गोपनीयता का वादा',
      safetyPoints: [
        'खेलने या प्रिंट करने के लिए किसी खाते या लॉगिन की ज़रूरत नहीं है।',
        'हम कभी भी बच्चे का नाम, फ़ोटो, स्कूल या सटीक स्थान नहीं माँगते।',
        'खेल के स्कोर केवल आपके ब्राउज़र में स्थानीय रूप से सहेजे जाते हैं।',
        'लिटिलस्टेप्स लर्निंग पर कोई भी व्यवहारिक विज्ञापन या पॉप-अप नहीं है।',
      ],
      plansTitle: 'निःशुल्क कोर और भविष्य की योजना',
      plansSubtitle:
        'वर्तमान में सभी खेल और वर्कशीट पूरी तरह निःशुल्क हैं। भविष्य के लिए हमारी पारदर्शी योजना नीचे देखें।',
      freePlanTitle: 'निःशुल्क कोर (हमेशा)',
      freePlanBadge: 'अभी उपलब्ध',
      freePlanItems: [
        'सभी 8 विषयों के शुरुआती इंटरैक्टिव खेल',
        'अंग्रेज़ी, हिन्दी और असमिया में चुनिंदा प्रिंट वर्कशीट',
        'दैनिक 3 सवालों की सीखने की चुनौती',
        'पेरेंट ज़ोन और विज्ञापन-मुक्त सुरक्षित अनुभव',
      ],
      premiumPlanTitle: 'भविष्य के प्रीमियम पैक',
      premiumPlanBadge: 'जल्द आ रहा है',
      premiumPlanItems: [
        'संपूर्ण बहु-स्तरीय वर्कशीट लाइब्रेरी',
        '6–8 वर्ष के लिए उन्नत सीखने के खेल',
        'डाउनलोड करने योग्य मौसमी गतिविधि बंडल',
        'आयु के अनुसार साप्ताहिक सीखने की योजनाएँ',
      ],
      premiumNotice: 'इस संस्करण में कोई भुगतान, सदस्यता या खाता प्रणाली सक्रिय नहीं है।',
    },
    newsletter: {
      emailLabel: 'माता-पिता या अभिभावक का ईमेल',
      emailPlaceholder: 'parent@example.com',
      submitButton: 'जुड़ें',
      privacyNote: 'केवल वयस्कों के लिए। यह प्रीव्यू केवल आपके ब्राउज़र में सहेजा जाता है।',
      invalidError: 'कृपया एक सही ईमेल पता दर्ज करें (जैसे name@example.com)।',
      successTitle: 'आप जुड़ गए हैं!',
      successBody:
        'धन्यवाद! इस स्टैटिक संस्करण में आपकी ईमेल प्राथमिकता केवल आपके ब्राउज़र में सहेजी गई है।',
      resetButton: 'दूसरा ईमेल उपयोग करें',
    },
    footer: {
      summary: '4 से 8 वर्ष के बच्चों के लिए अंग्रेज़ी, हिन्दी और असमिया में सुरक्षित और रंगीन सीखने का स्थान।',
      exploreHeading: 'एक्सप्लोर करें',
      infoHeading: 'जानकारी',
      languagesHeading: 'भाषाएँ',
      about: 'हमारे बारे में',
      contact: 'संपर्क करें',
      privacy: 'गोपनीयता नीति',
      terms: 'उपयोग की शर्तें',
      safetyStatement: 'बच्चों के लिए सुरक्षित: कोई विज्ञापन नहीं, कोई व्यक्तिगत डेटा संग्रह नहीं।',
      copyright: '© लिटिलस्टेप्स लर्निंग। सीखें। खेलें। बढ़ें।',
    },
    infoPages: {
      aboutTitle: 'लिटिलस्टेप्स लर्निंग के बारे में',
      aboutLead:
        'हमारा उद्देश्य 4 से 8 वर्ष के बच्चों के लिए अंग्रेज़ी, हिन्दी और असमिया में शांत, रंगीन और आनंददायक प्रारंभिक शिक्षा उपलब्ध कराना है।',
      aboutSections: [
        {
          heading: 'हमारा उद्देश्य',
          body: 'जब सीखना खेल जैसा लगता है, तब बच्चे खुशी-खुशी नई चीज़ें अपनाते हैं। हम डिजिटल खेलों को प्रिंट करने योग्य वर्कशीट के साथ जोड़ते हैं।',
        },
        {
          heading: 'तीन भाषाओं का संगम',
          body: 'अंग्रेज़ी, हिन्दी और असमिया के बीच सहज बदलाव से बच्चे घर की भाषा और स्कूल की भाषा दोनों में आत्मविश्वास पाते हैं।',
        },
        {
          heading: 'परिवारों का भरोसा',
          body: 'बिना लॉगिन, बिना विज्ञापन और बिना बाहरी ट्रैकिंग के यह वेबसाइट सीधे आपके ब्राउज़र में तेज़ी से चलती है।',
        },
      ],
      contactTitle: 'संपर्क करें',
      contactLead: 'माता-पिता और शिक्षकों के सुझाव, वर्कशीट विचार और भाषा सुधार सदैव स्वागत योग्य हैं।',
      contactNote: 'कृपया संदेश में बच्चों का नाम या व्यक्तिगत जानकारी न लिखें।',
      contactForm: {
        roleLabel: 'मैं हूँ',
        roleParent: 'माता-पिता / अभिभावक',
        roleTeacher: 'शिक्षक',
        roleOther: 'परिवार के सदस्य / अन्य',
        emailLabel: 'आपका ईमेल पता',
        messageLabel: 'आपका संदेश',
        messagePlaceholder: 'अपने सुझाव या विचार यहाँ लिखें...',
        sendButton: 'संदेश भेजें',
        validationError: 'कृपया सही ईमेल पता और कम से कम 10 अक्षरों का संदेश लिखें।',
        sentTitle: 'संदेश सहेजा गया!',
        sentBody: 'लिखने के लिए धन्यवाद। इस स्टैटिक संस्करण में आपका संदेश इस ब्राउज़र सत्र में पुष्टि किया गया है।',
        sendAnother: 'नया संदेश लिखें',
      },
      privacyTitle: 'गोपनीयता नीति',
      privacyLead: 'बच्चों की गोपनीयता और सुरक्षा लिटिलस्टेप्स लर्निंग की सबसे पहली प्राथमिकता है।',
      privacySections: [
        {
          heading: 'बच्चों का कोई व्यक्तिगत डेटा नहीं',
          body: 'हम बच्चों का नाम, फ़ोटो, आवाज़, सटीक स्थान या कोई व्यक्तिगत जानकारी एकत्र नहीं करते।',
        },
        {
          heading: 'केवल स्थानीय ब्राउज़र स्टोरेज',
          body: 'चुनी गई भाषा और खेल के स्कोर केवल आपके डिवाइस के ब्राउज़र में सहेजे जाते हैं।',
        },
        {
          heading: 'कोई विज्ञापन या ट्रैकर नहीं',
          body: 'इस वेबसाइट पर कोई व्यवहारिक विज्ञापन या तृतीय-पक्ष ट्रैकिंग नहीं है।',
        },
      ],
      termsTitle: 'उपयोग की शर्तें',
      termsLead: 'घर और कक्षा में लिटिलस्टेप्स लर्निंग के उपयोग के सरल नियम।',
      termsSections: [
        {
          heading: 'शैक्षिक उपयोग',
          body: 'माता-पिता और शिक्षक सभी खेलों और प्रिंट वर्कशीट का निःशुल्क शैक्षिक उपयोग कर सकते हैं।',
        },
        {
          heading: 'अभिभावक मार्गदर्शन',
          body: 'यह मंच 4–8 वर्ष के बच्चों के लिए वयस्कों के मार्गदर्शन के साथ बनाया गया है।',
        },
        {
          heading: 'सामग्री की उपलब्धता',
          body: 'भविष्य के प्रीमियम पैक की जानकारी केवल पूर्वावलोकन है; अभी कोई भुगतान लागू नहीं है।',
        },
      ],
    },
  },

  as: {
    brandName: 'লিটিলষ্টেপছ লাৰ্নিং',
    tagline: 'শিকা। খেলা। ডাঙৰ হোৱা।',
    languageName: 'অসমীয়া',
    languageShort: 'অস',
    nav: {
      home: 'গৃহপৃষ্ঠা',
      games: 'খেলসমূহ',
      worksheets: 'ৱৰ্কশ্বীট',
      parents: 'অভিভাৱক মণ্ডল',
      about: 'আমাৰ বিষয়ে',
      startLearning: 'শিকা আৰম্ভ কৰক',
      openMenu: 'মেনু খোলক',
      closeMenu: 'মেনু বন্ধ কৰক',
      selectLanguage: 'ভাষা বাছনি কৰক',
    },
    hero: {
      kicker: 'বয়স ৪–৮ বছৰ · ইংৰাজী, হিন্দী আৰু অসমীয়া',
      headline: 'শিকা। খেলা। ডাঙৰ হোৱা।',
      description:
        '৪ৰ পৰা ৮ বছৰীয়া শিশুসকলৰ বাবে ৰঙীন, নিৰাপদ আৰু আনন্দদায়ক শিক্ষামূলক খেল তথা প্ৰিণ্ট কৰিব পৰা ৱৰ্কশ্বীট।',
      primaryCta: 'শিকা আৰম্ভ কৰক',
      secondaryCta: 'ৱৰ্কশ্বীট চাওক',
      metaAges: 'বয়স ৪–৮ বছৰ',
      metaLanguages: '৩ টা ভাষা',
      metaSafety: 'বিজ্ঞাপনমুক্ত আৰু নিৰাপদ',
    },
    sections: {
      subjectsTitle: 'বিষয়সমূহ চাওক',
      subjectsSubtitle: 'আপোনাৰ পচন্দৰ বিষয় বাছনি কৰক আৰু খেলৰ মাজেৰে শিকা আৰম্ভ কৰক।',
      popularGamesTitle: 'জনপ্ৰিয় শিক্ষামূলক খেল',
      popularGamesSubtitle: 'গণনা কৰক, মিলাওক আৰু লগে লগে উৎসাহ লাভ কৰক।',
      viewAllGames: 'সকলো খেল চাওক',
      worksheetsTitle: 'বিশেষ ৱৰ্কশ্বীটসমূহ',
      worksheetsSubtitle: 'স্ক্ৰীণৰ পৰা আঁতৰি পেঞ্চিল আৰু ৰঙেৰে অনুশীলন কৰিবলৈ পৰিষ্কাৰ প্ৰিণ্ট পৃষ্ঠা।',
      viewAllWorksheets: 'ৱৰ্কশ্বীট পুথিভঁৰাল খোলক',
      dailyChallengeTitle: 'দৈনিক শিকাৰ প্ৰত্যাহ্বান',
      dailyChallengeSubtitle: 'প্ৰতিদিনে তিনিটা সহজ আৰু আমোদজনক প্ৰশ্ন।',
      whyParentsTitle: 'অভিভাৱকসকলে কিয় লিটিলষ্টেপছ বাছনি কৰে',
      whyParentsSubtitle: 'সৰলতা, শিশুৰ গোপনীয়তা আৰু আনন্দময় কৌতূহলৰ ওপৰত গুৰুত্ব দি নিৰ্মিত।',
      parentZonePreviewTitle: 'অভিভাৱক মণ্ডল',
      parentZonePreviewSubtitle:
        'বয়স অনুসৰি নিৰ্দেশনা, স্ক্ৰীণ-টাইমৰ পৰামৰ্শ আৰু ঘৰত শিকাৰ সহজ উপায়।',
      visitParentZone: 'অভিভাৱক মণ্ডল চাওক',
      newsletterTitle: 'অভিভাৱকৰ বাবে বাৰ্তা',
      newsletterSubtitle:
        'নতুন প্ৰিণ্ট ৱৰ্কশ্বীট আৰু ঘৰুৱা শিকাৰ পৰামৰ্শ লাভ কৰক। কেৱল অভিভাৱকসকলৰ বাবে।',
    },
    categories: {
      mathematics: {
        title: 'গণিত',
        description: 'ধুনীয়া ছবি গণনা কৰক, সংখ্যা চিনি পাওক আৰু সহজ যোগ-বিয়োগ শিকক।',
        ageRange: 'বয়স ৪–৮',
        actionLabel: 'গণিত খেলক',
      },
      english: {
        title: 'ইংৰাজী',
        description: 'Aৰ পৰা Zলৈ আখৰ চিনি পাওক আৰু দৈনন্দিন শব্দ মিলাওক।',
        ageRange: 'বয়স ৪–৭',
        actionLabel: 'ইংৰাজী খেলক',
      },
      hindi: {
        title: 'হিন্দী',
        description: 'হিন্দী স্বৰবৰ্ণ আৰু ব্যঞ্জনবৰ্ণ চিনি পাওক আৰু শব্দ শিকক।',
        ageRange: 'বয়স ৪–৮',
        actionLabel: 'হিন্দী খেলক',
      },
      assamese: {
        title: 'অসমীয়া',
        description: 'অসমীয়া আখৰ আৰু চিনাকি শব্দসমূহ ছবিৰ সৈতে আনন্দৰে শিকক।',
        ageRange: 'বয়স ৪–৮',
        actionLabel: 'অসমীয়া খেলক',
      },
      'brain-games': {
        title: 'বুদ্ধিৰ খেল',
        description: 'প্ৰাণীৰ মেম’ৰী কাৰ্ড আৰু আকৃতিৰ খেলৰে মনঃসংযোগ বঢ়াওক।',
        ageRange: 'বয়স ৪–৮',
        actionLabel: 'বুদ্ধিৰ খেল খেলক',
      },
      'general-knowledge': {
        title: 'সাধাৰণ জ্ঞান',
        description: 'প্ৰাণী, ঋতু আৰু আমাৰ চৌপাশৰ পৃথিৱীৰ সহজ কুইজ খেলক।',
        ageRange: 'বয়স ৫–৮',
        actionLabel: 'কুইজ খেলক',
      },
      science: {
        title: 'শিশুৰ বিজ্ঞান',
        description: 'গছ কেনেকৈ বাঢ়ে আৰু আমাৰ পাঁচটা ইন্দ্ৰিয়ই কেনেকৈ কাম কৰে জানক।',
        ageRange: 'বয়স ৫–৮',
        actionLabel: 'বিজ্ঞান জানক',
      },
      drawing: {
        title: 'চিত্ৰাংকন আৰু সৃজনশীলতা',
        description: 'ৰঙীন ক্ৰেয়ন আৰু মৰমলগা ষ্টাম্পেৰে মনৰ পচন্দৰ ছবি আঁকক।',
        ageRange: 'বয়স ৪–৮',
        actionLabel: 'চিত্ৰ ব’ৰ্ড খোলক',
      },
      'shapes-patterns': {
        title: 'আকৃতি, ৰং আৰু আৰ্হি',
        description: 'আকৃতি, ৰামধেনুৰ ৰং, দিশ আৰু আৰ্হিৰ ৰেলগাড়ী খেলক।',
        ageRange: 'বয়স ৪–৭',
        actionLabel: 'দৃশ্য শিকক',
      },
      puzzles: {
        title: 'সাঁথৰ আৰু সমস্যা সমাধান',
        description: '৪–২৫ টুকুৰাৰ জিগছ’, বাগিচা গোলকধাঁধা, চুড’কু আৰু যুক্তি সাঁথৰ সমাধান কৰক।',
        ageRange: 'বয়স ৪–৮',
        actionLabel: 'সাঁথৰ খোলক',
      },
    },
    games: {
      'number-recognition': {
        title: 'সংখ্যা চিনাক্তকৰণ',
        shortDesc: 'ছবিবোৰ গণনা কৰক আৰু সঠিক সংখ্যা বাছনি কৰক।',
        instruction: 'প্ৰতিখন ছবি মন দি গণনা কৰক আৰু তলৰ সঠিক সংখ্যাটোত টিপক।',
        ageRange: 'বয়স ৪–৬',
        categoryLabel: 'গণিত',
      },
      'math-quiz': {
        title: 'যোগ আৰু বিয়োগ কুইজ',
        shortDesc: 'সহায়ক বিন্দুৰ সহায়ত সহজ যোগ আৰু বিয়োগ কৰক।',
        instruction: 'সহায়ক বিন্দুবোৰ চাওক আৰু শুদ্ধ উত্তৰটো বাছনি কৰক।',
        ageRange: 'বয়স ৫–৮',
        categoryLabel: 'গণিত',
      },
      'alphabet-recognition': {
        title: 'বৰ্ণমালা চিনাক্তকৰণ',
        shortDesc: 'ছবিৰ সহায়ত অসমীয়া, হিন্দী বা ইংৰাজী আখৰ চিনি পাওক।',
        instruction: 'দেখুওৱা ছবি আৰু শব্দটোৰ বাবে সঠিক আখৰটো বাছনি কৰক।',
        ageRange: 'বয়স ৪–৭',
        categoryLabel: 'ভাষা',
      },
      'word-matching': {
        title: 'শব্দ মিলোৱা খেল',
        shortDesc: 'ধুনীয়া ছবিবোৰ সঠিক শব্দৰ সৈতে মিলাওক।',
        instruction: 'প্ৰথমে বাঁওফালৰ ছবিখন বাছনি কৰক, তাৰ পিছত সোঁফালৰ সঠিক শব্দটোত টিপক।',
        ageRange: 'বয়স ৫–৮',
        categoryLabel: 'ভাষা',
      },
      'memory-cards': {
        title: 'মেম’ৰী কাৰ্ড খেল',
        shortDesc: 'একে ধৰণৰ প্ৰাণীৰ যোৰ বিচাৰিবলৈ কাৰ্ড ওলোটাওক।',
        instruction: 'দুখন কাৰ্ড ওলোটাওক আৰু একে ধৰণৰ প্ৰাণী বন্ধুবোৰ মিলাওক।',
        ageRange: 'বয়স ৪–৮',
        categoryLabel: 'বুদ্ধিৰ খেল',
      },
      'shape-identification': {
        title: 'আকৃতি চিনাক্তকৰণ',
        shortDesc: 'গোল, বৰ্গ, ত্ৰিভুজ, তৰা আদি আকৃতি চিনি পাওক।',
        instruction: 'আকৃতিটো ভালদৰে চাওক আৰু তাৰ সঠিক নামটো বাছনি কৰক।',
        ageRange: 'বয়স ৪–৬',
        categoryLabel: 'বুদ্ধিৰ খেল',
      },
      'colour-recognition': {
        title: 'ৰং চিনাক্তকৰণ',
        shortDesc: 'প্ৰকৃতি আৰু ফল-মূলৰ ইংগিতৰ সৈতে ৰং চিনি পাওক।',
        instruction: 'ৰঙৰ কাৰ্ড আৰু ইংগিত চাওক, তাৰ পিছত সঠিক ৰঙৰ নামটো বাছনি কৰক।',
        ageRange: 'বয়স ৪–৬',
        categoryLabel: 'সৃজনশীলতা',
      },
      'general-knowledge': {
        title: 'সাধাৰণ জ্ঞান আৰু বিজ্ঞান',
        shortDesc: 'প্ৰাণী, গছ-গছনি আৰু আমাৰ পৃথিৱীৰ সহজ প্ৰশ্ন।',
        instruction: 'প্ৰশ্নটো পঢ়ক আৰু আটাইতকৈ শুদ্ধ উত্তৰটো বাছনি কৰক।',
        ageRange: 'বয়স ৫–৮',
        categoryLabel: 'সাধাৰণ জ্ঞান',
      },
      'drawing-studio': {
        title: 'ৰঙীন চিত্ৰ ব’ৰ্ড',
        shortDesc: 'ৰঙীন ক্ৰেয়ন আৰু ষ্টাম্পেৰে নিজৰ পচন্দৰ ছবি আঁকক।',
        instruction: 'এটা ৰং বা ষ্টাম্প বাছনি কৰক আৰু যি মন যায় তাকে আঁকক।',
        ageRange: 'বয়স ৪–৮',
        categoryLabel: 'চিত্ৰাংকন',
      },
    },
    gameUi: {
      allSubjects: 'সকলো কাৰ্যকলাপ',
      playNow: 'এতিয়াই খেলক',
      backToGames: 'খেল তালিকালৈ উভতি যাওক',
      scoreLabel: 'নম্বৰ',
      questionLabel: 'প্ৰশ্ন',
      bestScoreLabel: 'সৰ্বোচ্চ',
      playAgain: 'আকৌ খেলক',
      chooseAnother: 'আন এটা খেল বাছনি কৰক',
      correctFeedback: 'বৰ ভাল! একেবাৰে শুদ্ধ উত্তৰ।',
      tryAgainFeedback: 'ভাল চেষ্টা! মন দি চাই আকৌ এবাৰ চেষ্টা কৰক।',
      wellDoneTitle: 'বাহ! আপুনি সম্পূৰ্ণ কৰিলে!',
      wellDoneSubtitle: 'আজি বৰ ধুনীয়াকৈ মনযোগ দিলে। আকৌ এবাৰ খেলিব নেকি?',
      movesLabel: 'চাল',
      matchesLabel: 'যোৰ',
      difficultyEasy: 'সহজ (বয়স ৪–৬)',
      difficultyChallenge: 'উন্নত (বয়স ৬–৮)',
      scriptEnglish: 'English (A–Z)',
      scriptHindi: 'हिन्दी (अ–घ)',
      scriptAssamese: 'অসমীয়া (অ–ঘ)',
      clearCanvas: 'ব’ৰ্ড মচক',
      brushSmall: 'সৰু',
      brushMedium: 'মজলীয়া',
      brushBig: 'ডাঙৰ',
      stampStar: 'তৰা ষ্টাম্প',
      stampHeart: 'হৃদয় ষ্টাম্প',
      stampSun: 'বেলি ষ্টাম্প',
      pickPicturePrompt: 'খোজ ১: বাঁওফালৰ পৰা এখন ছবি বাছনি কৰক।',
      pickWordPrompt: 'খোজ ২: এতিয়া সোঁফালৰ পৰা সঠিক শব্দটোত টিপক।',
      matchedAllLabel: 'সকলো যোৰ মিলি গ’ল!',
      nextQuestion: 'পৰৱৰ্তী প্ৰশ্ন',
      freeLabel: 'বিনামূলীয়া',
    },
    worksheets: {
      'number-tracing': {
        title: 'সংখ্যা লিখা অনুশীলন (১–১০)',
        description: 'পেঞ্চিল ধৰাৰ অভ্যাসৰ বাবে ডাঙৰ বিন্দুযুক্ত সংখ্যা।',
        ageRange: 'বয়স ৪–৫',
        subject: 'গণিত',
        sheetInstruction: 'পেঞ্চিলেৰে প্ৰতিটো বিন্দুযুক্ত সংখ্যাৰ ওপৰেদি লাহে লাহে আঁকক।',
      },
      'alphabet-tracing': {
        title: 'বৰ্ণমালা লিখা অনুশীলন (A–H)',
        description: 'ছবিৰ সৈতে ডাঙৰ আৰু সৰু আখৰ লিখাৰ অনুশীলন পৃষ্ঠা।',
        ageRange: 'বয়স ৪–৬',
        subject: 'ভাষা',
        sheetInstruction: 'বিন্দুযুক্ত ৰেখা অনুসৰণ কৰি প্ৰতিটো আখৰ লিখক।',
      },
      'counting-objects': {
        title: 'বস্তু গণনা কৰক',
        description: 'আপেল, তৰা, হাঁহ আৰু পাত গণনা কৰি বাকচত সংখ্যা লিখক।',
        ageRange: 'বয়স ৪–৬',
        subject: 'গণিত',
        sheetInstruction: 'প্ৰতিটো শাৰীৰ ছবি গণনা কৰক আৰু খালী বাকচত সংখ্যাটো লিখক।',
      },
      'basic-addition': {
        title: 'সহজ যোগ অনুশীলন',
        description: 'ছবিৰ সহায়ত এটা অংকৰ সহজ যোগৰ অংক।',
        ageRange: 'বয়স ৫–৭',
        subject: 'গণিত',
        sheetInstruction: 'দুয়োটা গোটৰ ছবি একেলগে গণনা কৰি মুঠ যোগফল লিখক।',
      },
      'shape-matching': {
        title: 'আকৃতি মিলোৱা পৃষ্ঠা',
        description: 'প্ৰতিটো আকৃতিক তাৰ সঠিক নামৰ সৈতে ৰেখা টানি মিলাওক।',
        ageRange: 'বয়স ৪–৬',
        subject: 'আকৃতি',
        sheetInstruction: 'বাঁওফালৰ আকৃতিৰ পৰা সোঁফালৰ সঠিক নামলৈ ৰেখা টানক।',
      },
      'vocabulary-practice': {
        title: 'ত্ৰিভাষিক শব্দ অনুশীলন',
        description: 'ইংৰাজী, হিন্দী আৰু অসমীয়াত দৈনন্দিন শব্দৰ অনুশীলন।',
        ageRange: 'বয়স ৫–৮',
        subject: 'ভাষা',
        sheetInstruction: 'প্ৰতিখন ছবিৰ নাম ডাঙৰকৈ পঢ়ক আৰু ৰেখাত লিখক।',
      },
    },
    worksheetUi: {
      previewAndPrint: 'চাওক আৰু প্ৰিণ্ট কৰক',
      printWorksheet: 'ৱৰ্কশ্বীট প্ৰিণ্ট কৰক',
      backToLibrary: 'ৱৰ্কশ্বীটলৈ উভতি যাওক',
      filterAll: 'সকলো ৱৰ্কশ্বীট',
      filterMath: 'গণিত',
      filterLanguage: 'ভাষা',
      filterShapes: 'আকৃতি',
      freeLibraryHeading: 'বিনামূলীয়া আৰম্ভণি ৱৰ্কশ্বীট',
      futurePacksHeading: 'ভৱিষ্যতৰ পৰিকল্পিত পেকসমূহ',
      futurePacksDesc:
        'ভৱিষ্যতে আমাৰ বিনামূলীয়া ৱৰ্কশ্বীটৰ লগতে অতিৰিক্ত প্ৰিণ্ট কৰিব পৰা পেক যোগ কৰা হ’ব।',
      comingSoonNote: 'কেৱল তথ্য — বৰ্তমান কোনো মাচুল বা একাউণ্টৰ প্ৰয়োজন নাই।',
      dateLine: 'তাৰিখ: ________________',
      printHint: 'পৰামৰ্শ: পৰিষ্কাৰ প্ৰিণ্টৰ বাবে A4 আকাৰ বাছনি কৰক।',
      futurePacks: [
        {
          title: 'সম্পূৰ্ণ অসমীয়া আৰু হিন্দী লিখন পেক',
          detail: 'স্বৰবৰ্ণ আৰু ব্যঞ্জনবৰ্ণৰ সঠিক হাতৰ আখৰ অনুশীলন পুস্তিকা।',
          age: 'বয়স ৪–৭',
        },
        {
          title: 'প্ৰকৃতি আৰু বিজ্ঞান পৰ্যবেক্ষণ টোকা',
          detail: 'বতৰৰ তালিকা, গছৰ পাত চিনাক্তকৰণ আৰু সহজ পৰ্যবেক্ষণ পৃষ্ঠা।',
          age: 'বয়স ৫–৮',
        },
        {
          title: 'বয়স অনুসৰি সাপ্তাহিক শিকাৰ আঁচনি',
          detail: 'খেল আৰু কাগজৰ অনুশীলনৰ ভাৰসাম্য ৰক্ষা কৰা দৈনিক ১৫ মিনিটৰ তালিকা।',
          age: 'বয়স ৪–৮',
        },
      ],
    },
    dailyChallenge: {
      questionProgress: 'প্ৰশ্ন',
      completedTitle: 'আজিৰ প্ৰত্যাহ্বান সম্পূৰ্ণ হ’ল!',
      completedBody: 'বৰ ভাল! আজিৰ তিনিওটা প্ৰশ্নৰ উত্তৰ দিলে। কাইলৈ নতুন প্ৰশ্নৰ বাবে আকৌ আহিব!',
      replayChallenge: 'আকৌ চেষ্টা কৰক',
      nextStep: 'পৰৱৰ্তী',
      correctBadge: 'শুদ্ধ উত্তৰ!',
      gentleRetry: 'ভাল চেষ্টা — আন এটা উত্তৰ বাছনি কৰক!',
    },
    whyParents: [
      {
        title: 'বিজ্ঞাপনমুক্ত আৰু সুৰক্ষিত',
        description: 'কোনো বিজ্ঞাপন বা ট্ৰেকিং নাই, আৰু শিশুৰ নাম, ফটো বা অৱস্থান বিচৰা নহয়।',
      },
      {
        title: 'ইংৰাজী, হিন্দী আৰু অসমীয়া একেলগে',
        description: 'এটা ক্লিকতে ভাষা সলনি কৰি ঘৰুৱা আৰু বিদ্যালয় উভয় ভাষাত দক্ষতা বঢ়াওক।',
      },
      {
        title: 'স্ক্ৰীণ আৰু কাগজৰ সুষম ব্যৱহাৰ',
        description: 'চুটি ডিজিটেল খেলৰ লগতে পেঞ্চিল-কাগজৰ প্ৰিণ্ট ৱৰ্কশ্বীটৰ সুন্দৰ সমন্বয়।',
      },
      {
        title: 'সৰু হাতৰ বাবে সহজ গঠন',
        description: 'ডাঙৰ বুটাম, কোমল পেষ্টেল ৰং আৰু চাপমুক্ত শিকাৰ পৰিৱেশ।',
      },
    ],
    parentZone: {
      heroTitle: 'অভিভাৱক মণ্ডল',
      heroDesc:
        '৪ৰ পৰা ৮ বছৰীয়া শিশুৰ পিতৃ-মাতৃ আৰু অভিভাৱকসকলৰ বাবে বয়স অনুসৰি নিৰ্দেশনা, ঘৰুৱা কাৰ্যকলাপ আৰু নিৰাপদ ব্যৱহাৰৰ তথ্য।',
      ageGuidanceTitle: 'বয়স অনুসৰি শিকাৰ নিৰ্দেশনা',
      ageTabs: [
        {
          id: '4-5',
          label: 'বয়স ৪–৫ বছৰ',
          focusTitle: 'প্ৰাৰম্ভিক চিনাক্তকৰণ আৰু খেল',
          skills: [
            '১ৰ পৰা ১০লৈ সংখ্যা চিনি পোৱা আৰু ঘৰুৱা বস্তু গণনা কৰা।',
            'গোল, বৰ্গ, ত্ৰিভুজ আৰু মৌলিক ৰংবোৰ চিনি পোৱা।',
            'বিন্দুযুক্ত সংখ্যা লিখা পৃষ্ঠাত ক্ৰেয়ন বা পেঞ্চিল চলোৱা।',
          ],
          homeTip: 'অনুশীলন ১০–১৫ মিনিটৰ ভিতৰত ৰাখক আৰু চেষ্টাৰ শলাগ লওক।',
        },
        {
          id: '5-6',
          label: 'বয়স ৫–৬ বছৰ',
          focusTitle: 'আখৰ, শব্দ আৰু সহজ যোগ',
          skills: [
            'অসমীয়া, হিন্দী বা ইংৰাজী আখৰবোৰ ছবিৰ সৈতে মিলাই চিনি পোৱা।',
            'দুটা সৰু গোট একেলগ কৰি সহজ যোগ বুজি পোৱা।',
            'মেম’ৰী কাৰ্ড খেলেৰে স্মৃতিশক্তি আৰু মনঃসংযোগ বঢ়োৱা।',
          ],
          homeTip: 'প্ৰতিটো শুদ্ধ উত্তৰৰ পিছত শব্দটো দুটা ভাষাত ডাঙৰকৈ ক’বলৈ উৎসাহ দিয়ক।',
        },
        {
          id: '6-8',
          label: 'বয়স ৬–৮ বছৰ',
          focusTitle: 'কৌতূহল আৰু আত্মবিশ্বাস',
          skills: [
            '২০লৈকে যোগ আৰু বিয়োগৰ উন্নত স্তৰৰ অংক সমাধান কৰা।',
            'গছ-গছনি, প্ৰাণী, ঋতু আৰু বিজ্ঞানৰ সহজ প্ৰশ্ন শিকা।',
            'প্ৰিণ্ট ৱৰ্কশ্বীটত নিজাববীয়াকৈ সৰু শব্দ লিখা।',
          ],
          homeTip: 'কুইজৰ বিষয়বোৰ বাস্তৱ জীৱনৰ সৈতে সংযোগ কৰক — যেনে আকাশ বা বাগিচাৰ গছ চোৱা।',
        },
      ],
      activitiesTitle: 'ঘৰতে কৰিব পৰা অফলাইন কাৰ্যকলাপ',
      activities: [
        {
          title: 'পাকঘৰৰ গণনা খেল',
          detail: 'ভাত খাবলৈ বহোঁতে ৪ খন চামুচ বা ৫ টা বাটি গণনা কৰিবলৈ কওক।',
        },
        {
          title: 'কোঠাত আকৃতি বিচৰা',
          detail: 'দুৱাৰত আয়ত, থালত গোল আৰু জাপি থোৱা ৰুমালত ত্ৰিভুজ চিনাক্ত কৰক।',
        },
        {
          title: 'তিনি ভাষাত ছবিৰ নাম',
          detail: 'যিকোনো ছবিৰ কিতাপৰ বস্তুবোৰ ইংৰাজী, হিন্দী আৰু অসমীয়াত কৈ চাব।',
        },
        {
          title: 'ৰং অনুসৰি পুতলা সজোৱা',
          detail: 'পুতলা বা ব্লকবোৰ ৰং অনুসৰি ভাগ কৰি কোনটো গোট বেছি গণনা কৰক।',
        },
      ],
      worksheetsInfoTitle: 'ঘৰত প্ৰিণ্ট ৱৰ্কশ্বীটৰ ব্যৱহাৰ',
      worksheetsInfoBody:
        'আমাৰ প্ৰতিখন ৱৰ্কশ্বীট A4 কাগজত কম চিয়াঁহীৰে পৰিষ্কাৰকৈ প্ৰিণ্ট হয়। প্লাষ্টিক কভাৰৰ ভিতৰত ৰাখি হোৱাইটব’ৰ্ড মাৰ্কাৰেৰে বাৰে বাৰে অনুশীলন কৰিব পাৰি।',
      screenTimeTitle: 'সুস্থ স্ক্ৰীণ-টাইমৰ পৰামৰ্শ',
      screenTimePoints: [
        'প্ৰতিদিনে ১৫ৰ পৰা ২০ মিনিটৰ চুটি আৰু সক্ৰিয় শিকাৰ সময় নিৰ্ধাৰণ কৰক।',
        'সম্ভৱ হ’লে শিশুৰ কাষত বহি প্ৰশ্নবোৰ পঢ়ি শুনাওক।',
        'ডিজিটেল খেলৰ পিছত প্ৰিণ্ট ৱৰ্কশ্বীট বা চিত্ৰাংকনৰ অনুশীলন কৰাওক।',
        'খাদ্য গ্ৰহণৰ সময়ত আৰু শোৱাৰ এঘণ্টা আগতে স্ক্ৰীণ ব্যৱহাৰ নকৰিব।',
      ],
      safetyTitle: 'শিশু সুৰক্ষা আৰু গোপনীয়তাৰ প্ৰতিশ্ৰুতি',
      safetyPoints: [
        'খেলিবলৈ বা প্ৰিণ্ট কৰিবলৈ কোনো একাউণ্ট বা লগইনৰ প্ৰয়োজন নাই।',
        'আমি কেতিয়াও শিশুৰ নাম, ফটো, বিদ্যালয় বা অৱস্থান সংগ্ৰহ নকৰোঁ।',
        'খেলৰ নম্বৰ কেৱল আপোনাৰ ব্ৰাউজাৰৰ স্থানীয় ষ্ট’ৰেজতহে সংৰক্ষিত হয়।',
        'লিটিলষ্টেপছ লাৰ্নিঙত কোনো বিজ্ঞাপন বা তৃতীয় পক্ষৰ ট্ৰেকাৰ নাই।',
      ],
      plansTitle: 'বিনামূলীয়া মূল সংস্কৰণ আৰু ভৱিষ্যতৰ পৰিকল্পনা',
      plansSubtitle:
        'বৰ্তমান সকলো খেল আৰু ৱৰ্কশ্বীট সম্পূৰ্ণ বিনামূলীয়া। ভৱিষ্যতৰ পৰিকল্পিত পেকসমূহ তলত দিয়া হ’ল।',
      freePlanTitle: 'বিনামূলীয়া মূল সংস্কৰণ',
      freePlanBadge: 'এতিয়াই উপলব্ধ',
      freePlanItems: [
        '৮ টা বিষয়ৰ সকলো আৰম্ভণি শিক্ষামূলক খেল',
        'ইংৰাজী, হিন্দী আৰু অসমীয়াত নিৰ্বাচিত প্ৰিণ্ট ৱৰ্কশ্বীট',
        'দৈনিক ৩ প্ৰশ্নৰ শিকাৰ প্ৰত্যাহ্বান',
        'অভিভাৱক মণ্ডল আৰু বিজ্ঞাপনমুক্ত নিৰাপদ অভিজ্ঞতা',
      ],
      premiumPlanTitle: 'ভৱিষ্যতৰ প্ৰিমিয়াম পেক',
      premiumPlanBadge: 'ভৱিষ্যতে উপলব্ধ হ’ব',
      premiumPlanItems: [
        'সম্পূৰ্ণ বহু-স্তৰীয় ৱৰ্কশ্বীট পুথিভঁৰাল',
        '৬–৮ বছৰৰ বাবে উন্নত শিক্ষামূলক খেল',
        'ডাউনলোড কৰিব পৰা ঋতুকালীন কাৰ্যকলাপ পেক',
        'বয়স অনুসৰি সাপ্তাহিক শিকাৰ আঁচনি',
      ],
      premiumNotice: 'এই সংস্কৰণত কোনো মাচুল, চাবস্ক্ৰিপচন বা একাউণ্ট ব্যৱস্থা সক্ৰিয় নহয়।',
    },
    newsletter: {
      emailLabel: 'অভিভাৱকৰ ইমেইল ঠিকনা',
      emailPlaceholder: 'parent@example.com',
      submitButton: 'সংযুক্ত হওক',
      privacyNote: 'কেৱল প্ৰাপ্তবয়স্কৰ বাবে। এই সংস্কৰণত কেৱল আপোনাৰ ব্ৰাউজাৰত সংৰক্ষিত হয়।',
      invalidError: 'অনুগ্ৰহ কৰি এটা শুদ্ধ ইমেইল ঠিকনা লিখক (যেনে name@example.com)।',
      successTitle: 'আপোনাৰ নাম পঞ্জীয়ন হ’ল!',
      successBody:
        'ধন্যবাদ! এই ষ্টেটিক সংস্কৰণত আপোনাৰ ইমেইল পছন্দ কেৱল আপোনাৰ ব্ৰাউজাৰত সংৰক্ষণ কৰা হৈছে।',
      resetButton: 'আন ইমেইল ব্যৱহাৰ কৰক',
    },
    footer: {
      summary: '৪ৰ পৰা ৮ বছৰীয়া শিশুৰ বাবে ইংৰাজী, হিন্দী আৰু অসমীয়াত আনন্দদায়ক আৰু নিৰাপদ শিকাৰ মঞ্চ।',
      exploreHeading: 'অন্বেষণ কৰক',
      infoHeading: 'তথ্য',
      languagesHeading: 'ভাষাসমূহ',
      about: 'আমাৰ বিষয়ে',
      contact: 'যোগাযোগ',
      privacy: 'গোপনীয়তা নীতি',
      terms: 'ব্যৱহাৰৰ চৰ্ত',
      safetyStatement: 'শিশুৰ বাবে নিৰাপদ: কোনো বিজ্ঞাপন নাই, কোনো ব্যক্তিগত তথ্য সংগ্ৰহ কৰা নহয়।',
      copyright: '© লিটিলষ্টেপছ লাৰ্নিং। শিকা। খেলা। ডাঙৰ হোৱা।',
    },
    infoPages: {
      aboutTitle: 'লিটিলষ্টেপছ লাৰ্নিঙৰ বিষয়ে',
      aboutLead:
        'ইংৰাজী, হিন্দী আৰু অসমীয়া ভাষাত ৪–৮ বছৰীয়া শিশুসকলৰ বাবে কোমল, ৰঙীন আৰু আনন্দদায়ক প্ৰাথমিক শিক্ষাৰ বাবে লিটিলষ্টেপছ লাৰ্নিং নিৰ্মাণ কৰা হৈছে।',
      aboutSections: [
        {
          heading: 'আমাৰ লক্ষ্য',
          body: 'খেলৰ জৰিয়তে শিকিলে শিশুৰ কৌতূহল বাঢ়ে। আমি সহজ ডিজিটেল খেল আৰু প্ৰিণ্ট কৰিব পৰা ৱৰ্কশ্বীট একেলগে আগবঢ়াওঁ।',
        },
        {
          heading: 'তিনিটা ভাষাৰ মেলবন্ধন',
          body: 'ইংৰাজী, হিন্দী আৰু অসমীয়াত একেলগে অনুশীলন কৰিলে শিশুৱে নিজৰ মাতৃভাষা আৰু বিদ্যালয়ৰ ভাষা দুয়োটাতে দক্ষতা লাভ কৰে।',
        },
        {
          heading: 'পৰিয়ালৰ বিশ্বাসযোগ্য',
          body: 'কোনো লগইন বা বিজ্ঞাপন অবিহনে এই ৱেবছাইট দ্ৰুতভাৱে আপোনাৰ ব্ৰাউজাৰত চলে।',
        },
      ],
      contactTitle: 'যোগাযোগ কৰক',
      contactLead: 'অভিভাৱক আৰু শিক্ষকসকলৰ পৰামৰ্শ তথা ৱৰ্কশ্বীটৰ ধাৰণা সদায় আদৰণীয়।',
      contactNote: 'অনুগ্ৰহ কৰি বাৰ্তাত শিশুৰ নাম বা ব্যক্তিগত তথ্য নিলিখিব।',
      contactForm: {
        roleLabel: 'মই এজন',
        roleParent: 'অভিভাৱক',
        roleTeacher: 'শিক্ষক',
        roleOther: 'পৰিয়ালৰ সদস্য / অন্যান্য',
        emailLabel: 'আপোনাৰ ইমেইল ঠিকনা',
        messageLabel: 'আপোনাৰ বাৰ্তা',
        messagePlaceholder: 'আপোনাৰ পৰামৰ্শ বা মতামত ইয়াত লিখক...',
        sendButton: 'বাৰ্তা পঠিয়াওক',
        validationError: 'অনুগ্ৰহ কৰি শুদ্ধ ইমেইল আৰু অন্ততঃ ১০টা আখৰৰ বাৰ্তা লিখক।',
        sentTitle: 'বাৰ্তা সংৰক্ষিত হ’ল!',
        sentBody: 'লিখাৰ বাবে ধন্যবাদ। এই ষ্টেটিক সংস্কৰণত আপোনাৰ বাৰ্তা এই ব্ৰাউজাৰত নিশ্চিত কৰা হৈছে।',
        sendAnother: 'আন এটা বাৰ্তা লিখক',
      },
      privacyTitle: 'গোপনীয়তা নীতি',
      privacyLead: 'শিশুৰ সুৰক্ষা আৰু গোপনীয়তা ৰক্ষা কৰাই আমাৰ মূল নীতি।',
      privacySections: [
        {
          heading: 'শিশুৰ ব্যক্তিগত তথ্য সংগ্ৰহ কৰা নহয়',
          body: 'আমি কেতিয়াও শিশুৰ নাম, ফটো, অৱস্থান বা ব্যক্তিগত তথ্য সংগ্ৰহ নকৰোঁ।',
        },
        {
          heading: 'কেৱল স্থানীয় ব্ৰাউজাৰ সংৰক্ষণ',
          body: 'ভাষা পছন্দ আৰু খেলৰ নম্বৰ কেৱল আপোনাৰ ডিভাইচৰ ব্ৰাউজাৰত সংৰক্ষিত থাকে।',
        },
        {
          heading: 'কোনো বিজ্ঞাপন বা ট্ৰেকিং নাই',
          body: 'আমাৰ ৱেবছাইটত কোনো বিজ্ঞাপন বা তৃতীয় পক্ষৰ ট্ৰেকাৰ ব্যৱহাৰ কৰা নহয়।',
        },
      ],
      termsTitle: 'ব্যৱহাৰৰ চৰ্ত',
      termsLead: 'ঘৰত বা বিদ্যালয়ত লিটিলষ্টেপছ লাৰ্নিং ব্যৱহাৰৰ সহজ নীতিসমূহ।',
      termsSections: [
        {
          heading: 'শিক্ষামূলক ব্যৱহাৰ',
          body: 'অভিভাৱক আৰু শিক্ষকসকলে সকলো খেল আৰু প্ৰিণ্ট ৱৰ্কশ্বীট বিনামূলীয়াকৈ শিক্ষাৰ বাবে ব্যৱহাৰ কৰিব পাৰে।',
        },
        {
          heading: 'প্ৰাপ্তবয়স্কৰ তত্ত্বাৱধান',
          body: 'এই মঞ্চ ৪–৮ বছৰীয়া শিশুসকলৰ বাবে অভিভাৱকৰ সংগৰ সৈতে ব্যৱহাৰ কৰিবলৈ তৈয়াৰ কৰা হৈছে।',
        },
        {
          heading: 'ভৱিষ্যতৰ পেকসমূহ',
          body: 'ভৱিষ্যতৰ প্ৰিমিয়াম পেকৰ বিৱৰণ কেৱল তথ্যৰ বাবেহে; বৰ্তমান কোনো মাচুল নাই।',
        },
      ],
    },
  },
};
