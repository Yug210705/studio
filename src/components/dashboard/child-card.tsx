import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bot, Sparkles } from 'lucide-react';
import type { Child } from '@/lib/definitions';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '../ui/button';

type ChildCardProps = {
  child: Child;
  isDemo?: boolean;
};

export default function ChildCard({ child, isDemo = false }: ChildCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="flex-row items-center gap-4 p-4">
        <Image
          src={child.avatarUrl}
          alt={`Avatar for ${child.name}`}
          width={64}
          height={64}
          className="rounded-full border-2 border-primary/50 object-cover"
        />
        <div className="flex-1">
          <CardTitle className="font-headline text-lg">{child.name}</CardTitle>
          {isDemo && (
             <CardDescription className="flex items-center gap-1 text-primary">
                <Bot className="h-4 w-4" />
                <span>AI Simulated</span>
            </CardDescription>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4 pt-0">
        <p className="text-sm text-muted-foreground">
            {isDemo ? "Run a simulated session to see how NeuroTrace works." : "Start a new session to update this child's cognitive fingerprint."}
        </p>
      </CardContent>
      <CardFooter className="p-4 bg-muted/30">
        <Button asChild className="w-full font-bold">
          <Link href={`/children/${child.id}/play`}>
            {isDemo ? 'Run Demo' : 'Start Session'} <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
