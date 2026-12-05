import { LocalizedText } from '../types/learning';

export interface VisualQuizItem {
  id: string;
  visual: string;
  visualSub?: string;
  prompt: LocalizedText;
  options: { id: string; emoji: string; label: LocalizedText }[];
  correctId: string;
  fact: LocalizedText;
}

export const SIZES_DIRECTIONS_BANK: VisualQuizItem[] = [
  {
    id: 'sd-1',
    visual: '🐘   vs   🐭',
    prompt: { en: 'Which animal is BIGGER?', hi: 'कौन-सा जानवर बड़ा है?', as: 'কোনটো প্ৰাণী ডাঙৰ?' },
    options: [
      { id: 'elephant', emoji: '🐘', label: { en: 'Elephant (Big)', hi: 'हाथी (बड़ा)', as: 'হাতী (ডাঙৰ)' } },
      { id: 'mouse', emoji: '🐭', label: { en: 'Mouse (Small)', hi: 'चूहा (छोटा)', as: 'নিগনি (সৰু)' } },
    ],
    correctId: 'elephant',
    fact: { en: 'An elephant is big and a mouse is tiny!', hi: 'हाथी बड़ा और चूहा छोटा होता है।', as: 'হাতী ডাঙৰ আৰু নিগনি সৰু।' },
  },
  {
    id: 'sd-2',
    visual: '🦒   vs   🐇',
    prompt: { en: 'Which animal is TALLER?', hi: 'कौन-सा जानवर ज़्यादा लंबा है?', as: 'কোনটো প্ৰাণী বেছি ওখ?' },
    options: [
      { id: 'giraffe', emoji: '🦒', label: { en: 'Giraffe (Tall)', hi: 'जिराफ़ (लंबा)', as: 'জিৰাফ (ওখ)' } },
      { id: 'rabbit', emoji: '🐇', label: { en: 'Rabbit (Short)', hi: 'खरगोश (छोटा)', as: 'খৰগোচ (চাপৰ)' } },
    ],
    correctId: 'giraffe',
    fact: { en: 'Giraffes have long necks to reach high tree leaves.', hi: 'जिराफ़ की लंबी गर्दन होती है।', as: 'জিৰাফৰ ডিঙি বহুত দীঘল!' },
  },
  {
    id: 'sd-3',
    visual: '⬆️  ☁️  ☀️',
    prompt: { en: 'Where do we look to see clouds and birds flying?', hi: 'बादल और उड़ते पक्षी देखने के लिए हम किधर देखते हैं?', as: 'মেঘ আৰু উৰা চৰাই চাবলৈ আমি কলৈ চাওঁ?' },
    options: [
      { id: 'up', emoji: '⬆️', label: { en: 'UP in the sky', hi: 'ऊपर आसमान में', as: 'ওপৰলৈ আকাশত' } },
      { id: 'down', emoji: '⬇️', label: { en: 'DOWN on the floor', hi: 'नीचे ज़मीन पर', as: 'তললৈ মাটিত' } },
    ],
    correctId: 'up',
    fact: { en: 'Clouds and sun are UP above us!', hi: 'बादल और सूरज हमारे ऊपर होते हैं।', as: 'মেঘ আৰু বেলি আমাৰ ওপৰত থাকে।' },
  },
  {
    id: 'sd-4',
    visual: '🐟  🫧  🥣',
    prompt: { en: 'Where is the little fish swimming?', hi: 'छोटी मछली कहाँ तैर रही है?', as: 'সৰু মাছটো ক’ত সাঁতুৰিছে?' },
    options: [
      { id: 'inside', emoji: '📥', label: { en: 'INSIDE the bowl', hi: 'बाउल के अंदर', as: 'পাত্রৰ ভিতৰত' } },
      { id: 'outside', emoji: '📤', label: { en: 'OUTSIDE the bowl', hi: 'बाउल के बाहर', as: 'পাত্রৰ বাহিৰত' } },
    ],
    correctId: 'inside',
    fact: { en: 'Fish stay safe INSIDE the water.', hi: 'मछली पानी के अंदर रहती है।', as: 'মাছ পানীৰ ভিতৰত সুৰক্ষিত থাকে।' },
  },
  {
    id: 'sd-5',
    visual: '🚂🚃🚃🚃  vs  🚗',
    prompt: { en: 'Which vehicle is LONGER?', hi: 'कौन-सा वाहन ज़्यादा लंबा है?', as: 'কোনখন গাড়ী বেছি দীঘল?' },
    options: [
      { id: 'train', emoji: '🚂', label: { en: 'Train (Long)', hi: 'रेलगाड़ी (लंबी)', as: 'ৰেলগাড়ী (দীঘল)' } },
      { id: 'car', emoji: '🚗', label: { en: 'Car (Short)', hi: 'कार (छोटी)', as: 'গাড়ী (চুটি)' } },
    ],
    correctId: 'train',
    fact: { en: 'A train has many coaches joined together so it is very long.', hi: 'रेलगाड़ी में कई डिब्बे होते हैं, इसलिए वह लंबी होती है।', as: 'ৰেলগাড়ীত বহুতো ডবা থাকে বাবে ই বহুত দীঘল।' },
  },
  {
    id: 'sd-6',
    visual: '➡️  👉  🏠',
    prompt: { en: 'Which way is the green arrow pointing?', hi: 'तीर किस दिशा में इशारा कर रहा है?', as: 'কাঁড়ডাল কোন দিশে আছে?' },
    options: [
      { id: 'right', emoji: '➡️', label: { en: 'Right', hi: 'दाएँ (Right)', as: 'সোঁফালে' } },
      { id: 'left', emoji: '⬅️', label: { en: 'Left', hi: 'बाएँ (Left)', as: 'বাওঁফালে' } },
    ],
    correctId: 'right',
    fact: { en: 'This arrow points to the RIGHT toward the house.', hi: 'यह तीर दाईं ओर घर की तरफ दिखा रहा है।', as: 'এই কাঁড়ডালে সোঁফালে ঘৰটোলৈ দেখুৱাইছে।' },
  },
];

