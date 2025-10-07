import { useState } from 'react';
import { transformImage } from '@/services/gemini';
import { fileToBase64 } from '@/utils/imageUtils';
import { mapApiError, getUserFriendlyError } from '@/utils/errorHandler';
import type { TransformRequest, TransformResult, FestiveTheme, Language } from '@/types';

export function useImageTransform(language: Language) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<TransformResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const transform = async (
    userPhotoFile: File,
    selectedTheme: FestiveTheme | null,
    customTheme: string,
    outfitFile: File | null
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      // Convert user photo to base64
      const userPhotoBase64 = await fileToBase64(userPhotoFile);

      // Convert outfit to base64 if provided
      let outfitBase64: string | undefined;
      if (outfitFile) {
        outfitBase64 = await fileToBase64(outfitFile);
      }

      // Build request
      const request: TransformRequest = {
        userPhoto: userPhotoBase64,
        outfitImage: outfitBase64,
        theme: selectedTheme || undefined,
        customPrompt: customTheme || undefined,
      };

      // Call API
      const transformResult = await transformImage(request);
      setResult(transformResult);
    } catch (err) {
      const errorCode = mapApiError(err);
      const userErrorMessage = getUserFriendlyError(errorCode, language);
      setError(userErrorMessage);
      console.error('[Transform Hook Error]', err);
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  const retry = () => {
    setError(null);
  };

  return {
    transform,
    reset,
    retry,
    isLoading,
    result,
    error,
  };
}
