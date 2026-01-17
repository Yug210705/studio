export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
            <div className="absolute w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-blob -top-20 -left-20"></div>
            <div className="absolute w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-blob -bottom-20 -right-20 animation-delay-2000"></div>
        </div>
      <div className="w-full max-w-md z-10">
        {children}
      </div>
    </div>
  );
}
