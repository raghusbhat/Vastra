import { Input } from '@/components/ui/input';
import type { Language } from '@/types';

interface CustomThemeInputProps {
  value: string;
  onChange: (value: string) => void;
  language: Language;
}

export function CustomThemeInput({ value, onChange, language }: CustomThemeInputProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-purple-200">
        {language === 'en' ? 'Or type custom theme:' : 'या कस्टम थीम टाइप करें:'}
      </h3>

      <Input
        type="text"
        placeholder={
          language === 'en' ? 'Enter your custom theme...' : 'अपनी कस्टम थीम दर्ज करें...'
        }
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-purple-500/10 border-purple-500/30 text-purple-100 placeholder:text-purple-300/50 focus:border-purple-500/50 focus:ring-purple-500/20 h-12 text-base"
        maxLength={500}
      />
    </div>
  );
}
