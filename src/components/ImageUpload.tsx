import { useCallback, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { validateImageFile, createImagePreview } from '@/utils/imageUtils';
import type { Language } from '@/types';

interface ImageUploadProps {
  image: { file: File; preview: string } | null;
  onImageSelect: (file: File, preview: string) => void;
  onImageRemove: () => void;
  language: Language;
  title: string;
  description?: string;
  showTips?: boolean;
}

export function ImageUpload({
  image,
  onImageSelect,
  onImageRemove,
  language,
  title,
  description,
  showTips = false,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback(
    (file: File) => {
      const validation = validateImageFile(file);

      if (!validation.isValid) {
        console.error('Validation errors:', validation.errors);
        return;
      }

      const preview = createImagePreview(file);
      onImageSelect(file, preview);
    },
    [onImageSelect]
  );

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-3">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-slate-200 mb-1">{title}</h3>
      </div>

      {!image ? (
        <div
          className="relative border-2 border-dashed border-slate-700 hover:border-[#00B8D9] bg-slate-900/30 rounded transition-all cursor-pointer group overflow-hidden"
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <div className="absolute inset-0 bg-[#00B8D9]/5 opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="relative flex flex-col items-center justify-center py-14 px-6">
            <div className="w-14 h-14 rounded bg-slate-800 border border-slate-700 flex items-center justify-center mb-3 group-hover:border-[#00B8D9] transition-all">
              <Upload className="h-7 w-7 text-slate-400 group-hover:text-[#00B8D9] transition-colors" />
            </div>

            <p className="text-sm font-medium text-slate-300 mb-1">
              {language === 'en' ? 'Click to upload or drag and drop' : 'अपलोड करने के लिए क्लिक करें'}
            </p>

            <p className="text-xs text-slate-500">
              JPEG, PNG or WEBP • Max 5MB
            </p>
          </div>
        </div>
      ) : (
        <div className="relative group">
          <div className="relative rounded overflow-hidden border border-slate-700 bg-slate-900/30 flex items-center justify-center" style={{ maxHeight: '500px' }}>
            <img
              src={image.preview}
              alt="Preview"
              className="max-w-full max-h-[500px] h-auto object-contain"
            />

            <div className="absolute inset-0 bg-[#080808]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <Button
                size="icon"
                variant="secondary"
                onClick={handleClick}
                className="bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-200 rounded"
              >
                <ImageIcon className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="destructive"
                onClick={onImageRemove}
                className="bg-red-600 hover:bg-red-500 border-0 text-white rounded"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {showTips && (
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <Lightbulb className="h-3 w-3 text-[#00B8D9]" />
          {language === 'en'
            ? 'Clear photo, visible face, 1024px+ recommended'
            : 'स्पष्ट फोटो, 1024px+ अनुशंसित'}
        </p>
      )}

      {description && (
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <Lightbulb className="h-3 w-3 text-[#00B8D9]" />
          {description}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
