
'use client';

import { useRouter } from 'next/navigation';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी (Hindi)' },
  { code: 'te', name: 'తెలుగు (Telugu)', disabled: true },
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)', disabled: true },
  { code: 'ta', name: 'தமிழ் (Tamil)', disabled: true },
];

export default function LanguageSelectionPage() {
  const router = useRouter();
  const { language, setLanguage, translations } = useLanguage();

  const handleLanguageSelect = (langCode: string) => {
    setLanguage(langCode);
  };

  const handleProceed = () => {
    router.push('/welcome');
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background p-4 relative overflow-hidden">
      <div 
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />
      <Card className="relative z-10 flex w-full max-w-lg flex-col items-center justify-center p-8 text-center shadow-2xl rounded-2xl">
        <Icons.logo className="h-20 w-20 mb-4 text-primary" />
        <h1 className="font-headline text-4xl font-bold text-foreground">
          {translations.appTitle}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {translations.appSlogan}
        </p>
        <CardHeader>
          <CardTitle>{translations.selectLanguage}</CardTitle>
        </CardHeader>
        <CardContent className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                variant={language === lang.code ? 'default' : 'outline'}
                size="lg"
                onClick={() => handleLanguageSelect(lang.code)}
                disabled={lang.disabled}
                className="w-full justify-center h-14 text-base"
              >
                {lang.name}
              </Button>
            ))}
          </div>
        </CardContent>
        <Button size="lg" className="mt-8 rounded-full w-full" onClick={handleProceed}>
          {translations.proceed}
        </Button>
      </Card>
    </div>
  );
}