export const FRUITS_VEG_NATURE_BANK: VisualQuizItem[] = [
  {
    id: 'fvn-1',
    visual: '🥭',
    prompt: { en: 'What group does a sweet Mango belong to?', hi: 'मीठा आम किस समूह में आता है?', as: 'মিঠা আম কোনটো ভাগত পৰে?' },
    options: [
      { id: 'fruit', emoji: '🍎', label: { en: 'Fruit', hi: 'फल', as: 'ফল' } },
      { id: 'vegetable', emoji: '🥕', label: { en: 'Vegetable', hi: 'सब्ज़ी', as: 'পাচলি' } },
      { id: 'bird', emoji: '🦜', label: { en: 'Bird', hi: 'पक्षी', as: 'চৰাই' } },
      { id: 'insect', emoji: '🐝', label: { en: 'Insect', hi: 'कीड़ा', as: 'পতংগ' } },
    ],
    correctId: 'fruit',
    fact: { en: 'Mango is a juicy summer fruit!', hi: 'आम फलों का राजा है।', as: 'আম এটা সুস্বাদু গ্ৰীষ্মকালীন ফল!' },
  },
  {
    id: 'fvn-2',
    visual: '🥕',
    prompt: { en: 'What is a crunchy orange Carrot?', hi: 'कुरकुरी नारंगी गाजर क्या है?', as: 'মচমচীয়া কমলা গাজৰ কি?' },
    options: [
      { id: 'fruit', emoji: '🍇', label: { en: 'Fruit', hi: 'फल', as: 'ফল' } },
      { id: 'vegetable', emoji: '🥦', label: { en: 'Vegetable', hi: 'सब्ज़ी', as: 'পাচলি' } },
      { id: 'bird', emoji: '🦚', label: { en: 'Bird', hi: 'पक्षी', as: 'চৰাই' } },
      { id: 'insect', emoji: '🦋', label: { en: 'Insect', hi: 'कीड़ा', as: 'পতংগ' } },
    ],
    correctId: 'vegetable',
    fact: { en: 'Carrots are root vegetables that help our eyes stay strong.', hi: 'गाजर एक पौष्टिक सब्ज़ी है जो आँखों के लिए अच्छी है।', as: 'গাজৰ এবিধ পুষ্টিকৰ পাচলি যি চকুৰ বাবে খুব ভাল।' },
  },
  {
    id: 'fvn-3',
    visual: '🦚',
    prompt: { en: 'Peacock has colourful feathers and wings. It is a...', hi: 'मोर के रंगीन पंख होते हैं। यह क्या है?', as: 'ময়ূৰৰ ৰঙীন পাখি আছে। ই কি?' },
    options: [
      { id: 'bird', emoji: '🐦', label: { en: 'Bird', hi: 'पक्षी', as: 'চৰাই' } },
      { id: 'insect', emoji: '🐞', label: { en: 'Insect', hi: 'कीड़ा', as: 'পতংগ' } },
      { id: 'fruit', emoji: '🍌', label: { en: 'Fruit', hi: 'फल', as: 'ফল' } },
      { id: 'vegetable', emoji: '🍅', label: { en: 'Vegetable', hi: 'सब्ज़ी', as: 'পাচলি' } },
    ],
    correctId: 'bird',
    fact: { en: 'The peacock is India’s national bird!', hi: 'मोर भारत का राष्ट्रीय पक्षी है।', as: 'ময়ূৰ ভাৰতৰ ৰাষ্ট্ৰীয় চৰাই!' },
  },
  {
    id: 'fvn-4',
    visual: '🦋',
    prompt: { en: 'A Butterfly has 6 tiny legs and fluttering wings. It is an...', hi: 'तितली के 6 छोटे पैर और सुंदर पंख होते हैं। यह क्या है?', as: 'পখিলাৰ ৬টা সৰু ঠেং আৰু পাখি আছে। ই কি?' },
    options: [
      { id: 'insect', emoji: '🐝', label: { en: 'Insect', hi: 'कीट / कीड़ा', as: 'পতংগ' } },
      { id: 'bird', emoji: '🦉', label: { en: 'Bird', hi: 'पक्षी', as: 'চৰাই' } },
      { id: 'vegetable', emoji: '🥔', label: { en: 'Vegetable', hi: 'सब्ज़ी', as: 'পাচলি' } },
      { id: 'fruit', emoji: '🍉', label: { en: 'Fruit', hi: 'फल', as: 'ফল' } },
    ],
    correctId: 'insect',
    fact: { en: 'Butterflies and ladybugs are gentle garden insects.', hi: 'तितली और मधुमक्खी बगीचे के मित्र कीट हैं।', as: 'পখিলা আৰু মৌমাখি বাগিচাৰ উপকাৰী পতংগ।' },
  },
  {
    id: 'fvn-5',
    visual: '🥦',
    prompt: { en: 'Which group does green Broccoli belong to?', hi: 'हरी ब्रोकली किस समूह में आती है?', as: 'সেউজীয়া ব্ৰকলি কোনটো ভাগত পৰে?' },
    options: [
      { id: 'vegetable', emoji: '🥬', label: { en: 'Vegetable', hi: 'सब्ज़ी', as: 'পাচলি' } },
      { id: 'fruit', emoji: '🍓', label: { en: 'Fruit', hi: 'फल', as: 'ফল' } },
      { id: 'bird', emoji: '🦆', label: { en: 'Bird', hi: 'पक्षी', as: 'চৰাই' } },
      { id: 'insect', emoji: '🐜', label: { en: 'Insect', hi: 'कीट', as: 'পতংগ' } },
    ],
    correctId: 'vegetable',
    fact: { en: 'Green vegetables help our body grow strong.', hi: 'हरी सब्ज़ियाँ हमें ताकतवर बनाती हैं।', as: 'সেউজীয়া পাচলিয়ে আমাৰ শৰীৰ শক্তিশালী কৰে।' },
  },
  {
    id: 'fvn-6',
    visual: '🐞',
    prompt: { en: 'A red spotted Ladybug is a...', hi: 'लाल धब्बेदार लेडीबग क्या है?', as: 'ৰঙা ফোঁট থকা লেডিবাগ কি?' },
    options: [
      { id: 'insect', emoji: '🦗', label: { en: 'Insect', hi: 'कीट', as: 'পতংগ' } },
      { id: 'bird', emoji: '🦜', label: { en: 'Bird', hi: 'पक्षी', as: 'চৰাই' } },
      { id: 'fruit', emoji: '🍎', label: { en: 'Fruit', hi: 'फल', as: 'ফল' } },
      { id: 'vegetable', emoji: '🍆', label: { en: 'Vegetable', hi: 'सब्ज़ी', as: 'পাচলি' } },
    ],
    correctId: 'insect',
    fact: { en: 'Ladybugs protect garden plants!', hi: 'लेडीबग बगीचे के पौधों की रक्षा करती है।', as: 'লেডিবাগে বাগিচাৰ গছবোৰক ৰক্ষা কৰে!' },
  },
];

export const TRANSPORT_BANK: VisualQuizItem[] = [
  {
    id: 'tr-1',
    visual: '✈️',
    prompt: { en: 'Where does an Aeroplane travel?', hi: 'हवाई जहाज़ कहाँ चलता है?', as: 'উৰাজাহাজ ক’ত চলে?' },
    options: [
      { id: 'air', emoji: '☁️', label: { en: 'Air Transport', hi: 'हवाई यातायात', as: 'আকাশী পথ' } },
      { id: 'land', emoji: '🛣️', label: { en: 'Land Transport', hi: 'ज़मीन यातायात', as: 'স্থলপথ' } },
      { id: 'water', emoji: '🌊', label: { en: 'Water Transport', hi: 'जल यातायात', as: 'জলপথ' } },
    ],
    correctId: 'air',
    fact: { en: 'Aeroplanes fly high above the clouds!', hi: 'हवाई जहाज़ आसमान में बहुत ऊँचा उड़ता है।', as: 'উৰাজাহাজ আকাশত মেঘৰ ওপৰেৰে উৰে!' },
  },
  {
    id: 'tr-2',
    visual: '⛵',
    prompt: { en: 'Where does a Sailboat travel?', hi: 'नाव कहाँ चलती है?', as: 'নাও ক’ত চলে?' },
    options: [
      { id: 'water', emoji: '🌊', label: { en: 'Water Transport', hi: 'जल यातायात', as: 'জলপথ' } },
      { id: 'land', emoji: '🛣️', label: { en: 'Land Transport', hi: 'ज़मीन यातायात', as: 'স্থলপথ' } },
      { id: 'air', emoji: '☁️', label: { en: 'Air Transport', hi: 'हवाई यातायात', as: 'আকাশী পথ' } },
    ],
    correctId: 'water',
    fact: { en: 'Boats and ships sail smoothly across rivers and seas.', hi: 'नाव और जहाज़ नदियों और समुद्रों में चलते हैं।', as: 'নাও আৰু জাহাজ নৈ আৰু সাগৰত চলে।' },
  },
  {
    id: 'tr-3',
    visual: '🚂',
    prompt: { en: 'Where does a Train travel?', hi: 'रेलगाड़ी कहाँ चलती है?', as: 'ৰেলগাড়ী ক’ত চলে?' },
    options: [
      { id: 'land', emoji: '🛤️', label: { en: 'Land (Railway Track)', hi: 'ज़मीन (पटरी पर)', as: 'স্থলপথ (ৰেল আলি)' } },
      { id: 'water', emoji: '🌊', label: { en: 'Water', hi: 'पानी में', as: 'পানীত' } },
      { id: 'air', emoji: '☁️', label: { en: 'Air', hi: 'हवा में', as: 'আকাশত' } },
    ],
    correctId: 'land',
    fact: { en: 'Trains roll on steel tracks across towns and hills!', hi: 'रेलगाड़ी लोहे की पटरियों पर चलती है।', as: 'ৰেলগাড়ী লোহাৰ ৰেল আলিৰ ওপৰেৰে চলে।' },
  },
  {
    id: 'tr-4',
    visual: '🚲',
    prompt: { en: 'A Bicycle has two wheels and needs pedalling. It is...', hi: 'साइकिल में दो पहिए होते हैं। यह कौन-सा यातायात है?', as: 'চাইকেলৰ দুটা চকা থাকে। ই কোনটো পথৰ বাহন?' },
    options: [
      { id: 'land', emoji: '🛣️', label: { en: 'Land Transport', hi: 'ज़मीन यातायात', as: 'স্থলপথ' } },
      { id: 'water', emoji: '🌊', label: { en: 'Water Transport', hi: 'जल यातायात', as: 'জলপথ' } },
      { id: 'air', emoji: '☁️', label: { en: 'Air Transport', hi: 'हवाई यातायात', as: 'আকাশী পথ' } },
    ],
    correctId: 'land',
    fact: { en: 'Bicycles are clean, healthy, and make zero smoke!', hi: 'साइकिल से प्रदूषण नहीं होता और सेहत भी अच्छी रहती है।', as: 'চাইকেলে ধোঁৱা নুলায় আৰু শৰীৰৰ ব্যায়াম হয়!' },
  },
  {
    id: 'tr-5',
    visual: '🚁',
    prompt: { en: 'A Helicopter lifts straight up with spinning blades. It is...', hi: 'हेलीकॉप्टर ऊपर पंखों से उड़ता है। यह क्या है?', as: 'হেলিকপ্টাৰ কোন পথৰ বাহন?' },
    options: [
      { id: 'air', emoji: '☁️', label: { en: 'Air Transport', hi: 'हवाई यातायात', as: 'আকাশী পথ' } },
      { id: 'water', emoji: '🌊', label: { en: 'Water Transport', hi: 'जल यातायात', as: 'জলপথ' } },
      { id: 'land', emoji: '🛣️', label: { en: 'Land Transport', hi: 'ज़मीन यातायात', as: 'স্থলপথ' } },
    ],
    correctId: 'air',
    fact: { en: 'Helicopters can fly to high mountains and help people.', hi: 'हेलीकॉप्टर पहाड़ों तक भी आसानी से पहुँच सकता है।', as: 'হেলিকপ্টাৰ ওখ পাহাৰলৈও সহজে যাব পাৰে।' },
  },
];

