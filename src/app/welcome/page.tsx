
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';

export default function WelcomePage() {
    const { t } = useLanguage();
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background p-4 relative overflow-hidden">
        <div 
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />
      <Card className="relative z-10 flex w-full max-w-md flex-col items-center justify-center p-8 text-center shadow-2xl rounded-2xl">
        <Icons.logo className="h-20 w-20 mb-4 text-primary" />
        <h1 className="font-headline text-4xl font-bold text-foreground">
          {t('appTitle')}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {t('appSlogan')}
        </p>
        <p className="mt-4 max-w-sm text-sm text-muted-foreground">
          {t('welcomeDescription')}
        </p>
        <Button asChild size="lg" className="mt-8 rounded-full">
          <Link href="/dashboard">{t('getStarted')}</Link>
        </Button>
      </Card>
    </div>
  );
}
