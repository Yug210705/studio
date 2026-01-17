import Link from 'next/link';
import { BrainCircuit, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <Button asChild variant="ghost">
          <Link href="/login">Login</Link>
        </Button>
      </header>

      <main className="flex-1 flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-secondary text-sm font-medium px-3 py-1 rounded-full mb-4">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Powered by On-Device AI</span>
              </div>
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter">
                Unlock Learning Potential with{' '}
                <span className="text-primary">NeuroTrace</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                An early-warning system for learning challenges. NeuroTrace analyzes gameplay to create a unique Cognitive Learning Fingerprint for every child.
              </p>
              <div className="mt-8 flex gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="font-bold">
                  <Link href="/signup">Get Started for Free</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="font-bold">
                  <Link href="/login">Teacher Login</Link>
                </Button>
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <div className="absolute w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-blob"></div>
              <div className="absolute w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-2000 right-0 bottom-0"></div>
              <BrainCircuit
                className="relative w-64 h-64 sm:w-80 sm:h-80 text-primary drop-shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
                strokeWidth={1}
              />
            </div>
          </div>
        </div>
      </main>
      
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
        &copy; {new Date().getFullYear()} NeuroTrace. All rights reserved.
      </footer>
    </div>
  );
}