export const BODY_FIVE_SENSES_BANK: VisualQuizItem[] = [
  {
    id: 'bs-1',
    visual: '👀  🌈',
    prompt: { en: 'Which body part helps us SEE a colourful rainbow?', hi: 'इंद्रधनुष देखने में कौन-सा अंग मदद करता है?', as: 'ৰামধেনু চাবলৈ কোনটো অংগই সহায় কৰে?' },
    options: [
      { id: 'eyes', emoji: '👀', label: { en: 'Eyes (Sight)', hi: 'आँखें (देखना)', as: 'চকু (দৃষ্টি)' } },
      { id: 'ears', emoji: '👂', label: { en: 'Ears (Hear)', hi: 'कान (सुनना)', as: 'কাণ (শ্ৰৱণ)' } },
      { id: 'nose', emoji: '👃', label: { en: 'Nose (Smell)', hi: 'नाक (सूँघना)', as: 'নাক (ঘ্ৰাণ)' } },
      { id: 'hands', emoji: '🖐️', label: { en: 'Hands (Touch)', hi: 'हाथ (छूना)', as: 'হাত (স্পৰ্শ)' } },
    ],
    correctId: 'eyes',
    fact: { en: 'Our eyes let us read picture books and see colours.', hi: 'आँखों से हम रंग, चित्र और किताबें देखते हैं।', as: 'চকুৰে আমি ৰং, ছবি আৰু কিতাপ চাওঁ।' },
  },
  {
    id: 'bs-2',
    visual: '🌹  💨',
    prompt: { en: 'Which sense organ helps us SMELL a sweet rose?', hi: 'गुलाब की खुशबू सूँघने में कौन मदद करता है?', as: 'গোলাপ ফুলৰ সুগন্ধি ল’বলৈ কোনটো অংগ ব্যৱহাৰ কৰোঁ?' },
    options: [
      { id: 'nose', emoji: '👃', label: { en: 'Nose', hi: 'नाक', as: 'নাক' } },
      { id: 'ears', emoji: '👂', label: { en: 'Ears', hi: 'कान', as: 'কাণ' } },
      { id: 'tongue', emoji: '👅', label: { en: 'Tongue', hi: 'जीभ', as: 'জিভা' } },
      { id: 'feet', emoji: '🦶', label: { en: 'Feet', hi: 'पैर', as: 'ভৰি' } },
    ],
    correctId: 'nose',
    fact: { en: 'Our nose helps us breathe and smell flowers and warm food.', hi: 'नाक से हम साँस लेते हैं और खुशबू सूँघते हैं।', as: 'নাকেৰে আমি উশাহ লওঁ আৰু গোন্ধ পাওঁ।' },
  },
  {
    id: 'bs-3',
    visual: '🥭  🍨',
    prompt: { en: 'Which organ helps us TASTE sweet mango or sour lemon?', hi: 'मीठे आम या खट्टे नींबू का स्वाद किससे पता चलता है?', as: 'মিঠা আম বা টেঙা নেমুৰ সোৱাদ কেনেকৈ পাওঁ?' },
    options: [
      { id: 'tongue', emoji: '👅', label: { en: 'Tongue', hi: 'जीभ', as: 'জিভা' } },
      { id: 'eyes', emoji: '👀', label: { en: 'Eyes', hi: 'आँखें', as: 'চকু' } },
      { id: 'nose', emoji: '👃', label: { en: 'Nose', hi: 'नाक', as: 'নাক' } },
      { id: 'ears', emoji: '👂', label: { en: 'Ears', hi: 'कान', as: 'কাণ' } },
    ],
    correctId: 'tongue',
    fact: { en: 'Our tongue has tiny taste buds!', hi: 'जीभ पर स्वाद पहचानने वाली कलिकाएँ होती हैं।', as: 'জিভাৰ সহায়ত আমি মিঠা, টেঙা আৰু নিমখীয়া সোৱাদ পাওঁ।' },
  },
  {
    id: 'bs-4',
    visual: '🧸  ❄️',
    prompt: { en: 'Which sense helps us FEEL if a teddy bear is soft or ice is cold?', hi: 'टेडी बियर मुलायम है या बर्फ़ ठंडी — यह किससे पता चलता है?', as: 'টেডি কোমল নে বৰফ ঠাণ্ডা — আমি কেনেকৈ অনুভৱ কৰোঁ?' },
    options: [
      { id: 'skin', emoji: '🖐️', label: { en: 'Skin & Hands (Touch)', hi: 'त्वचा और हाथ (छूना)', as: 'ছাল আৰু হাত (স্পৰ্শ)' } },
      { id: 'ears', emoji: '👂', label: { en: 'Ears', hi: 'कान', as: 'কাণ' } },
      { id: 'nose', emoji: '👃', label: { en: 'Nose', hi: 'नाक', as: 'নাক' } },
      { id: 'eyes', emoji: '👀', label: { en: 'Eyes', hi: 'आँखें', as: 'চকু' } },
    ],
    correctId: 'skin',
    fact: { en: 'Our skin covers our whole body and helps us feel touch.', hi: 'हमारी त्वचा हमें ठंडा, गरम और मुलायम महसूस कराती है।', as: 'ছালৰ সহায়ত আমি ঠাণ্ডা, গৰম আৰু কোমল অনুভৱ কৰোঁ।' },
  },
  {
    id: 'bs-5',
    visual: '🎵  🐦',
    prompt: { en: 'Which body part helps us HEAR music and friendly voices?', hi: 'संगीत और पक्षियों की आवाज़ सुनने में कौन मदद करता है?', as: 'গান আৰু চৰাইৰ মাত শুনিবলৈ কোনে সহায় কৰে?' },
    options: [
      { id: 'ears', emoji: '👂', label: { en: 'Ears', hi: 'कान', as: 'কাণ' } },
      { id: 'tongue', emoji: '👅', label: { en: 'Tongue', hi: 'जीभ', as: 'জিভা' } },
      { id: 'nose', emoji: '👃', label: { en: 'Nose', hi: 'नाक', as: 'নাক' } },
      { id: 'hands', emoji: '🖐️', label: { en: 'Hands', hi: 'हाथ', as: 'হাত' } },
    ],
    correctId: 'ears',
    fact: { en: 'Our ears catch sound waves so we can listen and learn.', hi: 'कान हमें मधुर आवाज़ें और कहानियाँ सुनने में मदद करते हैं।', as: 'কাণেৰে আমি সুৰীয়া গান আৰু সাধু কথা শুনো।' },
  },
];

