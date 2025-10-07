export type FestiveTheme =
  | 'diwali' | 'navaratri' | 'holi' | 'ganesh' | 'eid' | 'pongal' | 'onam' | 'wedding' | 'traditional' | 'christmas' | 'party'
  | 'pink_lehenga' | 'coord_set' | 'anarkali' | 'mirror_work' | 'indo_western' | 'cape_jacket' | 'pre_draped_saree' | 'kurta_palazzo' | 'sequin' | 'dhoti_fusion';

export type Language = 'en' | 'hi';

export interface UserPhoto {
  file: File;
  preview: string;
}

export interface OutfitImage {
  file: File;
  preview: string;
}

export interface TransformRequest {
  userPhoto: string;
  outfitImage?: string;
  theme?: FestiveTheme;
  customPrompt?: string;
}

export interface TransformResult {
  imageData: string;
  timestamp: number;
}

export interface ThemeConfig {
  label: Record<Language, string>;
  prompt: string;
}

export interface ErrorState {
  code: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}
