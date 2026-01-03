import { VibeTuneClient } from '@/components/vibetune/vibetune-client';
import { Logo } from '@/components/vibetune/logo';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <div className="absolute inset-0 z-0 h-full w-full bg-transparent bg-[radial-gradient(hsl(var(--primary))_0.5px,transparent_0.5px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      <main className="container relative z-10 mx-auto flex min-h-screen flex-col items-center px-4 py-8 sm:py-16">
        <header className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <Logo className="h-12 w-12 text-primary" />
            <h1 className="font-headline text-5xl font-bold tracking-tighter text-foreground sm:text-6xl">
              VibeTune
            </h1>
          </div>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Discover the perfect soundtrack for any moment. Select your mood, and let our AI curate a personalized playlist just for you.
          </p>
        </header>
        <VibeTuneClient />
      </main>
    </div>
  );
}
