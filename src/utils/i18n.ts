import type { Language } from '@/types';

interface Translations {
  [key: string]: Record<Language, string>;
}

export const translations: Translations = {
  appTitle: { en: 'Vastra', hi: 'वस्त्र' },
  uploadPhoto: { en: 'Upload Your Photo', hi: 'अपनी फोटो अपलोड करें' },
  uploadPhotoTips: { en: 'For best results:', hi: 'सर्वोत्तम परिणामों के लिए:' },
  tipClearBright: { en: 'Clear, bright photo with face visible', hi: 'चेहरा दिखने वाली साफ, उज्ज्वल फोटो' },
  tipFormat: { en: 'JPEG, PNG, or WEBP format', hi: 'JPEG, PNG, या WEBP फॉर्मेट' },
  tipFileSize: { en: 'Maximum 5MB file size', hi: 'अधिकतम 5MB फाइल साइज' },
  tipRecommended: { en: 'Recommended: 1024px or larger', hi: 'अनुशंसित: 1024px या बड़ा' },
  tipAvoidBlurry: { en: 'Avoid blurry or dark images', hi: 'धुंधली या अंधेरी तस्वीरें न लें' },
  uploadOutfit: { en: 'Upload Outfit (Optional)', hi: 'पोशाक अपलोड करें (वैकल्पिक)' },
  uploadOutfitDesc: { en: 'Upload a clothing item to transfer its style', hi: 'इसकी शैली को स्थानांतरित करने के लिए एक कपड़े की वस्तु अपलोड करें' },
  chooseFestiveTheme: { en: 'Choose Festive Theme:', hi: 'उत्सव विषय चुनें:' },
  orTypeCustom: { en: 'Or type custom theme:', hi: 'या कस्टम थीम टाइप करें:' },
  customThemePlaceholder: { en: 'Enter your custom theme...', hi: 'अपनी कस्टम थीम दर्ज करें...' },
  transformPhoto: { en: 'Transform Photo', hi: 'फोटो बदलें' },
  transforming: { en: 'Transforming...', hi: 'परिवर्तन हो रहा है...' },
  transformationComplete: { en: 'Transformation Complete!', hi: 'परिवर्तन पूर्ण!' },
  download: { en: 'Download', hi: 'डाउनलोड करें' },
  retry: { en: 'Try Another Theme', hi: 'दूसरी थीम आज़माएं' },
  reset: { en: 'Start Over', hi: 'फिर से शुरू करें' },
  clickToUpload: { en: 'Click to upload or drag & drop', hi: 'अपलोड करने या ड्रैग और ड्रॉप करने के लिए क्लिक करें' },
  replace: { en: 'Replace', hi: 'बदलें' },
  remove: { en: 'Remove', hi: 'हटाएं' },

  // Error messages
  errorInvalidFormat: { en: 'Please upload a valid image (JPG, PNG, WEBP)', hi: 'कृपया एक मान्य छवि अपलोड करें (JPG, PNG, WEBP)' },
  errorFileTooLarge: { en: 'Image too large. Maximum 5MB allowed.', hi: 'छवि बहुत बड़ी है। अधिकतम 5MB की अनुमति है।' },
  errorApiFailure: { en: 'Unable to transform image. Please try again.', hi: 'छवि को बदलने में असमर्थ। कृपया पुनः प्रयास करें।' },
  errorNetworkFailure: { en: 'Connection failed. Check your internet.', hi: 'कनेक्शन विफल। अपना इंटरनेट जांचें।' },
  errorRateLimit: { en: 'Too many requests. Please wait a moment.', hi: 'बहुत सारे अनुरोध। कृपया प्रतीक्षा करें।' },
  errorNoPhoto: { en: 'Please upload a photo first.', hi: 'कृपया पहले एक फोटो अपलोड करें।' },
  errorNoTheme: { en: 'Please select a theme or enter custom text.', hi: 'कृपया एक थीम चुनें या कस्टम टेक्स्ट दर्ज करें।' },
  errorApiKey: { en: 'API configuration error. Please contact support.', hi: 'API कॉन्फ़िगरेशन त्रुटि। कृपया सहायता से संपर्क करें।' },
};

export function t(key: string, language: Language = 'en'): string {
  return translations[key]?.[language] || key;
}
