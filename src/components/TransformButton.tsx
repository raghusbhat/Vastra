import { Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Language } from '@/types';

interface TransformButtonProps {
  onClick: () => void;
  disabled: boolean;
  loading: boolean;
  language: Language;
}

export function TransformButton({ onClick, disabled, loading, language }: TransformButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled || loading}
      className="w-full h-14 text-base font-semibold bg-[#00B8D9] hover:bg-[#00B8D9]/90 text-white border-0 transition-all rounded disabled:opacity-50 disabled:cursor-not-allowed"
      size="lg"
    >
      {loading ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          {language === 'en' ? 'Transforming...' : 'परिवर्तन हो रहा है...'}
        </>
      ) : (
        <>
          <Sparkles className="h-5 w-5" />
          {language === 'en' ? 'Transform Photo' : 'फोटो बदलें'}
        </>
      )}
    </Button>
  );
}
