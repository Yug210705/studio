import { PlusCircle, Bot } from 'lucide-react';
import { AddChildDialog } from '@/components/dashboard/add-child-dialog';
import ChildCard from '@/components/dashboard/child-card';
import { getChildrenForTeacher } from '@/lib/actions/children.actions';
import { auth } from '@/lib/firebase';
import type { Child } from '@/lib/definitions';
import { Button } from '@/components/ui/button';

async function getChildren(): Promise<Child[]> {
  const currentUser = auth.currentUser;
  // This page is protected by middleware, but we need to satisfy server component requirements.
  // In a real app, we'd get the user from a server-side session. Here we rely on client-side auth state
  // being available, but for RSC we will just assume a teacherId for now. A robust solution would
  // involve passing the user from a server session provider.
  // For this hackathon, we'll fetch based on a hardcoded ID or from a server-side auth utility if available.
  // Let's assume `getChildrenForTeacher` handles getting the current teacher's ID securely.
  
  // This is a workaround for RSC. In a real app with proper session management,
  // we would derive the teacher's ID on the server.
  const children = await getChildrenForTeacher();
  return children;
}

export default async function DashboardPage() {
  const children = await getChildren();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Child Profiles
          </h1>
          <p className="text-muted-foreground">
            Manage child profiles and start new learning sessions.
          </p>
        </div>
        <AddChildDialog />
      </div>

      {children.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <ChildCard
            child={{
              id: 'demo',
              name: 'Demo Child',
              avatarUrl: 'https://picsum.photos/seed/demo/200/200',
              teacherId: 'demo-teacher',
              createdAt: new Date(),
            }}
            isDemo
          />
          {children.map((child) => (
            <ChildCard key={child.id} child={child} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 p-12 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-4">
            <Bot className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-xl font-semibold tracking-tight">No children added yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Click 'Add New Child' to create a profile and begin a learning journey.
          </p>
          <div className="mt-6">
            <AddChildDialog />
          </div>
        </div>
      )}
    </div>
  );
}
