// Simple i18n system for UI strings
// Content text (barn/voksen) is handled separately in chapter data

export type Language = 'no' | 'en' | 'ar';

const translations = {
  // Tab labels
  'tab.home': { no: 'Hjem', en: 'Home', ar: 'الرئيسية' },
  'tab.timeline': { no: 'Tidslinje', en: 'Timeline', ar: 'الجدول الزمني' },
  'tab.search': { no: 'Søk', en: 'Search', ar: 'بحث' },
  'tab.bookmarks': { no: 'Bokmerker', en: 'Bookmarks', ar: 'المفضلة' },
  'tab.profile': { no: 'Profil', en: 'Profile', ar: 'الملف الشخصي' },

  // Home screen
  'home.dailyMoment': { no: 'Dagens historiske øyeblikk', en: "Today's Historical Moment", ar: 'اللحظة التاريخية اليوم' },
  'home.continueReading': { no: 'Fortsett der du slapp', en: 'Continue Where You Left Off', ar: 'تابع من حيث توقفت' },
  'home.recommended': { no: 'Anbefalte kapitler', en: 'Recommended Chapters', ar: 'فصول موصى بها' },
  'home.readMore': { no: 'Les videre', en: 'Continue Reading', ar: 'تابع القراءة' },

  // Reader
  'reader.barn': { no: 'Barn', en: 'Young', ar: 'أطفال' },
  'reader.voksen': { no: 'Voksen', en: 'Adult', ar: 'بالغ' },
  'reader.page': { no: 'side', en: 'page', ar: 'صفحة' },
  'reader.source': { no: 'Kilde', en: 'Source', ar: 'المصدر' },
  'reader.chapterComplete': { no: 'Kapittel fullført!', en: 'Chapter Complete!', ar: 'تم إكمال الفصل!' },

  // Timeline
  'timeline.title': { no: 'Profetens Tidslinje', en: "Prophet's Timeline", ar: 'الجدول الزمني النبوي' },

  // Search
  'search.placeholder': { no: 'Søk i historien...', en: 'Search history...', ar: 'ابحث في التاريخ...' },
  'search.all': { no: 'Alle', en: 'All', ar: 'الكل' },
  'search.chapters': { no: 'Kapitler', en: 'Chapters', ar: 'فصول' },
  'search.people': { no: 'Personer', en: 'People', ar: 'أشخاص' },
  'search.places': { no: 'Steder', en: 'Places', ar: 'أماكن' },

  // Profile
  'profile.title': { no: 'Din profil', en: 'Your Profile', ar: 'ملفك الشخصي' },
  'profile.chaptersRead': { no: 'Kapitler lest', en: 'Chapters Read', ar: 'الفصول المقروءة' },
  'profile.streak': { no: 'Dager på rad', en: 'Day Streak', ar: 'أيام متتالية' },
  'profile.badges': { no: 'Utmerkelser', en: 'Badges', ar: 'الشارات' },
  'profile.readingLevel': { no: 'Lesenivå', en: 'Reading Level', ar: 'مستوى القراءة' },
  'profile.language': { no: 'Språk', en: 'Language', ar: 'اللغة' },
  'profile.notifications': { no: 'Varsler', en: 'Notifications', ar: 'الإشعارات' },
  'profile.settings': { no: 'Innstillinger', en: 'Settings', ar: 'الإعدادات' },

  // Gamification
  'xp.earned': { no: 'XP opptjent', en: 'XP Earned', ar: 'النقاط المكتسبة' },
  'xp.level': { no: 'Nivå', en: 'Level', ar: 'المستوى' },
  'xp.chapterReward': { no: '+50 XP', en: '+50 XP', ar: '+50 XP' },

  // General
  'general.minutes': { no: 'min', en: 'min', ar: 'دقيقة' },
  'general.readTime': { no: 'lesetid', en: 'read time', ar: 'وقت القراءة' },
} as const;

type TranslationKey = keyof typeof translations;

let currentLanguage: Language = 'no';

export function setLanguage(lang: Language) {
  currentLanguage = lang;
}

export function getLanguage(): Language {
  return currentLanguage;
}

export function t(key: TranslationKey): string {
  const entry = translations[key];
  return entry?.[currentLanguage] ?? entry?.['no'] ?? key;
}