export const SEASONS_WEATHER_BANK: VisualQuizItem[] = [
  {
    id: 'sw-1',
    visual: '☀️  🍉  🧢',
    prompt: { en: 'It is bright and warm, and we enjoy juicy watermelon. Which season is it?', hi: 'जब तेज़ धूप होती है और हम तरबूज़ खाते हैं, वह कौन-सा मौसम है?', as: 'প্ৰখৰ ৰ’দ দিয়ে আৰু আমি তৰমুজ খাওঁ — এইটো কি ঋতু?' },
    options: [
      { id: 'summer', emoji: '☀️', label: { en: 'Summer', hi: 'गर्मी (Summer)', as: 'গ্ৰীষ্মকাল' } },
      { id: 'winter', emoji: '❄️', label: { en: 'Winter', hi: 'सर्दी (Winter)', as: 'শীতকাল' } },
      { id: 'monsoon', emoji: '🌧️', label: { en: 'Monsoon / Rainy', hi: 'बरसात (Monsoon)', as: 'বৰ্ষাকাল' } },
    ],
    correctId: 'summer',
    fact: { en: 'In Summer we wear light cotton clothes and drink plenty of water.', hi: 'गर्मी में हम हल्के सूती कपड़े पहनते हैं और खूब पानी पीते हैं।', as: 'গ্ৰীষ্মকালত পাতল কপাহী কাপোৰ পিন্ধি যথেষ্ট পানী খাব লাগে।' },
  },
  {
    id: 'sw-2',
    visual: '🌧️  ☂️  🐸',
    prompt: { en: 'Dark clouds bring showers and frogs croak happily. Which season is this?', hi: 'काले बादलों से बारिश होती है और छाते निकल आते हैं। यह कौन-सा मौसम है?', as: 'ক’লা মেঘৰ পৰা বৰষুণ পৰে আৰু ভেকুলীয়ে টোৰটোৰায় — কি ঋতু?' },
    options: [
      { id: 'monsoon', emoji: '🌧️', label: { en: 'Monsoon / Rainy', hi: 'बरसात', as: 'বৰ্ষাকাল' } },
      { id: 'summer', emoji: '☀️', label: { en: 'Summer', hi: 'गर्मी', as: 'গ্ৰীষ্মকাল' } },
      { id: 'winter', emoji: '🧣', label: { en: 'Winter', hi: 'सर्दी', as: 'শীতকাল' } },
    ],
    correctId: 'monsoon',
    fact: { en: 'Monsoon rain fills rivers and makes fields lush green!', hi: 'बरसात से खेत और पेड़-पौधे हरे-भरे हो जाते हैं।', as: 'বৰ্ষাকালৰ বৰষুণে নৈ-বিল ভৰাই তোলে আৰু গছ সেউজীয়া কৰে!' },
  },
  {
    id: 'sw-3',
    visual: '🧣  🧤  ❄️',
    prompt: { en: 'The air feels chilly and we wear cosy sweaters and scarves. Which season?', hi: 'जब ठंडी हवा चलती है और हम स्वेटर पहनते हैं, वह कौन-सा मौसम है?', as: 'ঠাণ্ডা বতাহ বয় আৰু আমি চুৱেটাৰ পিন্ধো — এইটো কি ঋতু?' },
    options: [
      { id: 'winter', emoji: '❄️', label: { en: 'Winter', hi: 'सर्दी', as: 'শীতকাল' } },
      { id: 'summer', emoji: '☀️', label: { en: 'Summer', hi: 'गर्मी', as: 'গ্ৰীষ্মকাল' } },
      { id: 'spring', emoji: '🌸', label: { en: 'Spring', hi: 'वसंत', as: 'বসন্তকাল' } },
    ],
    correctId: 'winter',
    fact: { en: 'Woollen sweaters and warm soup keep us cosy in Winter.', hi: 'सर्दी में ऊनी कपड़े हमें गरम रखते हैं।', as: 'শীতকালত ঊণৰ কাপোৰে আমাক উম দিয়ে।' },
  },
  {
    id: 'sw-4',
    visual: '🌸  🦋  🐦',
    prompt: { en: 'New flowers bloom everywhere and butterflies dance. Which pleasant season?', hi: 'चारों ओर नए फूल खिलते हैं और तितलियाँ उड़ती हैं। यह कौन-सा मौसम है?', as: 'চাৰিওফালে নতুন ফুল ফুলে আৰু পখিলা উৰে — এইটো কি ঋতু?' },
    options: [
      { id: 'spring', emoji: '🌸', label: { en: 'Spring', hi: 'वसंत', as: 'বসন্তকাল' } },
      { id: 'winter', emoji: '❄️', label: { en: 'Winter', hi: 'सर्दी', as: 'শীতকাল' } },
      { id: 'monsoon', emoji: '🌧️', label: { en: 'Monsoon', hi: 'बरसात', as: 'বৰ্ষাকাল' } },
    ],
    correctId: 'spring',
    fact: { en: 'Spring is neither too hot nor too cold — flowers love it!', hi: 'वसंत ऋतु में मौसम सुहावना होता है और हर तरफ फूल खिलते हैं।', as: 'বসন্তকালত বতৰ খুব ধুনীয়া হয় আৰু ৰঙালী বিহু আহে!' },
  },
];

export interface PlanetInfo {
  id: string;
  name: LocalizedText;
  color: string;
  sizePx: number;
  ring?: boolean;
  funFact: LocalizedText;
}

export const SOLAR_SYSTEM_PLANETS: PlanetInfo[] = [
  { id: 'mercury', name: { en: 'Mercury', hi: 'बुध', as: 'বুধ' }, color: '#94A3B8', sizePx: 18, funFact: { en: 'Smallest planet and closest to the Sun!', hi: 'सबसे छोटा और सूरज के सबसे पास ग्रह।', as: 'আটাইতকৈ সৰু আৰু সূৰ্যৰ সবাতোকৈ ওচৰৰ গ্ৰহ।' } },
  { id: 'venus', name: { en: 'Venus', hi: 'शुक्र', as: 'শুক্ৰ' }, color: '#F59E0B', sizePx: 24, funFact: { en: 'Brightest planet shining like a morning star.', hi: 'आसमान में सबसे चमकदार ग्रह।', as: 'আকাশত আটাইতকৈ উজ্জ্বল গ্ৰহ।' } },
  { id: 'earth', name: { en: 'Earth', hi: 'पृथ्वी', as: 'পৃথিৱী' }, color: '#38BDF8', sizePx: 26, funFact: { en: 'Our blue-and-green home with water, air, and life!', hi: 'हमारा नीला-हरा घर जहाँ पानी, हवा और जीवन है।', as: 'আমাৰ নীলা-সেউজীয়া ঘৰ য’ত পানী, বতাহ আৰু জীৱন আছে!' } },
  { id: 'mars', name: { en: 'Mars', hi: 'मंगल', as: 'মংগল' }, color: '#EF4444', sizePx: 22, funFact: { en: 'Called the Red Planet because of its rusty red dust.', hi: 'लाल मिट्टी के कारण इसे लाल ग्रह कहते हैं।', as: 'ৰঙা ধূলিৰ বাবে ইয়াক ৰঙা গ্ৰহ বুলি কোৱা হয়।' } },
  { id: 'jupiter', name: { en: 'Jupiter', hi: 'बृहस्पति', as: 'বৃহস্পতি' }, color: '#F97316', sizePx: 40, funFact: { en: 'The biggest giant planet in our Solar System!', hi: 'सौरमंडल का सबसे बड़ा ग्रह।', as: 'আমাৰ সৌৰজগতৰ আটাইতকৈ ডাঙৰ গ্ৰহ!' } },
  { id: 'saturn', name: { en: 'Saturn', hi: 'शनि', as: 'শনি' }, color: '#FACC15', sizePx: 34, ring: true, funFact: { en: 'Famous for its sparkling icy rings!', hi: 'अपने सुंदर चमकदार छल्लों के लिए प्रसिद्ध।', as: 'নিজৰ ধুনীয়া আঙুঠিৰ বাবে জনাজাত!' } },
  { id: 'uranus', name: { en: 'Uranus', hi: 'अरुण', as: 'ইউৰেনাচ' }, color: '#67E8F9', sizePx: 28, funFact: { en: 'An icy pale-blue planet that rolls on its side.', hi: 'बर्फ़ीला हल्का नीला ग्रह।', as: 'বৰফেৰে ভৰা পাতল নীলা গ্ৰহ।' } },
  { id: 'neptune', name: { en: 'Neptune', hi: 'वरुण', as: 'নেপচুন' }, color: '#3B82F6', sizePx: 28, funFact: { en: 'The farthest deep-blue windy planet from the Sun.', hi: 'सूरज से सबसे दूर गहरा नीला ग्रह।', as: 'সূৰ্যৰ পৰা আটাইতকৈ দূৰৰ গাঢ় নীলা গ্ৰহ।' } },
];

