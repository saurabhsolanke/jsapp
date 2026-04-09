import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import GlobalSearch from './GlobalSearch';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center mx-auto px-4">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block font-mono text-lg">
              JS Learning Hub 👨‍💻
            </span>
          </Link>
          <nav className="flex items-center gap-6 ml-6 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">Home</Link>
            <Link href="/compiler" className="transition-colors hover:text-foreground/80 text-foreground/60">🖥️ Compiler</Link>
            <Link href="/topic-builder" className="transition-colors hover:text-foreground/80 text-foreground/60">🎨 Builder</Link>
            <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">About</Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <GlobalSearch />
          </div>
          <nav className="flex items-center">
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </nav>
  );
}
