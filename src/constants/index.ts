import type { FestiveTheme, ThemeConfig } from '@/types';

export const IMAGE_CONSTRAINTS = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  acceptedFormats: ['image/jpeg', 'image/png', 'image/webp'],
  acceptedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
  recommendedDimensions: {
    minLongestEdge: 512,
    maxLongestEdge: 1536,
    optimal: 1024,
  },
} as const;

export const FESTIVE_THEMES: Record<FestiveTheme, ThemeConfig> = {
  // Festivals
  diwali: {
    label: { en: 'Diwali', hi: 'दिवाली' },
    prompt: 'traditional Indian Diwali festive attire with vibrant colors, silk fabric, and gold embroidery',
  },
  navaratri: {
    label: { en: 'Navaratri', hi: 'नवरात्रि' },
    prompt: 'traditional Navaratri festival attire with vibrant colors, appropriate ethnic wear with mirror work and embroidery based on the person in the photo',
  },
  holi: {
    label: { en: 'Holi', hi: 'होली' },
    prompt: 'colorful traditional Holi festival clothing with bright, vibrant colors',
  },
  ganesh: {
    label: { en: 'Ganesh Chaturthi', hi: 'गणेश चतुर्थी' },
    prompt: 'traditional Ganesh Chaturthi festival attire with yellow, red, or orange colors, ethnic wear',
  },
  eid: {
    label: { en: 'Eid', hi: 'ईद' },
    prompt: 'elegant Eid festival clothing with traditional kurta, sherwani, or ethnic dress with intricate patterns',
  },
  pongal: {
    label: { en: 'Pongal', hi: 'पोंगल' },
    prompt: 'traditional South Indian Pongal festival attire with vibrant colors, saree or veshti',
  },
  onam: {
    label: { en: 'Onam', hi: 'ओणम' },
    prompt: 'traditional Kerala Onam festival attire with kasavu saree or mundu with gold border',
  },
  wedding: {
    label: { en: 'Wedding', hi: 'शादी' },
    prompt: 'formal Indian wedding attire with rich fabrics, embellishments, and traditional jewelry',
  },
  traditional: {
    label: { en: 'Traditional', hi: 'पारंपरिक' },
    prompt: 'traditional Indian ethnic wear with cultural patterns and colors',
  },
  christmas: {
    label: { en: 'Christmas', hi: 'क्रिसमस' },
    prompt: 'elegant Christmas party outfit with festive colors like red, green, or gold',
  },
  party: {
    label: { en: 'Party', hi: 'पार्टी' },
    prompt: 'stylish modern party outfit with contemporary fashion elements',
  },

  // 2025 Trending Styles
  pink_lehenga: {
    label: { en: 'Pink Lehenga', hi: 'गुलाबी लहंगा' },
    prompt: 'trending 2025 pink ethnic outfit in light pink, dusky pink or baby pink with zardosi jaal work and traditional embroidery, appropriate attire for the person in the photo',
  },
  coord_set: {
    label: { en: 'Co-ord Set', hi: 'को-ऑर्ड सेट' },
    prompt: 'modern matching co-ord set with floral prints and hand-embroidered styles, effortless contemporary Indian outfit',
  },
  anarkali: {
    label: { en: 'Anarkali', hi: 'अनारकली' },
    prompt: 'flowing georgette anarkali dress with modern embellishments, comfortable and elegant celebration outfit',
  },
  mirror_work: {
    label: { en: 'Mirror Work', hi: 'दर्पण वर्क' },
    prompt: 'glamorous mirror work outfit on kurta or lehenga with traditional shisha embroidery',
  },
  indo_western: {
    label: { en: 'Indo-Western', hi: 'इंडो-वेस्टर्न' },
    prompt: 'fusion Indo-Western outfit with lehenga-like flares, cape sleeves, or gown style combining traditional and modern elements',
  },
  cape_jacket: {
    label: { en: 'Cape Jacket', hi: 'केप जैकेट' },
    prompt: 'statement draped skirt and top with long cape jacket or jacketed saree/lehenga in Indo-fusion style',
  },
  pre_draped_saree: {
    label: { en: 'Pre-draped Saree', hi: 'प्री-ड्रेप साड़ी' },
    prompt: 'elegant draped ethnic outfit with modern styling, appropriate traditional wear for the person in the photo',
  },
  kurta_palazzo: {
    label: { en: 'Kurta Palazzo', hi: 'कुर्ता पलाज़ो' },
    prompt: 'trending kurta palazzo set with contemporary design and comfortable fit for modern ethnic wear',
  },
  sequin: {
    label: { en: 'Sequin', hi: 'सिक्विन' },
    prompt: 'dazzling full sequin outfit in lehenga, suit or saree with creative sequin fabric work',
  },
  dhoti_fusion: {
    label: { en: 'Dhoti Fusion', hi: 'धोती फ्यूजन' },
    prompt: 'fusion dhoti pants with crop top or structured jacket, modern Indo-Western style',
  },
} as const;

export const GEMINI_CONFIG = {
  model: 'gemini-2.5-flash-image',
  maxInputImages: 2,
} as const;

export const RATE_LIMIT = {
  maxRequests: 5,
  windowMs: 60000, // 1 minute
} as const;
