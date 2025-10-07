import type { Language } from '@/types';

const errorMessages: Record<string, Record<Language, string>> = {
  INVALID_API_KEY: {
    en: 'API configuration error. Please contact support.',
    hi: 'API कॉन्फ़िगरेशन त्रुटि। कृपया सहायता से संपर्क करें।',
  },
  RATE_LIMIT_EXCEEDED: {
    en: 'Too many requests. Please wait a moment and try again.',
    hi: 'बहुत सारे अनुरोध। कृपया प्रतीक्षा करें और पुनः प्रयास करें।',
  },
  TRANSFORMATION_FAILED: {
    en: 'Unable to transform image. Please try again.',
    hi: 'छवि को परिवर्तित करने में असमर्थ। कृपया पुनः प्रयास करें।',
  },
  NETWORK_ERROR: {
    en: 'Connection failed. Check your internet.',
    hi: 'कनेक्शन विफल। अपना इंटरनेट जांचें।',
  },
  INVALID_FILE_TYPE: {
    en: 'Please upload a valid image (JPG, PNG, WEBP)',
    hi: 'कृपया एक मान्य छवि अपलोड करें (JPG, PNG, WEBP)',
  },
  FILE_TOO_LARGE: {
    en: 'Image too large. Maximum 5MB allowed.',
    hi: 'छवि बहुत बड़ी है। अधिकतम 5MB की अनुमति है।',
  },
  INVALID_FILE_NAME: {
    en: 'Invalid file name. Please rename the file.',
    hi: 'अमान्य फ़ाइल नाम। कृपया फ़ाइल का नाम बदलें।',
  },
  NO_FILE: {
    en: 'Please upload a photo first.',
    hi: 'कृपया पहले एक फोटो अपलोड करें।',
  },
  NO_THEME: {
    en: 'Please select a theme or enter custom text.',
    hi: 'कृपया एक थीम चुनें या कस्टम टेक्स्ट दर्ज करें।',
  },
  INVALID_RESPONSE: {
    en: 'Invalid response from server. Please try again.',
    hi: 'सर्वर से अमान्य प्रतिक्रिया। कृपया पुनः प्रयास करें।',
  },
  UNKNOWN_ERROR: {
    en: 'Something went wrong. Please try again.',
    hi: 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
  },
};

export function getUserFriendlyError(errorCode: string, language: Language = 'en'): string {
  return errorMessages[errorCode]?.[language] || errorMessages.UNKNOWN_ERROR[language];
}

export function sanitizePrompt(userInput: string): string {
  if (!userInput || typeof userInput !== 'string') {
    return '';
  }

  let sanitized = userInput
    .trim()
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/[^\w\s\-,.']/g, '') // Allow only safe characters
    .substring(0, 500); // Limit length

  return sanitized;
}

export function mapApiError(error: unknown): string {
  if (!error) {
    return 'UNKNOWN_ERROR';
  }

  const errorMessage = error instanceof Error ? error.message : String(error);

  // Map specific API errors
  if (errorMessage.includes('API_KEY') || errorMessage.includes('apiKey')) {
    return 'INVALID_API_KEY';
  }

  if (errorMessage.includes('RATE_LIMIT') || errorMessage.includes('429')) {
    return 'RATE_LIMIT_EXCEEDED';
  }

  if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
    return 'NETWORK_ERROR';
  }

  if (errorMessage.includes('INVALID_RESPONSE')) {
    return 'INVALID_RESPONSE';
  }

  return 'TRANSFORMATION_FAILED';
}
