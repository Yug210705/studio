import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  textClassName?: string;
};

export default function Logo({ className, textClassName }: LogoProps) {
  return (
    <Link href="/" className={cn('flex items-center gap-2', className)}>
      <BrainCircuit className="h-7 w-7 text-primary" />
      <span
        className={cn(
          'font-headline text-2xl font-bold text-foreground',
          textClassName
        )}
      >
        NeuroTrace
      </span>
    </Link>
  );
}
