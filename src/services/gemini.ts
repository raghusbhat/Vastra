import { GoogleGenAI } from '@google/genai';
import { GEMINI_CONFIG, FESTIVE_THEMES } from '@/constants';
import { sanitizePrompt } from '@/utils/errorHandler';
import type { TransformRequest, TransformResult, FestiveTheme } from '@/types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error('[Gemini Service] API key not configured');
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

function buildPrompt(request: TransformRequest): string {
  // If outfit image is provided, use outfit transfer prompt
  if (request.outfitImage) {
    return `Replace the person's clothing in the first image with the outfit from the second image.
Keep the person's face, skin tone, pose, and body position unchanged.
Transfer only the clothing style, fit it naturally to the person's body.
Preserve the original background and lighting.
Make it look photorealistic with natural fabric textures.`;
  }

  // If festive theme is selected, use theme prompt
  if (request.theme) {
    const themePrompt = FESTIVE_THEMES[request.theme as FestiveTheme]?.prompt || '';
    return `Replace the clothing in this photo with ${themePrompt}.
Keep the person's face, pose, and body position exactly the same.
Only change the clothing to match the festive style.
Make the clothing look realistic and well-fitted.
Maintain the original photo's lighting and background.
Preserve natural skin tones and facial features.`;
  }

  // If custom prompt is provided
  if (request.customPrompt) {
    const sanitized = sanitizePrompt(request.customPrompt);
    return `${sanitized}

Important: Keep the person's face and identity unchanged.
Only modify the clothing/outfit as described.
Maintain realistic proportions and lighting.
Preserve natural skin tones and facial features.`;
  }

  // Default prompt
  return `Transform this photo with festive attire while keeping the person's face and pose unchanged.`;
}

function buildContents(prompt: string, userPhoto: string, outfitImage?: string) {
  const contents: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [
    { text: prompt },
    {
      inlineData: {
        mimeType: 'image/jpeg',
        data: userPhoto,
      },
    },
  ];

  // Add outfit image if provided
  if (outfitImage) {
    contents.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: outfitImage,
      },
    });
  }

  return contents;
}

function extractImageData(response: any): string {
  if (!response?.candidates?.[0]?.content?.parts) {
    throw new Error('INVALID_RESPONSE');
  }

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData?.data) {
      return part.inlineData.data;
    }
  }

  throw new Error('INVALID_RESPONSE');
}

export async function transformImage(request: TransformRequest): Promise<TransformResult> {
  try {
    if (!ai) {
      throw new Error('INVALID_API_KEY');
    }

    // Build prompt based on request
    const prompt = buildPrompt(request);

    // Build contents array
    const contents = buildContents(prompt, request.userPhoto, request.outfitImage);

    console.log('[Gemini Service] Sending request...');

    // Call Gemini API
    const response = await ai.models.generateContent({
      model: GEMINI_CONFIG.model,
      contents,
    });

    console.log('[Gemini Service] Response received');

    // Extract image data
    const imageData = extractImageData(response);

    return {
      imageData,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('[Gemini API Error]', error);

    // Map errors
    if (error instanceof Error) {
      if (error.message.includes('API_KEY') || error.message.includes('apiKey')) {
        throw new Error('INVALID_API_KEY');
      }
      if (error.message.includes('RATE_LIMIT') || error.message.includes('429')) {
        throw new Error('RATE_LIMIT_EXCEEDED');
      }
      if (error.message.includes('INVALID_RESPONSE')) {
        throw new Error('INVALID_RESPONSE');
      }
    }

    throw new Error('TRANSFORMATION_FAILED');
  }
}
