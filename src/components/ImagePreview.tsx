import { Card } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import type { Language } from '@/types';

interface ImagePreviewProps {
  imageData: string;
  language: Language;
}

export function ImagePreview({ imageData, language }: ImagePreviewProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-[#00B8D9]/30"></div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#00B8D9]/10 rounded border border-[#00B8D9]/30">
          <Sparkles className="h-4 w-4 text-[#00B8D9]" />
          <h3 className="text-sm font-semibold text-slate-200">
            {language === 'en' ? 'Transformation Complete!' : 'परिवर्तन पूर्ण!'}
          </h3>
          <Sparkles className="h-4 w-4 text-[#00B8D9]" />
        </div>
        <div className="h-px flex-1 bg-[#00B8D9]/30"></div>
      </div>

      <Card className="overflow-hidden border border-slate-700 bg-slate-900/30">
        <img
          src={`data:image/jpeg;base64,${imageData}`}
          alt="Transformed"
          className="w-full h-auto rounded"
        />
      </Card>
    </div>
  );
}
