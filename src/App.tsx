import { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { ThemeSelector } from './components/ThemeSelector';
import { TransformButton } from './components/TransformButton';
import { ImagePreview } from './components/ImagePreview';
import { ActionButtons } from './components/ActionButtons';
import { LanguageToggle } from './components/LanguageToggle';
import { ErrorMessage } from './components/ErrorMessage';
import { SkeletonLoader } from './components/SkeletonLoader';
import { useImageTransform } from './hooks/useImageTransform';
import { revokeImagePreview } from './utils/imageUtils';
import { t } from './utils/i18n';

import type { UserPhoto, OutfitImage, FestiveTheme, Language } from './types';
import './App.css';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [userPhoto, setUserPhoto] = useState<UserPhoto | null>(null);
  const [outfitImage, setOutfitImage] = useState<OutfitImage | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<FestiveTheme | null>(null);
  const [customTheme, setCustomTheme] = useState('');

  const { transform, reset: resetTransform, retry, isLoading, result, error } = useImageTransform(language);

  const handleLanguageToggle = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const handleUserPhotoSelect = (file: File, preview: string) => {
    setUserPhoto({ file, preview });
  };

  const handleUserPhotoRemove = () => {
    if (userPhoto?.preview) {
      revokeImagePreview(userPhoto.preview);
    }
    setUserPhoto(null);
  };

  const handleOutfitSelect = (file: File, preview: string) => {
    setOutfitImage({ file, preview });
  };

  const handleOutfitRemove = () => {
    if (outfitImage?.preview) {
      revokeImagePreview(outfitImage.preview);
    }
    setOutfitImage(null);
  };

  const handleThemeSelect = (theme: FestiveTheme) => {
    setSelectedTheme(theme);
    setCustomTheme('');
  };

  const handleCustomThemeChange = (value: string) => {
    setCustomTheme(value);
    if (value) {
      setSelectedTheme(null);
    }
  };

  const handleTransform = async () => {
    if (!userPhoto) {
      return;
    }

    if (!selectedTheme && !customTheme && !outfitImage) {
      return;
    }

    await transform(userPhoto.file, selectedTheme, customTheme, outfitImage?.file || null);
  };

  const handleDownload = () => {
    if (!result) return;

    const link = document.createElement('a');
    link.href = `data:image/jpeg;base64,${result.imageData}`;
    link.download = `vastra-${result.timestamp}.jpg`;
    link.click();
  };

  const handleRetry = () => {
    retry();
    setSelectedTheme(null);
    setCustomTheme('');
  };

  const handleReset = () => {
    resetTransform();
    handleUserPhotoRemove();
    handleOutfitRemove();
    setSelectedTheme(null);
    setCustomTheme('');
  };

  const isTransformDisabled = !userPhoto || (!selectedTheme && !customTheme && !outfitImage);

  return (
    <div className="min-h-screen bg-[#080808] text-foreground">
      <div className="container max-w-6xl mx-auto py-8 px-4 space-y-10">
        {/* Header */}
        <header className="flex items-center justify-between py-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <img 
              src="/logo.png" 
              alt="Vastra AI Logo" 
              className="w-7 h-7 object-contain rounded"
            />
            <h1 className="text-lg sm:text-xl font-bold text-slate-100">
              {t('appTitle', language)}
            </h1>
          </div>
          <LanguageToggle language={language} onToggle={handleLanguageToggle} />
        </header>

        {/* Main Content */}
        <main className="space-y-8">
          {/* Upload Section - Two Column on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ImageUpload
              image={userPhoto}
              onImageSelect={handleUserPhotoSelect}
              onImageRemove={handleUserPhotoRemove}
              language={language}
              title={t('uploadPhoto', language)}
              showTips={true}
            />

            <ImageUpload
              image={outfitImage}
              onImageSelect={handleOutfitSelect}
              onImageRemove={handleOutfitRemove}
              language={language}
              title={t('uploadOutfit', language)}
              description={t('uploadOutfitDesc', language)}
              showTips={false}
            />
          </div>

          {/* Divider */}
          <div className="border-t border-slate-800" />

          {/* Theme Selection - Combined */}
          <ThemeSelector
            selectedTheme={selectedTheme}
            onThemeSelect={handleThemeSelect}
            customTheme={customTheme}
            onCustomThemeChange={handleCustomThemeChange}
            language={language}
          />

          {/* Error Message */}
          {error && <ErrorMessage message={error} />}

          {/* Transform Button */}
          <div className="flex justify-center pt-4">
            <div className="w-full max-w-sm">
              <TransformButton
                onClick={handleTransform}
                disabled={isTransformDisabled}
                loading={isLoading}
                language={language}
              />
            </div>
          </div>

          {/* Loading State */}
          {isLoading && <SkeletonLoader />}

          {/* Result */}
          {result && !isLoading && (
            <div className="space-y-8 pt-4">
              <div className="border-t border-slate-800" />
              <ImagePreview imageData={result.imageData} language={language} />
              <ActionButtons
                onDownload={handleDownload}
                onRetry={handleRetry}
                onReset={handleReset}
                language={language}
              />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-500 pt-12 pb-4 border-t border-slate-800">
          <p className="flex items-center gap-2 justify-center">
            <img 
              src="/logo.png" 
              alt="Vastra AI Logo" 
              className="h-3 w-3 object-contain rounded"
            />
            {language === 'en' ? 'Powered by Gemini 2.5 Flash Image' : 'Gemini 2.5 Flash Image द्वारा संचालित'}
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
