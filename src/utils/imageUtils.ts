import { IMAGE_CONSTRAINTS } from '@/constants';
import type { ValidationResult } from '@/types';

export function validateImageFile(file: File): ValidationResult {
  const errors: string[] = [];

  if (!file) {
    errors.push('NO_FILE');
    return { isValid: false, errors };
  }

  // Type validation
  if (!IMAGE_CONSTRAINTS.acceptedMimeTypes.includes(file.type)) {
    errors.push('INVALID_FILE_TYPE');
  }

  // Size validation
  if (file.size > IMAGE_CONSTRAINTS.maxFileSize) {
    errors.push('FILE_TOO_LARGE');
  }

  // Name validation (prevent path traversal)
  if (file.name.includes('..') || file.name.includes('/') || file.name.includes('\\')) {
    errors.push('INVALID_FILE_NAME');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      } else {
        reject(new Error('Failed to convert file to base64'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsDataURL(file);
  });
}

export function createImagePreview(file: File): string {
  return URL.createObjectURL(file);
}

export function revokeImagePreview(url: string): void {
  URL.revokeObjectURL(url);
}

export async function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.width, height: img.height });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
}

export function getMimeType(file: File): string {
  return file.type;
}

export async function compressImageIfNeeded(file: File, maxSizeMB = 1): Promise<File> {
  const maxSize = maxSizeMB * 1024 * 1024;

  if (file.size <= maxSize) {
    return file;
  }

  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Failed to get canvas context');
  }

  const scaleFactor = Math.sqrt(maxSize / file.size);
  canvas.width = bitmap.width * scaleFactor;
  canvas.height = bitmap.height * scaleFactor;

  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(new File([blob], file.name, { type: file.type }));
        } else {
          reject(new Error('Failed to compress image'));
        }
      },
      file.type,
      0.9
    );
  });
}
