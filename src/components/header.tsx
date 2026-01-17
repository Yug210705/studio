import Logo from '@/components/logo';
import { UserNav } from '@/components/user-nav';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="container mx-auto flex items-center justify-between">
        <Logo />
        <UserNav />
      </div>
    </header>
  );
}
