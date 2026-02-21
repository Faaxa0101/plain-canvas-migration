export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-24 bg-background">
      <div className="max-w-3xl w-full text-center space-y-8 animate-in fade-in duration-1000">
        <h1 className="text-4xl sm:text-6xl font-headline font-light tracking-tight leading-tight text-primary">
          Simplicity is the ultimate sophistication.
        </h1>
        <div className="flex justify-center">
          <div className="h-1 w-12 bg-accent rounded-full opacity-50" />
        </div>
      </div>
      
      <footer className="absolute bottom-8 text-xs font-light text-muted-foreground tracking-widest uppercase">
        Plain Canvas
      </footer>
    </main>
  );
}