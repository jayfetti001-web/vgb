import Link from 'next/link';

const links = [
  { href: '/home', label: 'Home' },
  { href: '/session', label: 'Session' },
  { href: '/allocations', label: 'Allocations' },
  { href: '/archives', label: 'Archives' }
];

export default function Navigation() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-obsidian/70 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/home" className="font-display text-2xl tracking-[.22em] text-bone">FETTI OG</Link>
        <div className="hidden items-center gap-8 text-[11px] uppercase tracking-[.25em] text-bone/70 md:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className="transition hover:text-champagne">{link.label}</Link>)}
        </div>
        <Link href="/session" className="border border-champagne/45 px-4 py-2 text-[10px] uppercase tracking-[.24em] text-champagne transition hover:bg-champagne hover:text-obsidian">
          Secure
        </Link>
      </nav>
    </header>
  );
}
