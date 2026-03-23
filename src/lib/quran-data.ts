export interface Surah {
  id: number;
  name: string;
  transliteration: string;
  translation: string;
  revelationPlace: "makkah" | "madinah";
  versesCount: number;
  slug: string;
}

export const surahs: Surah[] = [
  { id: 1, name: "الفاتحة", transliteration: "Al-Fatihah", translation: "The Opener", revelationPlace: "makkah", versesCount: 7, slug: "al-fatihah" },
  { id: 2, name: "البقرة", transliteration: "Al-Baqarah", translation: "The Cow", revelationPlace: "madinah", versesCount: 286, slug: "al-baqarah" },
  { id: 3, name: "آل عمران", transliteration: "Ali 'Imran", translation: "Family of Imran", revelationPlace: "madinah", versesCount: 200, slug: "ali-imran" },
  { id: 4, name: "النساء", transliteration: "An-Nisa", translation: "The Women", revelationPlace: "madinah", versesCount: 176, slug: "an-nisa" },
  { id: 5, name: "المائدة", transliteration: "Al-Ma'idah", translation: "The Table Spread", revelationPlace: "madinah", versesCount: 120, slug: "al-maidah" },
  { id: 6, name: "الأنعام", transliteration: "Al-An'am", translation: "The Cattle", revelationPlace: "makkah", versesCount: 165, slug: "al-anam" },
  { id: 7, name: "الأعراف", transliteration: "Al-A'raf", translation: "The Heights", revelationPlace: "makkah", versesCount: 206, slug: "al-araf" },
  { id: 8, name: "الأنفال", transliteration: "Al-Anfal", translation: "The Spoils of War", revelationPlace: "madinah", versesCount: 75, slug: "al-anfal" },
  { id: 9, name: "التوبة", transliteration: "At-Tawbah", translation: "The Repentance", revelationPlace: "madinah", versesCount: 129, slug: "at-tawbah" },
  { id: 10, name: "يونس", transliteration: "Yunus", translation: "Jonah", revelationPlace: "makkah", versesCount: 109, slug: "yunus" },
  { id: 11, name: "هود", transliteration: "Hud", translation: "Hud", revelationPlace: "makkah", versesCount: 123, slug: "hud" },
  { id: 12, name: "يوسف", transliteration: "Yusuf", translation: "Joseph", revelationPlace: "makkah", versesCount: 111, slug: "yusuf" },
  { id: 13, name: "الرعد", transliteration: "Ar-Ra'd", translation: "The Thunder", revelationPlace: "madinah", versesCount: 43, slug: "ar-rad" },
  { id: 14, name: "إبراهيم", transliteration: "Ibrahim", translation: "Abraham", revelationPlace: "makkah", versesCount: 52, slug: "ibrahim" },
  { id: 15, name: "الحجر", transliteration: "Al-Hijr", translation: "The Rocky Tract", revelationPlace: "makkah", versesCount: 99, slug: "al-hijr" },
  { id: 16, name: "النحل", transliteration: "An-Nahl", translation: "The Bee", revelationPlace: "makkah", versesCount: 128, slug: "an-nahl" },
  { id: 17, name: "الإسراء", transliteration: "Al-Isra", translation: "The Night Journey", revelationPlace: "makkah", versesCount: 111, slug: "al-isra" },
  { id: 18, name: "الكهف", transliteration: "Al-Kahf", translation: "The Cave", revelationPlace: "makkah", versesCount: 110, slug: "al-kahf" },
  { id: 19, name: "مريم", transliteration: "Maryam", translation: "Mary", revelationPlace: "makkah", versesCount: 98, slug: "maryam" },
  { id: 20, name: "طه", transliteration: "Taha", translation: "Ta-Ha", revelationPlace: "makkah", versesCount: 135, slug: "taha" },
  { id: 36, name: "يس", transliteration: "Ya-Sin", translation: "Ya Sin", revelationPlace: "makkah", versesCount: 83, slug: "ya-sin" },
  { id: 55, name: "الرحمن", transliteration: "Ar-Rahman", translation: "The Beneficent", revelationPlace: "madinah", versesCount: 78, slug: "ar-rahman" },
  { id: 56, name: "الواقعة", transliteration: "Al-Waqi'ah", translation: "The Inevitable", revelationPlace: "makkah", versesCount: 96, slug: "al-waqiah" },
  { id: 67, name: "الملك", transliteration: "Al-Mulk", translation: "The Sovereignty", revelationPlace: "makkah", versesCount: 30, slug: "al-mulk" },
  { id: 112, name: "الإخلاص", transliteration: "Al-Ikhlas", translation: "The Sincerity", revelationPlace: "makkah", versesCount: 4, slug: "al-ikhlas" },
  { id: 113, name: "الفلق", transliteration: "Al-Falaq", translation: "The Daybreak", revelationPlace: "makkah", versesCount: 5, slug: "al-falaq" },
  { id: 114, name: "الناس", transliteration: "An-Nas", translation: "Mankind", revelationPlace: "makkah", versesCount: 6, slug: "an-nas" },
];

export const featuredVerses = [
  {
    arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    translation: "Indeed, with hardship comes ease.",
    reference: "Surah Ash-Sharh (94:6)",
    surah: 94,
    ayah: 6,
  },
  {
    arabic: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا",
    translation: "And whoever fears Allah — He will make for him a way out.",
    reference: "Surah At-Talaq (65:2)",
    surah: 65,
    ayah: 2,
  },
  {
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
    translation: "For indeed, with hardship will be ease.",
    reference: "Surah Ash-Sharh (94:5)",
    surah: 94,
    ayah: 5,
  },
  {
    arabic: "وَنَفْسٍ وَمَا سَوَّاهَا",
    translation: "And the soul and He who proportioned it.",
    reference: "Surah Ash-Shams (91:7)",
    surah: 91,
    ayah: 7,
  },
];

export const stats = [
  { label: "Surahs", value: "114" },
  { label: "Ayahs", value: "6,236" },
  { label: "Juz", value: "30" },
  { label: "Languages", value: "50+" },
];
