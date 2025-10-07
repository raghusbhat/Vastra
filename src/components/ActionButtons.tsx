import { Download, RefreshCw, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Language } from '@/types';

interface ActionButtonsProps {
  onDownload: () => void;
  onRetry: () => void;
  onReset: () => void;
  language: Language;
}

export function ActionButtons({ onDownload, onRetry, onReset, language }: ActionButtonsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <Button
        onClick={onDownload}
        className="h-12 bg-green-600 hover:bg-green-500 text-white border-0 transition-all rounded"
        size="lg"
      >
        <Download className="h-5 w-5" />
        {language === 'en' ? 'Download' : 'डाउनलोड करें'}
      </Button>

      <Button
        onClick={onRetry}
        variant="outline"
        className="h-12 bg-[#00B8D9]/10 border-[#00B8D9]/30 text-slate-200 hover:bg-[#00B8D9]/20 hover:border-[#00B8D9]/50 transition-all rounded"
        size="lg"
      >
        <RefreshCw className="h-5 w-5" />
        {language === 'en' ? 'Try Another' : 'दूसरी थीम'}
      </Button>

      <Button
        onClick={onReset}
        variant="outline"
        className="h-12 bg-red-500/10 border-red-500/30 text-red-200 hover:bg-red-500/20 hover:border-red-500/50 transition-all rounded"
        size="lg"
      >
        <RotateCcw className="h-5 w-5" />
        {language === 'en' ? 'Start Over' : 'फिर से शुरू'}
      </Button>
    </div>
  );
}
