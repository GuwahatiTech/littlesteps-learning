import { LocalizedText } from '../types/learning';

export interface OfficialContactInfo {
  readonly email: string;
  readonly emailHref: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly phoneSchema: string;
}

export const OFFICIAL_CONTACT: OfficialContactInfo = {
  email: 'littlestepslearning10@gmail.com',
  emailHref: 'mailto:littlestepslearning10@gmail.com',
  phoneDisplay: '+91 98641 74857',
  phoneHref: 'tel:+919864174857',
  phoneSchema: '+91-98641-74857',
};

export const CONTACT_LABELS: {
  sectionHeading: LocalizedText;
  emailLabel: LocalizedText;
  phoneLabel: LocalizedText;
  emailAction: LocalizedText;
  phoneAction: LocalizedText;
  footerHeading: LocalizedText;
  aboutHeading: LocalizedText;
  aboutDescription: LocalizedText;
  parentHelpHeading: LocalizedText;
  parentHelpDescription: LocalizedText;
  adultPrivacyNote: LocalizedText;
} = {
  sectionHeading: {
    en: 'Official Contact Details',
    hi: 'आधिकारिक संपर्क विवरण',
    as: 'চৰকাৰী যোগাযোগৰ তথ্য',
    bn: 'অফিশিয়াল যোগাযোগের তথ্য',
  },
  emailLabel: {
    en: 'Email',
    hi: 'ईमेल',
    as: 'ইমেইল',
    bn: 'ইমেইল',
  },
  phoneLabel: {
    en: 'Mobile / Phone',
    hi: 'मोबाइल / फ़ोन',
    as: 'ম’বাইল / ফোন',
    bn: 'মোবাইল / ফোন',
  },
  emailAction: {
    en: 'Send an email',
    hi: 'ईमेल भेजें',
    as: 'ইমেইল পঠিয়াওক',
    bn: 'ইমেইল পাঠান',
  },
  phoneAction: {
    en: 'Call now',
    hi: 'कॉल करें',
    as: 'ফোন কৰক',
    bn: 'কল করুন',
  },
  footerHeading: {
    en: 'Official Contact',
    hi: 'आधिकारिक संपर्क',
    as: 'যোগাযোগ',
    bn: 'যোগাযোগ',
  },
  aboutHeading: {
    en: 'Get in Touch with LittleSteps Learning',
    hi: 'लिटिलस्टेप्स लर्निंग से संपर्क करें',
    as: 'লিটিলষ্টেপছ লাৰ্ণিঙৰ সৈতে যোগাযোগ কৰক',
    bn: 'লিটলস্টেপস লার্নিং-এর সাথে যোগাযোগ করুন',
  },
  aboutDescription: {
    en: 'Parents, guardians, and educators with questions, worksheet suggestions, or language feedback can reach us directly through our official email or phone.',
    hi: 'अभिभावक और शिक्षक किसी भी प्रश्न, वर्कशीट सुझाव या भाषा सुधार के लिए हमारे आधिकारिक ईमेल या मोबाइल नंबर पर सीधे संपर्क कर सकते हैं।',
    as: 'অভিভাৱক আৰু শিক্ষকসকলে যিকোনো প্ৰশ্ন, ৱৰ্কশ্বীটৰ পৰামৰ্শ বা ভাষা সম্পৰ্কীয় মতামতৰ বাবে আমাৰ ইমেইল বা ফোনত পোনপটীয়াকৈ যোগাযোগ কৰিব পাৰে।',
    bn: 'অভিভাবক ও শিক্ষকদের যেকোনো প্রশ্ন, ওয়ার্কশিট পরামর্শ বা ভাষা সংক্রান্ত মতামতের জন্য আমাদের অফিশিয়াল ইমেইল বা ফোনে সরাসরি যোগাযোগ করতে পারেন।',
  },
  parentHelpHeading: {
    en: 'Parent & Guardian Assistance',
    hi: 'अभिभावक सहायता संपर्क',
    as: 'অভিভাৱক সহায় কেন্দ্ৰ',
    bn: 'অভিভাবকদের জন্য সহায়তা ও যোগাযোগ',
  },
  parentHelpDescription: {
    en: 'Need help with printable worksheets, language settings, or age-wise home learning plans? Reach our team directly by email or phone.',
    hi: 'प्रिंटेबल वर्कशीट, भाषा सेटिंग्स या आयु-अनुसार घर पर पढ़ाई की योजना के लिए सहायता चाहिए? हमारे ईमेल या मोबाइल पर सीधे संपर्क करें।',
    as: 'প্ৰিণ্টেবল ৱৰ্কশ্বীট, ভাষা নিৰ্বাচন বা ঘৰুৱা শিক্ষণ পৰিকল্পনাৰ বাবে সহায় লাগেনে? আমাৰ ইমেইল বা ম’বাইল নম্বৰত পোনপটীয়াকৈ যোগাযোগ কৰক।',
    bn: 'প্রিন্টেবল ওয়ার্কশিট, ভাষার সেটিংস বা বয়স অনুযায়ী শেখার পরিকল্পনায় কোনো সাহায্য প্রয়োজন? আমাদের ইমেইল বা ফোনে সরাসরি যোগাযোগ করুন।',
  },
  adultPrivacyNote: {
    en: 'For parents, guardians, and educators only. Please do not share children’s personal information or contact details.',
    hi: 'केवल माता-पिता, अभिभावकों और शिक्षकों के लिए। कृपया बच्चों की व्यक्तिगत या संपर्क जानकारी साझा न करें।',
    as: 'কেৱল অভিভাৱক আৰু শিক্ষকসকলৰ বাবে। অনুগ্ৰহ কৰি শিশুৰ ব্যক্তিগত বা যোগাযোগৰ তথ্য শ্বেয়াৰ নকৰিব।',
    bn: 'শুধুমাত্র অভিভাবক ও শিক্ষকদের জন্য। অনুগ্রহ করে শিশুদের ব্যক্তিগত বা যোগাযোগের কোনো তথ্য শেয়ার করবেন না।',
  },
};