export const SOLAR_SYSTEM_QUIZ: VisualQuizItem[] = [
  {
    id: 'sol-1',
    visual: '🌍',
    prompt: { en: 'Which planet is our home with oceans, trees, and animals?', hi: 'हमारा घर कौन-सा ग्रह है जहाँ पेड़, नदियाँ और हम रहते हैं?', as: 'আমি বাস কৰা গ্ৰহটোৰ নাম কি?' },
    options: [
      { id: 'earth', emoji: '🌍', label: { en: 'Earth', hi: 'पृथ्वी', as: 'পৃথিৱী' } },
      { id: 'mars', emoji: '🔴', label: { en: 'Mars', hi: 'मंगल', as: 'মংগল' } },
      { id: 'saturn', emoji: '🪐', label: { en: 'Saturn', hi: 'शनि', as: 'শনি' } },
    ],
    correctId: 'earth',
    fact: { en: 'Earth is the third planet from the Sun — our special home!', hi: 'पृथ्वी सूरज से तीसरा ग्रह है।', as: 'পৃথিৱী সূৰ্যৰ পৰা তৃতীয়টো গ্ৰহ!' },
  },
  {
    id: 'sol-2',
    visual: '🪐',
    prompt: { en: 'Which planet wears giant shiny rings around it?', hi: 'किस ग्रह के चारों ओर बड़े चमकदार छल्ले (Rings) होते हैं?', as: 'কোনটো গ্ৰহৰ চাৰিওফালে ধুনীয়া আঙুঠি আছে?' },
    options: [
      { id: 'saturn', emoji: '🪐', label: { en: 'Saturn', hi: 'शनि', as: 'শনি' } },
      { id: 'mercury', emoji: '⚪', label: { en: 'Mercury', hi: 'बुध', as: 'বুধ' } },
      { id: 'mars', emoji: '🔴', label: { en: 'Mars', hi: 'मंगल', as: 'মংগল' } },
    ],
    correctId: 'saturn',
    fact: { en: 'Saturn’s bright rings are made of ice and sparkling rocks.', hi: 'शनि के छल्ले बर्फ़ और छोटे पत्थरों से बने हैं।', as: 'শনি গ্ৰহৰ আঙুঠিবোৰ বৰফ আৰু শিলৰ টুকুৰাৰে গঠিত।' },
  },
  {
    id: 'sol-3',
    visual: '🔴',
    prompt: { en: 'Which planet is known as the Red Planet?', hi: 'किस ग्रह को "लाल ग्रह" कहा जाता है?', as: 'কোনটো গ্ৰহক ৰঙা গ্ৰহ বুলি কোৱা হয়?' },
    options: [
      { id: 'mars', emoji: '🔴', label: { en: 'Mars', hi: 'मंगल', as: 'মংগল' } },
      { id: 'neptune', emoji: '🔵', label: { en: 'Neptune', hi: 'वरुण', as: 'নেপচুন' } },
      { id: 'jupiter', emoji: '🟠', label: { en: 'Jupiter', hi: 'बृहस्पति', as: 'বৃহস্পতি' } },
    ],
    correctId: 'mars',
    fact: { en: 'Mars looks red because of iron dust on its surface.', hi: 'मंगल ग्रह की मिट्टी लाल दिखती है।', as: 'মংগল গ্ৰহৰ মাটি ৰঙা ধূলিৰে ভৰা।' },
  },
  {
    id: 'sol-4',
    visual: '☀️',
    prompt: { en: 'What bright star sits at the centre of our Solar System and gives us light?', hi: 'हमारे सौरमंडल के केंद्र में कौन-सा चमकता तारा है जो हमें रोशनी देता है?', as: 'আমাৰ সৌৰজগতৰ মাজত থকা কোনটো নক্ষত্ৰই আমাক পোহৰ দিয়ে?' },
    options: [
      { id: 'sun', emoji: '☀️', label: { en: 'The Sun', hi: 'सूरज', as: 'সূৰ্য' } },
      { id: 'moon', emoji: '🌙', label: { en: 'The Moon', hi: 'चाँद', as: 'চন্দ্ৰ' } },
      { id: 'venus', emoji: '✨', label: { en: 'Venus', hi: 'शुक्र', as: 'শুক্ৰ' } },
    ],
    correctId: 'sun',
    fact: { en: 'All 8 planets travel around the warm, bright Sun!', hi: 'सभी 8 ग्रह सूरज के चारों ओर घूमते हैं।', as: 'সকলো ৮টা গ্ৰহই সূৰ্যৰ চাৰিওফালে ঘূৰে!' },
  },
  {
    id: 'sol-5',
    visual: '🟠',
    prompt: { en: 'Which is the BIGGEST planet in our Solar System?', hi: 'सौरमंडल का सबसे बड़ा ग्रह कौन-सा है?', as: 'সৌৰজগতৰ আটাইতকৈ ডাঙৰ গ্ৰহ কোনটো?' },
    options: [
      { id: 'jupiter', emoji: '🟠', label: { en: 'Jupiter', hi: 'बृहस्पति', as: 'বৃহস্পতি' } },
      { id: 'mercury', emoji: '⚪', label: { en: 'Mercury', hi: 'बुध', as: 'বুধ' } },
      { id: 'earth', emoji: '🌍', label: { en: 'Earth', hi: 'पृथ्वी', as: 'পৃথিৱী' } },
    ],
    correctId: 'jupiter',
    fact: { en: 'Jupiter is so huge that over 1,000 Earths could fit inside it!', hi: 'बृहस्पति सौरमंडल का सबसे विशाल ग्रह है।', as: 'বৃহস্পতি সৌৰজগতৰ আটাইতকৈ বিশাল গ্ৰহ!' },
  },
];

export const LIVING_PLANTS_HABITATS_BANK: VisualQuizItem[] = [
  {
    id: 'lph-1',
    visual: '🐶  vs  🪨',
    prompt: { en: 'Which one is a LIVING thing that eats, grows, and plays?', hi: 'इनमें से कौन-सी जीवित (Living) चीज़ है जो खाती और बढ़ती है?', as: 'তলৰ কোনটো জীৱিত যি খায়, বাঢ়ে আৰু উশাহ লয়?' },
    options: [
      { id: 'puppy', emoji: '🐶', label: { en: 'Puppy (Living)', hi: 'पिल्ला (जीवित)', as: 'কুকুৰ পোৱালি (জীৱিত)' } },
      { id: 'rock', emoji: '🪨', label: { en: 'Rock (Non-living)', hi: 'पत्थर (निर्जीव)', as: 'শিল (নিৰ্জীৱ)' } },
    ],
    correctId: 'puppy',
    fact: { en: 'Animals and plants are living things; rocks and toys are non-living.', hi: 'जानवर और पौधे जीवित होते हैं; पत्थर और खिलौने निर्जीव।', as: 'প্ৰাণী আৰু গছ জীৱিত; শিল আৰু খেলনা নিৰ্জীৱ।' },
  },
  {
    id: 'lph-2',
    visual: '🌱  ⬇️',
    prompt: { en: 'Which part of a plant grows underground and drinks water?', hi: 'पौधे का कौन-सा भाग मिट्टी के नीचे रहकर पानी सोखता है?', as: 'গছৰ কোনটো অংশ মাটিৰ তলত থাকি পানী শোষণ কৰে?' },
    options: [
      { id: 'roots', emoji: '🌿', label: { en: 'Roots', hi: 'जड़ें (Roots)', as: 'শিপা' } },
      { id: 'flower', emoji: '🌸', label: { en: 'Flower', hi: 'फूल', as: 'ফুল' } },
      { id: 'fruit', emoji: '🍎', label: { en: 'Fruit', hi: 'फल', as: 'ফল' } },
    ],
    correctId: 'roots',
    fact: { en: 'Roots hold the plant firmly in soil and sip water like a straw!', hi: 'जड़ें पौधे को मिट्टी में जमाए रखती हैं और पानी सोखती हैं।', as: 'শিপাই গছক মাটিত ধৰি ৰাখে আৰু পানী শোষণ কৰে।' },
  },
  {
    id: 'lph-3',
    visual: '🐦  🏠',
    prompt: { en: 'Where does a little Bird build its cosy home?', hi: 'छोटी चिड़िया अपना प्यारा घर कहाँ बनाती है?', as: 'সৰু চৰাইয়ে নিজৰ ঘৰ ক’ত সাজে?' },
    options: [
      { id: 'nest', emoji: '🪺', label: { en: 'Nest in a tree', hi: 'पेड़ पर घोंसला', as: 'গছৰ ওপৰত বাহ' } },
      { id: 'cave', emoji: '🪨', label: { en: 'Rocky cave', hi: 'गुफ़ा', as: 'গুহা' } },
      { id: 'ocean', emoji: '🌊', label: { en: 'Deep ocean', hi: 'गहरा समुद्र', as: 'গভীৰ সাগৰ' } },
    ],
    correctId: 'nest',
    fact: { en: 'Birds weave twigs and soft grass into safe nests.', hi: 'चिड़िया तिनकों और घास से घोंसला बनाती है।', as: 'চৰাইয়ে খেৰ-কুটাৰে গছৰ ডালত ধুনীয়া বাহ সাজে।' },
  },
  {
    id: 'lph-4',
    visual: '🐝  🍯',
    prompt: { en: 'Where do Honeybees live and store sweet honey?', hi: 'मधुमक्खियाँ कहाँ रहती हैं और शहद जमा करती हैं?', as: 'মৌমাখি ক’ত থাকে আৰু মৌ সঞ্চয় কৰে?' },
    options: [
      { id: 'hive', emoji: '🐝', label: { en: 'Beehive', hi: 'मधुमक्खी का छत्ता', as: 'মৌ-বাহ' } },
      { id: 'burrow', emoji: '🕳️', label: { en: 'Underground burrow', hi: 'ज़मीन का बिल', as: 'মাটিৰ গাঁত' } },
      { id: 'pond', emoji: '💧', label: { en: 'Water pond', hi: 'तालाब', as: 'পুখুৰী' } },
    ],
    correctId: 'hive',
    fact: { en: 'Bees build neat six-sided cells inside a beehive!', hi: 'मधुमक्खियाँ छत्ते में मीठा शहद बनाती हैं।', as: 'মৌমাখিয়ে মৌ-বাহত মিঠা মৌ জমা কৰে।' },
  },
  {
    id: 'lph-5',
    visual: '🐪  🏜️',
    prompt: { en: 'Which habitat is home to Camels and thorny Cactus plants?', hi: 'ऊँट और कैक्टस किस जगह पर रहते हैं?', as: 'উট আৰু কেকটাছ ক’ত থাকে?' },
    options: [
      { id: 'desert', emoji: '🏜️', label: { en: 'Sandy Desert', hi: 'रेगिस्तान', as: 'মৰুভূমি' } },
      { id: 'snow', emoji: '❄️', label: { en: 'Snowy Pole', hi: 'बर्फ़ीला ध्रुव', as: 'বৰফৰ দেশ' } },
      { id: 'river', emoji: '🌊', label: { en: 'Deep River', hi: 'नदी', as: 'নদী' } },
    ],
    correctId: 'desert',
    fact: { en: 'Camels can walk easily across warm desert sand.', hi: 'ऊँट को रेगिस्तान का जहाज़ कहा जाता है।', as: 'উটক মৰুভূমিৰ জাহাজ বুলি কোৱা হয়!' },
  },
  {
    id: 'lph-6',
    visual: '🍃  ☀️',
    prompt: { en: 'Which green part of a plant makes food using sunlight?', hi: 'पौधे का कौन-सा हरा हिस्सा धूप से भोजन बनाता है?', as: 'গছৰ কোনটো সেউজীয়া অংশই ৰ’দৰ সহায়ত খাদ্য বনায়?' },
    options: [
      { id: 'leaves', emoji: '🍃', label: { en: 'Green Leaves', hi: 'हरी पत्तियाँ', as: 'সেউজীয়া পাত' } },
      { id: 'roots', emoji: '🪨', label: { en: 'Soil Stones', hi: 'पत्थर', as: 'শিল' } },
      { id: 'pot', emoji: '🪴', label: { en: 'Clay Pot', hi: 'गमला', as: 'টাব' } },
    ],
    correctId: 'leaves',
    fact: { en: 'Leaves are the sunny kitchen of every green plant!', hi: 'हरी पत्तियाँ पौधे की रसोई होती हैं।', as: 'সেউজীয়া পাত হৈছে গছৰ পাকঘৰ!' },
  },
];

