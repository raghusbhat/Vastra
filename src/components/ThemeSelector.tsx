import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { FESTIVE_THEMES } from '@/constants';
import type { FestiveTheme, Language } from '@/types';

interface ThemeSelectorProps {
  selectedTheme: FestiveTheme | null;
  onThemeSelect: (theme: FestiveTheme) => void;
  customTheme: string;
  onCustomThemeChange: (value: string) => void;
  language: Language;
}

export function ThemeSelector({
  selectedTheme,
  onThemeSelect,
  customTheme,
  onCustomThemeChange,
  language
}: ThemeSelectorProps) {
  const themes = Object.keys(FESTIVE_THEMES) as FestiveTheme[];

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-slate-200">
        {language === 'en' ? 'Choose Theme or Describe Custom Style' : 'थीम चुनें या कस्टम स्टाइल बताएं'}
      </h3>

      <div className="flex flex-wrap gap-2">
        {themes.map((theme) => (
          <Badge
            key={theme}
            variant={selectedTheme === theme ? 'default' : 'outline'}
            className={`
              cursor-pointer px-3 py-1 text-xs font-medium rounded
              transition-all
              ${
                selectedTheme === theme
                  ? 'bg-[#00B8D9] text-white border-transparent'
                  : 'bg-slate-900/30 text-slate-300 border-slate-700 hover:border-[#00B8D9]'
              }
            `}
            onClick={() => onThemeSelect(theme)}
          >
            {FESTIVE_THEMES[theme].label[language]}
          </Badge>
        ))}
      </div>

      <div className="relative">
        <Input
          type="text"
          placeholder={language === 'en' ? 'Or type custom theme (e.g., "Elegant royal attire")' : 'या कस्टम थीम लिखें'}
          value={customTheme}
          onChange={(e) => onCustomThemeChange(e.target.value)}
          className="h-11 bg-slate-900/30 border-slate-700 focus:border-[#00B8D9] text-slate-200 placeholder:text-slate-500 rounded"
        />
      </div>
    </div>
  );
}
