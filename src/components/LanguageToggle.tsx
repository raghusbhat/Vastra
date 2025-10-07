import { Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Language } from '@/types';

interface LanguageToggleProps {
  language: Language;
  onToggle: () => void;
}

export function LanguageToggle({ language, onToggle }: LanguageToggleProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onToggle}
      className="bg-slate-900/30 border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-[#00B8D9] transition-all rounded"
    >
      <Languages className="h-4 w-4" />
      {language === 'en' ? 'हिंदी' : 'English'}
    </Button>
  );
}