export const FOOD_NUTRITION_BANK: VisualQuizItem[] = [
  {
    id: 'fn-1',
    visual: '🍎 🍌 🥕   vs   🍬 🍭',
    prompt: { en: 'Which snack gives healthy vitamins to help you grow strong?', hi: 'कौन-सा नाश्ता हमें सेहतमंद और ताकतवर बनाता है?', as: 'কোনটো খাদ্যই আমাক সুস্থ আৰু শক্তিশালী কৰি তোলে?' },
    options: [
      { id: 'fruits', emoji: '🥗', label: { en: 'Fresh Fruits & Veggies', hi: 'ताज़े फल और सब्ज़ियाँ', as: 'সতেজ ফল আৰু পাচলি' } },
      { id: 'candy', emoji: '🍭', label: { en: 'Only Sugary Candy', hi: 'सिर्फ़ मीठी टॉफ़ी', as: 'কেৱল মিঠা লজেন্স' } },
    ],
    correctId: 'fruits',
    fact: { en: 'Fresh fruits and vegetables fill your body with colourful vitamins!', hi: 'ताज़े फल और सब्ज़ियाँ हमें विटामिन और ऊर्जा देती हैं।', as: 'সতেজ ফল-পাচলিয়ে আমাক ভিটামিন আৰু শক্তি দিয়ে!' },
  },
  {
    id: 'fn-2',
    visual: '🥛  🦴',
    prompt: { en: 'Which healthy drink helps make our bones and teeth strong?', hi: 'कौन-सा पौष्टिक पेय हमारी हड्डियों और दाँतों को मज़बूत बनाता है?', as: 'কোনটো পানীয়ই আমাৰ হাড় আৰু দাঁত শক্তিশালী কৰে?' },
    options: [
      { id: 'milk', emoji: '🥛', label: { en: 'Milk', hi: 'दूध', as: 'গাখীৰ' } },
      { id: 'soda', emoji: '🥤', label: { en: 'Fizzy Soda', hi: 'कोल्ड ड्रिंक', as: 'ছ’ডা পানীয়' } },
    ],
    correctId: 'milk',
    fact: { en: 'Milk and curd have calcium for strong bones and smiling teeth!', hi: 'दूध और दही में कैल्शियम होता है।', as: 'গাখীৰ আৰু দৈত কেলছিয়াম থাকে।' },
  },
  {
    id: 'fn-3',
    visual: '💧  ☀️',
    prompt: { en: 'After playing outside in the park, what is the best drink for your body?', hi: 'पार्क में खेलने के बाद पीने के लिए सबसे अच्छा क्या है?', as: 'খেলি অহাৰ পাছত শৰীৰৰ বাবে আটাইতকৈ ভাল পানীয় কি?' },
    options: [
      { id: 'water', emoji: '💧', label: { en: 'Clean Drinking Water', hi: 'साफ़ पीने का पानी', as: 'বিশুদ্ধ খোৱা পানী' } },
      { id: 'syrup', emoji: '🧁', label: { en: 'Sweet Syrup', hi: 'मीठा शरबत', as: 'অতি মিঠা চিৰাপ' } },
    ],
    correctId: 'water',
    fact: { en: 'Drinking clean water keeps our body cool, active, and hydrated.', hi: 'साफ़ पानी हमारे शरीर को तरोताज़ा रखता है।', as: 'বিশুদ্ধ পানীয়ে আমাৰ শৰীৰ সতেজ কৰি ৰাখে।' },
  },
  {
    id: 'fn-4',
    visual: '🍚  🥖  🍲',
    prompt: { en: 'Foods like rice, roti, and oats give us...', hi: 'चावल, रोटी और दलिया जैसे अनाज हमें क्या देते हैं?', as: 'ভাত, ৰুটি আৰু শস্যই আমাক কি দিয়ে?' },
    options: [
      { id: 'energy', emoji: '⚡', label: { en: 'Energy to play & learn', hi: 'खेलने और पढ़ने की ऊर्जा', as: 'খেলিবলৈ আৰু পঢ়িবলৈ শক্তি' } },
      { id: 'sleep', emoji: '🪨', label: { en: 'Heavy rocks', hi: 'पत्थर', as: 'গধুৰ শিল' } },
    ],
    correctId: 'energy',
    fact: { en: 'A balanced meal has grains, dal/beans, veggies, and fruits!', hi: 'संतुलित भोजन में अनाज, दाल, सब्ज़ी और फल शामिल होते हैं।', as: 'সুষম আহাৰত ভাত-ৰুটি, দাইল, পাচলি আৰু ফল থাকে!' },
  },
];

export const HELPERS_SAFETY_HABITS_BANK: VisualQuizItem[] = [
  {
    id: 'hsh-1',
    visual: '🚦  🔴',
    prompt: { en: 'What does the RED traffic light tell cars and buses to do?', hi: 'लाल ट्रैफ़िक लाइट गाड़ियों को क्या करने को कहती है?', as: 'ৰঙা ট্ৰেফিক লাইটে গাড়ীবোৰক কি কৰিবলৈ কয়?' },
    options: [
      { id: 'stop', emoji: '🛑', label: { en: 'STOP safely', hi: 'रुकें (STOP)', as: 'ৰখক (STOP)' } },
      { id: 'go', emoji: '🟢', label: { en: 'Go fast', hi: 'तेज़ चलें', as: 'বেগাই যাওক' } },
      { id: 'honk', emoji: '📯', label: { en: 'Honk loudly', hi: 'हॉर्न बजाएँ', as: 'হৰ্ণ বজাওক' } },
    ],
    correctId: 'stop',
    fact: { en: 'Red means STOP, Yellow means WAIT, and Green means GO!', hi: 'लाल = रुकें, पीला = इंतज़ार, हरा = चलें!', as: 'ৰঙা = ৰখা, হালধীয়া = অপেক্ষা, সেউজীয়া = যোৱা!' },
  },
  {
    id: 'hsh-2',
    visual: '🦓  🚶',
    prompt: { en: 'Where should we hold a grown-up’s hand to cross a busy road?', hi: 'सड़क पार करते समय बड़ों का हाथ पकड़कर हमें कहाँ से चलना चाहिए?', as: 'ৰাস্তা পাৰ হওঁতে ডাঙৰৰ হাত ধৰি ক’ৰে পাৰ হ’ব লাগে?' },
    options: [
      { id: 'zebra', emoji: '🦓', label: { en: 'Zebra Crossing', hi: 'ज़ेबरा क्रॉसिंग', as: 'জেব্ৰা ক্ৰছিং' } },
      { id: 'middle', emoji: '🚗', label: { en: 'Between moving cars', hi: 'चलती गाड़ियों के बीच', as: 'চলি থকা গাড়ীৰ মাজেৰে' } },
    ],
    correctId: 'zebra',
    fact: { en: 'Always look right, left, and right again at a Zebra Crossing.', hi: 'हमेशा ज़ेबरा क्रॉसिंग पर दाएँ-बाएँ देखकर सड़क पार करें।', as: 'সদায় জেব্ৰা ক্ৰছিঙত দুয়োফালে চাইহে ৰাস্তা পাৰ হ’ব লাগে।' },
  },
  {
    id: 'hsh-3',
    visual: '🩺  🏥',
    prompt: { en: 'Which kind community helper checks us when we feel unwell?', hi: 'बीमार होने पर हमारी देखभाल और इलाज कौन करता है?', as: 'আমাৰ গা বেয়া হ’লে কোনে চিকিৎসা কৰে?' },
    options: [
      { id: 'doctor', emoji: '👩‍⚕️', label: { en: 'Doctor', hi: 'डॉक्टर', as: 'ডাক্তৰ' } },
      { id: 'baker', emoji: '👩‍🍳', label: { en: 'Baker', hi: 'बेकर', as: 'বেকাৰ' } },
      { id: 'pilot', emoji: '🧑‍✈️', label: { en: 'Pilot', hi: 'पायलट', as: 'পাইলট' } },
    ],
    correctId: 'doctor',
    fact: { en: 'Doctors and nurses help keep families healthy!', hi: 'डॉक्टर और नर्स हमें स्वस्थ रखने में मदद करते हैं।', as: 'ডাক্তৰ আৰু নাৰ্ছে আমাক সুস্থ হৈ থকাত সহায় কৰে!' },
  },
  {
    id: 'hsh-4',
    visual: '🚒  🔥',
    prompt: { en: 'Who rides a bright red fire engine to put out fires safely?', hi: 'आग बुझाने और मदद करने के लिए लाल दमकल कौन चलाता है?', as: 'জুই নুমুৱাবলৈ ৰঙা অগ্নিনিৰ্বাপক গাড়ী কোনে চলায়?' },
    options: [
      { id: 'firefighter', emoji: '🧑‍🚒', label: { en: 'Firefighter', hi: 'अग्निशमन कर्मी', as: 'অগ্নিনিৰ্বাপক কৰ্মী' } },
      { id: 'teacher', emoji: '👩‍🏫', label: { en: 'Teacher', hi: 'शिक्षक', as: 'শিক্ষক' } },
      { id: 'farmer', emoji: '🧑‍🌾', label: { en: 'Farmer', hi: 'किसान', as: 'খেতিয়ক' } },
    ],
    correctId: 'firefighter',
    fact: { en: 'Brave firefighters protect homes and rescue people and pets.', hi: 'अग्निशमन कर्मी बहादुरी से आग बुझाते हैं।', as: 'অগ্নিনিৰ্বাপক কৰ্মীয়ে সাহসেৰে জুই নুমুৱাই সকলোকে বচায়।' },
  },
  {
    id: 'hsh-5',
    visual: '🧼  👐  🍽️',
    prompt: { en: 'What is a great hygiene habit before eating your meals?', hi: 'खाना खाने से पहले कौन-सी अच्छी आदत अपनानी चाहिए?', as: 'ভাত খোৱাৰ আগতে কি ভাল অভ্যাস কৰিব লাগে?' },
    options: [
      { id: 'wash', emoji: '🧼', label: { en: 'Wash hands with soap', hi: 'साबुन से हाथ धोना', as: 'চাবোনেৰে হাত ধোৱা' } },
      { id: 'mud', emoji: '🥾', label: { en: 'Skip washing', hi: 'हाथ न धोना', as: 'হাত নোধোৱাকৈ খোৱা' } },
    ],
    correctId: 'wash',
    fact: { en: 'Washing hands with soap for 20 seconds washes germs away!', hi: 'साबुन से हाथ धोने से कीटाणु दूर भाग जाते हैं।', as: 'চাবোনেৰে হাত ধুলে বীজাণু আঁতৰি যায়!' },
  },
  {
    id: 'hsh-6',
    visual: '🪥  🌙  ☀️',
    prompt: { en: 'How many times a day should we brush our teeth to keep them sparkling?', hi: 'दाँतों को साफ़ रखने के लिए दिन में कितनी बार ब्रश करना चाहिए?', as: 'দাঁত পৰিষ্কাৰ ৰাখিবলৈ দিনত কেইবাৰ ব্ৰাছ কৰিব লাগে?' },
    options: [
      { id: 'twice', emoji: '✨', label: { en: 'Twice (Morning & Night)', hi: 'दो बार (सुबह और रात)', as: 'দুবাৰ (ৰাতিপুৱা আৰু ৰাতি)' } },
      { id: 'never', emoji: '🍬', label: { en: 'Once a week', hi: 'हफ़्ते में एक बार', as: 'সপ্তাহত এবাৰ' } },
    ],
    correctId: 'twice',
    fact: { en: 'Brushing morning and night keeps smiles bright and healthy!', hi: 'सुबह और रात में ब्रश करने से दाँत मज़बूत रहते हैं।', as: 'ৰাতিপুৱা আৰু ৰাতি দাঁত মাজিলে দাঁত সদায় সুস্থ থাকে!' },
  },
];

// =========================================================================
// MEMORY & BRAIN DATA BANKS (Odd One Out, Shadow Match, Patterns, Spot Diff, Visual Recall)
// =========================================================================
export interface OddOneOutItem {
  id: string;
  choices: { id: string; emoji: string; label: LocalizedText }[];
  oddId: string;
  reason: LocalizedText;
}

export const ODD_ONE_OUT_BANK: OddOneOutItem[] = [
  {
    id: 'odd-1',
    choices: [
      { id: 'apple', emoji: '🍎', label: { en: 'Apple', hi: 'सेब', as: 'আপেল' } },
      { id: 'banana', emoji: '🍌', label: { en: 'Banana', hi: 'केला', as: 'কল' } },
      { id: 'mango', emoji: '🥭', label: { en: 'Mango', hi: 'आम', as: 'আম' } },
      { id: 'car', emoji: '🚗', label: { en: 'Car', hi: 'कार', as: 'গাড়ী' } },
    ],
    oddId: 'car',
    reason: { en: 'A Car is a vehicle; the other three are sweet fruits!', hi: 'कार एक वाहन है, बाकी तीनों फल हैं।', as: 'গাড়ী এখন বাহন, বাকী তিনিটা ফল!' },
  },
  {
    id: 'odd-2',
    choices: [
      { id: 'duck', emoji: '🦆', label: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ' } },
      { id: 'parrot', emoji: '🦜', label: { en: 'Parrot', hi: 'तोता', as: 'ভাটৌ' } },
      { id: 'owl', emoji: '🦉', label: { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা' } },
      { id: 'book', emoji: '📖', label: { en: 'Book', hi: 'किताब', as: 'কিতাপ' } },
    ],
    oddId: 'book',
    reason: { en: 'A Book is for reading; Duck, Parrot, and Owl are birds!', hi: 'किताब पढ़ने के लिए है, बाकी तीनों पक्षी हैं।', as: 'কিতাপ পঢ়িবলৈ, বাকী তিনিটা চৰাই!' },
  },
  {
    id: 'odd-3',
    choices: [
      { id: 'bus', emoji: '🚌', label: { en: 'Bus', hi: 'बस', as: 'বাছ' } },
      { id: 'train', emoji: '🚂', label: { en: 'Train', hi: 'रेल', as: 'ৰেল' } },
      { id: 'boat', emoji: '⛵', label: { en: 'Boat', hi: 'नाव', as: 'নাও' } },
      { id: 'carrot', emoji: '🥕', label: { en: 'Carrot', hi: 'गाजर', as: 'গাজৰ' } },
    ],
    oddId: 'carrot',
    reason: { en: 'Carrot is a vegetable; Bus, Train, and Boat are transport!', hi: 'गाजर सब्ज़ी है, बाकी तीनों यातायात के साधन हैं।', as: 'গাজৰ এবিধ পাচলি, বাকী তিনিটা বাহন!' },
  },
  {
    id: 'odd-4',
    choices: [
      { id: 'sun', emoji: '☀️', label: { en: 'Sun', hi: 'सूरज', as: 'বেলি' } },
      { id: 'moon', emoji: '🌙', label: { en: 'Moon', hi: 'चाँद', as: 'জোন' } },
      { id: 'star', emoji: '⭐', label: { en: 'Star', hi: 'तारा', as: 'তৰা' } },
      { id: 'shoe', emoji: '👟', label: { en: 'Shoe', hi: 'जूता', as: 'জোতা' } },
    ],
    oddId: 'shoe',
    reason: { en: 'Sun, Moon, and Star shine in the sky; a Shoe is worn on feet!', hi: 'सूरज, चाँद और तारा आसमान में हैं; जूता पैरों में पहनते हैं।', as: 'বেলি, জোন আৰু তৰা আকাশত থাকে; জোতা ভৰিত পিন্ধে!' },
  },
  {
    id: 'odd-5',
    choices: [
      { id: 'rose', emoji: '🌹', label: { en: 'Rose', hi: 'गुलाब', as: 'গোলাপ' } },
      { id: 'sunflower', emoji: '🌻', label: { en: 'Sunflower', hi: 'सूरजमुखी', as: 'সূৰ্যমুখী' } },
      { id: 'lotus', emoji: '🪷', label: { en: 'Lotus', hi: 'कमल', as: 'পদুম' } },
      { id: 'fish', emoji: '🐟', label: { en: 'Fish', hi: 'मछली', as: 'মাছ' } },
    ],
    oddId: 'fish',
    reason: { en: 'Fish swims in water; Rose, Sunflower, and Lotus are flowers!', hi: 'मछली पानी में तैरती है; बाकी तीनों फूल हैं।', as: 'মাছ পানীত সাঁতোৰে; বাকী তিনিটা ফুল!' },
  },
];

export interface PatternTrainItem {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  sequence: string[];
  answer: string;
  options: string[];
}

export const PATTERN_TRAIN_BANK: PatternTrainItem[] = [
  { id: 'pt-1', difficulty: 'easy', sequence: ['🍎', '⭐', '🍎', '⭐', '🍎'], answer: '⭐', options: ['⭐', '🍎', '🌿', '🦆'] },
  { id: 'pt-2', difficulty: 'easy', sequence: ['🔵', '🟡', '🔵', '🟡', '🔵'], answer: '🟡', options: ['🔴', '🟡', '🟢', '🔵'] },
  { id: 'pt-3', difficulty: 'easy', sequence: ['🐱', '🐶', '🐱', '🐶', '🐱'], answer: '🐶', options: ['🐶', '🐱', '🐰', '🐸'] },
  { id: 'pt-4', difficulty: 'medium', sequence: ['🌸', '🌸', '🍃', '🌸', '🌸'], answer: '🍃', options: ['🌸', '🍃', '☀️', '🍄'] },
  { id: 'pt-5', difficulty: 'medium', sequence: ['🔴', '🟡', '🟢', '🔴', '🟡'], answer: '🟢', options: ['🔴', '🟡', '🟢', '🟣'] },
  { id: 'pt-6', difficulty: 'medium', sequence: ['🐘', '🦉', '🦆', '🐘', '🦉'], answer: '🦆', options: ['🐘', '🦉', '🦆', '🐢'] },
  { id: 'pt-7', difficulty: 'hard', sequence: ['⭐', '⭐', '🌙', '🌙', '⭐'], answer: '⭐', options: ['⭐', '🌙', '☀️', '☁️'] },
  { id: 'pt-8', difficulty: 'hard', sequence: ['🔺', '🟦', '🟦', '🔺', '🟦'], answer: '🟦', options: ['🔺', '🟦', '🟡', '⭐'] },
  { id: 'pt-9', difficulty: 'hard', sequence: ['🍓', '🍌', '🍇', '🍓', '🍌'], answer: '🍇', options: ['🍓', '🍌', '🍇', '🍎'] },
];

export interface VisualRecallScene {
  id: string;
  title: LocalizedText;
  items: { emoji: string; label: LocalizedText; count: number; color: string }[];
  question: LocalizedText;
  options: string[];
  correctAnswer: string;
}

export const VISUAL_RECALL_SCENES: VisualRecallScene[] = [
  {
    id: 'vr-1',
    title: { en: 'Sunny Park Picnic', hi: 'धूप भरा पार्क पिकनिक', as: 'পাৰ্কৰ বনভোজ' },
    items: [
      { emoji: '🍎', label: { en: 'Red Apples', hi: 'लाल सेब', as: 'ৰঙা আপেল' }, count: 3, color: 'bg-rose-50' },
      { emoji: '🦆', label: { en: 'Yellow Ducks', hi: 'पीली बत्तखें', as: 'হালধীয়া হাঁহ' }, count: 2, color: 'bg-amber-50' },
      { emoji: '🌻', label: { en: 'Sunflowers', hi: 'सूरजमुखी', as: 'সূৰ্যমুখী' }, count: 4, color: 'bg-yellow-50' },
      { emoji: '🪁', label: { en: 'Flying Kite', hi: 'उड़ती पतंग', as: 'উৰন্ত চিলা' }, count: 1, color: 'bg-sky-50' },
    ],
    question: { en: 'How many Red Apples were on the picnic blanket?', hi: 'पिकनिक पर कितने लाल सेब थे?', as: 'বনভোজত কেইটা ৰঙা আপেল আছিল?' },
    options: ['1', '2', '3', '4'],
    correctAnswer: '3',
  },
  {
    id: 'vr-2',
    title: { en: 'River Boat Harbour', hi: 'नदी का किनारा', as: 'নৈৰ ঘাট' },
    items: [
      { emoji: '⛵', label: { en: 'Sailboats', hi: 'नावें', as: 'নাও' }, count: 2, color: 'bg-sky-50' },
      { emoji: '🐟', label: { en: 'Blue Fish', hi: 'नीली मछलियाँ', as: 'নীলা মাছ' }, count: 4, color: 'bg-cyan-50' },
      { emoji: '🐢', label: { en: 'Green Turtle', hi: 'हरा कछुआ', as: 'সেউজীয়া কাছ' }, count: 1, color: 'bg-emerald-50' },
      { emoji: '🪷', label: { en: 'Pink Lotus', hi: 'गुलाबी कमल', as: 'গুলপীয়া পদুম' }, count: 3, color: 'bg-pink-50' },
    ],
    question: { en: 'How many Blue Fish were swimming near the boat?', hi: 'नाव के पास कितनी नीली मछलियाँ तैर रही थीं?', as: 'নাওৰ কাষত কেইটা নীলা মাছ সাঁতুৰি আছিল?' },
    options: ['1', '2', '3', '4'],
    correctAnswer: '4',
  },
  {
    id: 'vr-3',
    title: { en: 'Forest Friends Party', hi: 'जंगल के दोस्तों की पार्टी', as: 'অৰণ্যৰ বন্ধুৰ মেলা' },
    items: [
      { emoji: '🐘', label: { en: 'Baby Elephant', hi: 'नन्हा हाथी', as: 'হাতী পোৱালি' }, count: 1, color: 'bg-indigo-50' },
      { emoji: '🐰', label: { en: 'Rabbits', hi: 'खरगोश', as: 'খৰগোচ' }, count: 3, color: 'bg-rose-50' },
      { emoji: '🦉', label: { en: 'Owls', hi: 'उल्लू', as: 'ফেঁচা' }, count: 2, color: 'bg-amber-50' },
      { emoji: '🍓', label: { en: 'Strawberries', hi: 'स्ट्रॉबेरी', as: 'ষ্ট্ৰবেৰী' }, count: 5, color: 'bg-red-50' },
    ],
    question: { en: 'How many Owls came to the forest party?', hi: 'पार्टी में कितने उल्लू आए थे?', as: 'মেলাত কেইটা ফেঁচা আহিছিল?' },
    options: ['1', '2', '3', '5'],
    correctAnswer: '2',
  },
  {
    id: 'vr-4',
    title: { en: 'Starry Night Sky', hi: 'तारों भरा रात का आकाश', as: 'তৰাভৰা ৰাতিৰ আকাশ' },
    items: [
      { emoji: '🌙', label: { en: 'Crescent Moon', hi: 'चाँद', as: 'জোন' }, count: 1, color: 'bg-amber-50' },
      { emoji: '⭐', label: { en: 'Gold Stars', hi: 'सुनहरे तारे', as: 'সোণালী তৰা' }, count: 5, color: 'bg-yellow-50' },
      { emoji: '☁️', label: { en: 'Soft Clouds', hi: 'बादल', as: 'মেঘ' }, count: 2, color: 'bg-sky-50' },
      { emoji: '🚀', label: { en: 'Toy Rocket', hi: 'रॉकेट', as: 'ৰকেট' }, count: 1, color: 'bg-violet-50' },
    ],
    question: { en: 'How many Gold Stars were twinkling in the sky?', hi: 'आसमान में कितने सुनहरे तारे चमक रहे थे?', as: 'আকাশত কেইটা সোণালী তৰা জিলিকি আছিল?' },
    options: ['2', '3', '4', '5'],
    correctAnswer: '5',
  },
];
